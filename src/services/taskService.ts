import type { Task } from "../types/task";

const KEY = "tm_tasks_v1";

export class TaskServiceError extends Error {
  constructor(message: string, cause?: unknown) {
    super(message, cause instanceof Error || cause ? { cause } : undefined);
    this.name = "TaskServiceError";
  }
}

function nowISO(): string {
  return new Date().toISOString();
}

function offsetDaysISO(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  date.setMinutes(0, 0, 0);
  return date.toISOString();
}

function ensureId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return Math.random().toString(36).slice(2, 10);
}

function readTasks(): Task[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      throw new Error("Stored data is not an array.");
    }
    return parsed as Task[];
  } catch (error) {
    throw new TaskServiceError("Failed to load tasks from storage.", error);
  }
}

function writeTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(tasks));
  } catch (error) {
    throw new TaskServiceError("Failed to persist tasks to storage.", error);
  }
}

export const taskService = {
  list(): Task[] {
    return readTasks();
  },
  get(id: string): Task | undefined {
    return readTasks().find((t) => t.id === id);
  },
  create(data: Omit<Task, "id" | "createdAt" | "updatedAt">): Task {
    const t: Task = {
      ...data,
      id: ensureId(),
      createdAt: nowISO(),
      updatedAt: nowISO(),
    };
    const all = readTasks();
    writeTasks([t, ...all]);
    return t;
  },
  update(id: string, patch: Partial<Omit<Task, "id">>): Task {
    const all = readTasks();
    const idx = all.findIndex((task) => task.id === id);
    if (idx === -1) {
      throw new TaskServiceError(`Task with id "${id}" was not found.`);
    }
    const updated = { ...all[idx], ...patch, updatedAt: nowISO() } as Task;
    all[idx] = updated;
    writeTasks(all);
    return updated;
  },
  remove(id: string): void {
    const all = readTasks();
    const next = all.filter((task) => task.id !== id);
    if (next.length === all.length) {
      throw new TaskServiceError(`Task with id "${id}" was not found.`);
    }
    writeTasks(next);
  },
  seed(ownerId?: string): void {
    try {
      if (readTasks().length) return;
      const samples: Array<Omit<Task, "id" | "createdAt" | "updatedAt">> = [
        {
          title: "Finalize Q4 release checklist",
          description: "Verify Auth0 callback URLs, strict URL filter validation, and production build checks before launch.",
          status: "in_progress",
          priority: "high",
          dueDate: offsetDaysISO(2),
          ownerId,
        },
        {
          title: "Audit mobile responsiveness on task cards",
          description: "Confirm single-column spacing, keyboard focus outlines, and touch targets across 390px viewports.",
          status: "todo",
          priority: "medium",
          dueDate: offsetDaysISO(5),
          ownerId,
        },
        {
          title: "Review Zod schema error states",
          description: "Ensure quick-add, create, and edit forms share identical validation rules and clear inline feedback.",
          status: "done",
          priority: "low",
          dueDate: offsetDaysISO(-1),
          ownerId,
        },
      ];
      // Insert in reverse so the high-priority active task appears first
      for (const sample of samples.reverse()) {
        this.create(sample);
      }
    } catch (error) {
      console.warn("Unable to seed tasks.", error);
    }
  },
};
