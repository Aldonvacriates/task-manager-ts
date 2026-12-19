import React from "react";
import type { Task } from "../types/task";
import { useLanguage } from "../context/LanguageContext";

export const StatusBadge: React.FC<{
  task: Pick<Task, "status" | "priority">;
}> = ({ task }) => {
  const { t } = useLanguage();

  const statusMap: Record<Task["status"], string> = {
    todo: t.statusTodo,
    in_progress: t.statusProgress,
    done: t.statusDone,
  };

  const priorityMap: Record<Task["priority"], string> = {
    low: t.prioLow,
    medium: t.prioMedium,
    high: t.prioHigh,
  };

  const statusLabel = statusMap[task.status];
  const priorityLabel = priorityMap[task.priority];

  return (
    <span className="task-chip-group" aria-label={`${statusLabel}, ${priorityLabel}`}>
      <span className={`task-chip task-chip--status-${task.status}`}>{statusLabel}</span>
      <span className={`task-chip task-chip--priority-${task.priority}`}>{priorityLabel}</span>
    </span>
  );
};
