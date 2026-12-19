import type { Task } from "../types/task";
import { supabase } from "../lib/supabase";
import { TaskServiceError } from "./taskService";

export type TaskRow = {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: Task["status"];
  priority: Task["priority"];
  due_date: string | null;
  created_at: string;
  updated_at: string;
};

const TABLE = "task_manager_tasks";

export function mapRowToTask(row: TaskRow): Task {
  return {
    id: row.id,
    ownerId: row.user_id,
    title: row.title,
    description: row.description ?? undefined,
    status: row.status,
    priority: row.priority,
    dueDate: row.due_date ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function requireClient() {
  if (!supabase) {
    throw new TaskServiceError("Supabase client is not configured.");
  }
  return supabase;
}

export const supabaseTaskService = {
  async list(): Promise<Task[]> {
    const client = requireClient();
    const { data, error } = await client
      .from(TABLE)
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new TaskServiceError(`Failed to load tasks: ${error.message}`, error);
    }
    return ((data ?? []) as TaskRow[]).map(mapRowToTask);
  },

  async create(
    payload: Omit<Task, "id" | "createdAt" | "updatedAt">,
    userId: string
  ): Promise<Task> {
    const client = requireClient();
    const { data, error } = await client
      .from(TABLE)
      .insert({
        user_id: userId,
        title: payload.title,
        description: payload.description ?? null,
        status: payload.status,
        priority: payload.priority,
        due_date: payload.dueDate ?? null,
      })
      .select()
      .single();

    if (error || !data) {
      throw new TaskServiceError(
        `Failed to create task: ${error?.message ?? "Unknown error"}`,
        error
      );
    }
    return mapRowToTask(data as TaskRow);
  },

  async update(id: string, patch: Partial<Omit<Task, "id">>): Promise<Task> {
    const client = requireClient();
    const rowPatch: Record<string, unknown> = {};
    if (patch.title !== undefined) rowPatch.title = patch.title;
    if (patch.description !== undefined) rowPatch.description = patch.description || null;
    if (patch.status !== undefined) rowPatch.status = patch.status;
    if (patch.priority !== undefined) rowPatch.priority = patch.priority;
    if (patch.dueDate !== undefined) rowPatch.due_date = patch.dueDate || null;

    const { data, error } = await client
      .from(TABLE)
      .update(rowPatch)
      .eq("id", id)
      .select()
      .single();

    if (error || !data) {
      throw new TaskServiceError(
        `Failed to update task: ${error?.message ?? "Task not found"}`,
        error
      );
    }
    return mapRowToTask(data as TaskRow);
  },

  async remove(id: string): Promise<void> {
    const client = requireClient();
    const { error } = await client.from(TABLE).delete().eq("id", id);
    if (error) {
      throw new TaskServiceError(`Failed to delete task: ${error.message}`, error);
    }
  },
};
