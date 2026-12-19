/* eslint-disable react-refresh/only-export-components */
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Task } from "../types/task";
import { TaskServiceError, taskService } from "../services/taskService";
import { useOptionalAuth } from "../auth/useAuth";

interface TaskContextValue {
  tasks: Task[];
  create: (data: Omit<Task, "id" | "createdAt" | "updatedAt">) => Task;
  update: (id: string, patch: Partial<Omit<Task, "id">>) => Task;
  remove: (id: string) => void;
  reload: () => void;
  error: string | null;
  clearError: () => void;
}

const TaskContext = createContext<TaskContextValue | null>(null);

const UNKNOWN_ERROR =
  "Something went wrong while processing tasks. Please try again.";

const toErrorMessage = (error: unknown): string => {
  if (error instanceof TaskServiceError) return error.message;
  if (error instanceof Error) return error.message;
  return UNKNOWN_ERROR;
};

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { isAuthenticated, user } = useOptionalAuth();
  const ownerScope = isAuthenticated ? user?.sub : undefined;

  const [tasks, setTasks] = useState<Task[]>([]);
  const [error, setError] = useState<string | null>(null);

  const syncTasks = useCallback(() => {
    try {
      const latest = taskService.list(ownerScope);
      setTasks(latest);
      setError(null);
    } catch (err) {
      const message = toErrorMessage(err);
      console.error(err);
      setTasks([]);
      setError(message);
    }
  }, [ownerScope]);

  useEffect(() => {
    syncTasks();
  }, [syncTasks]);

  const createTask = useCallback(
    (data: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
      try {
        const newTask = taskService.create(data, ownerScope);
        syncTasks();
        return newTask;
      } catch (err) {
        const message = toErrorMessage(err);
        console.error(err);
        setError(message);
        throw err;
      }
    },
    [ownerScope, syncTasks]
  );

  const updateTask = useCallback(
    (id: string, patch: Partial<Omit<Task, "id">>) => {
      try {
        const next = taskService.update(id, patch, ownerScope);
        syncTasks();
        return next;
      } catch (err) {
        const message = toErrorMessage(err);
        console.error(err);
        setError(message);
        throw err;
      }
    },
    [ownerScope, syncTasks]
  );

  const removeTask = useCallback(
    (id: string) => {
      try {
        taskService.remove(id, ownerScope);
        syncTasks();
      } catch (err) {
        const message = toErrorMessage(err);
        console.error(err);
        setError(message);
        throw err;
      }
    },
    [ownerScope, syncTasks]
  );

  const clearError = useCallback(() => setError(null), []);

  const api = useMemo<TaskContextValue>(
    () => ({
      tasks,
      create: createTask,
      update: updateTask,
      remove: removeTask,
      reload: syncTasks,
      error,
      clearError,
    }),
    [tasks, createTask, updateTask, removeTask, syncTasks, error, clearError]
  );

  return <TaskContext.Provider value={api}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used within TaskProvider");
  return ctx;
};
