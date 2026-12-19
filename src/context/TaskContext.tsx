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
import { supabaseTaskService } from "../services/supabaseTaskService";
import { useAuth } from "../auth/useAuth";

interface TaskContextValue {
  tasks: Task[];
  isLoading: boolean;
  storageMode: "supabase" | "local";
  create: (data: Omit<Task, "id" | "createdAt" | "updatedAt">) => Promise<Task>;
  update: (id: string, patch: Partial<Omit<Task, "id">>) => Promise<Task>;
  remove: (id: string) => Promise<void>;
  reload: () => Promise<void>;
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
  const { isAuthenticated, isConfigured, user } = useAuth();
  const useCloud = Boolean(isConfigured && isAuthenticated && user);

  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const syncTasks = useCallback(async () => {
    setIsLoading(true);
    try {
      if (useCloud) {
        const latest = await supabaseTaskService.list();
        setTasks(latest);
      } else {
        taskService.seed();
        const latest = taskService.list();
        setTasks(latest);
      }
      setError(null);
    } catch (err) {
      const message = toErrorMessage(err);
      console.error(err);
      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, [useCloud]);

  useEffect(() => {
    void syncTasks();
  }, [syncTasks]);

  const createTask = useCallback(
    async (data: Omit<Task, "id" | "createdAt" | "updatedAt">) => {
      try {
        const created =
          useCloud && user
            ? await supabaseTaskService.create(data, user.id)
            : taskService.create(data);
        setTasks((prev) => [created, ...prev]);
        setError(null);
        return created;
      } catch (err) {
        const message = toErrorMessage(err);
        console.error(err);
        setError(message);
        throw err;
      }
    },
    [useCloud, user]
  );

  const updateTask = useCallback(
    async (id: string, patch: Partial<Omit<Task, "id">>) => {
      try {
        const next = useCloud
          ? await supabaseTaskService.update(id, patch)
          : taskService.update(id, patch);
        setTasks((prev) => prev.map((item) => (item.id === id ? next : item)));
        setError(null);
        return next;
      } catch (err) {
        const message = toErrorMessage(err);
        console.error(err);
        setError(message);
        throw err;
      }
    },
    [useCloud]
  );

  const removeTask = useCallback(
    async (id: string) => {
      try {
        if (useCloud) {
          await supabaseTaskService.remove(id);
        } else {
          taskService.remove(id);
        }
        setTasks((prev) => prev.filter((item) => item.id !== id));
        setError(null);
      } catch (err) {
        const message = toErrorMessage(err);
        console.error(err);
        setError(message);
        throw err;
      }
    },
    [useCloud]
  );

  const clearError = useCallback(() => setError(null), []);

  const api = useMemo<TaskContextValue>(
    () => ({
      tasks,
      isLoading,
      storageMode: useCloud ? "supabase" : "local",
      create: createTask,
      update: updateTask,
      remove: removeTask,
      reload: syncTasks,
      error,
      clearError,
    }),
    [tasks, isLoading, useCloud, createTask, updateTask, removeTask, syncTasks, error, clearError]
  );

  return <TaskContext.Provider value={api}>{children}</TaskContext.Provider>;
};

export const useTasks = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTasks must be used within TaskProvider");
  return ctx;
};
