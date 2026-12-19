import type { Task } from "../types/task";

export type TaskStatusFilter = "all" | "todo" | "in_progress" | "done";
export type TaskPriorityFilter = "all" | "low" | "medium" | "high";
export type TaskSortField = "createdAt" | "dueDate" | "title";
export type SortDirection = "asc" | "desc";

export type Query = {
  q?: string;
  status?: TaskStatusFilter;
  priority?: TaskPriorityFilter;
  sort?: TaskSortField;
  dir?: SortDirection;
};

const VALID_STATUS = new Set<TaskStatusFilter>(["all", "todo", "in_progress", "done"]);
const VALID_PRIORITY = new Set<TaskPriorityFilter>(["all", "low", "medium", "high"]);
const VALID_SORT = new Set<TaskSortField>(["createdAt", "dueDate", "title"]);
const VALID_DIR = new Set<SortDirection>(["asc", "desc"]);

export const DEFAULT_QUERY: Required<Query> = {
  q: "",
  status: "all",
  priority: "all",
  sort: "createdAt",
  dir: "desc",
};

export function parseQuery(sp: URLSearchParams): Required<Query> {
  const rawStatus = sp.get("status") as TaskStatusFilter | null;
  const rawPriority = sp.get("priority") as TaskPriorityFilter | null;
  const rawSort = sp.get("sort") as TaskSortField | null;
  const rawDir = sp.get("dir") as SortDirection | null;

  return {
    q: (sp.get("q") ?? "").slice(0, 120),
    status: rawStatus && VALID_STATUS.has(rawStatus) ? rawStatus : DEFAULT_QUERY.status,
    priority: rawPriority && VALID_PRIORITY.has(rawPriority) ? rawPriority : DEFAULT_QUERY.priority,
    sort: rawSort && VALID_SORT.has(rawSort) ? rawSort : DEFAULT_QUERY.sort,
    dir: rawDir && VALID_DIR.has(rawDir) ? rawDir : DEFAULT_QUERY.dir,
  };
}

export function toQueryString(q: Query): URLSearchParams {
  const sp = new URLSearchParams();
  const trimmedQ = q.q?.trim();
  if (trimmedQ) sp.set("q", trimmedQ);
  if (q.status && q.status !== DEFAULT_QUERY.status && VALID_STATUS.has(q.status)) {
    sp.set("status", q.status);
  }
  if (q.priority && q.priority !== DEFAULT_QUERY.priority && VALID_PRIORITY.has(q.priority)) {
    sp.set("priority", q.priority);
  }
  if (q.sort && q.sort !== DEFAULT_QUERY.sort && VALID_SORT.has(q.sort)) {
    sp.set("sort", q.sort);
  }
  if (q.dir && q.dir !== DEFAULT_QUERY.dir && VALID_DIR.has(q.dir)) {
    sp.set("dir", q.dir);
  }
  return sp;
}

export function hasActiveFilters(q: Required<Query>): boolean {
  return (
    q.q.trim().length > 0 ||
    q.status !== DEFAULT_QUERY.status ||
    q.priority !== DEFAULT_QUERY.priority ||
    q.sort !== DEFAULT_QUERY.sort ||
    q.dir !== DEFAULT_QUERY.dir
  );
}

export function filterAndSortTasks(tasks: Task[], q: Required<Query>): Task[] {
  const text = q.q.trim().toLowerCase();

  return [...tasks]
    .filter((task) => {
      const matchesText =
        !text ||
        task.title.toLowerCase().includes(text) ||
        (task.description ?? "").toLowerCase().includes(text);
      const matchesStatus = q.status === "all" || task.status === q.status;
      const matchesPriority = q.priority === "all" || task.priority === q.priority;
      return matchesText && matchesStatus && matchesPriority;
    })
    .sort((a, b) => {
      const dir = q.dir === "asc" ? 1 : -1;
      const key = q.sort;
      const av = (a[key] ?? "").toLowerCase();
      const bv = (b[key] ?? "").toLowerCase();
      // Keep tasks without a due date at the bottom when sorting by dueDate
      if (key === "dueDate") {
        if (!av && bv) return 1;
        if (av && !bv) return -1;
      }
      return av > bv ? dir : av < bv ? -dir : 0;
    });
}
