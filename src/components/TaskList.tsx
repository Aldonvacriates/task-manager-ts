import React from "react";
import { useTasks } from "../context/TaskContext";
import { useLanguage } from "../context/LanguageContext";
import type { Task } from "../types/task";
import { TaskCard } from "./TaskCard";

type TaskListProps = {
  tasks?: Task[];
  onDelete?: (id: string) => Promise<void> | void;
  emptyMessage?: React.ReactNode;
};

export const TaskList: React.FC<TaskListProps> = ({ tasks, onDelete, emptyMessage }) => {
  const { tasks: contextTasks, remove } = useTasks();
  const { t } = useLanguage();
  const list = tasks ?? contextTasks;
  const handleDelete = onDelete ?? remove;

  if (!list.length) {
    return <div className="empty-box">{emptyMessage ?? t.emptyTasks}</div>;
  }

  return (
    <div className="tasks-grid">
      {list.map((task) => (
        <TaskCard key={task.id} task={task} onDelete={handleDelete} />
      ))}
    </div>
  );
};
