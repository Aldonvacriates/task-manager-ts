import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema, type TaskInput } from "../validation/taskSchema";
import { useTasks } from "../context/TaskContext";
import { TaskErrorBanner } from "../components/TaskErrorBanner";
import { toInputDateValue } from "../lib/date";

const TaskEdit: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, update, clearError, error } = useTasks();
  const [submitting, setSubmitting] = useState(false);
  const task = tasks.find((t) => t.id === id);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskInput>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(taskSchema) as any,
    values: task
      ? {
          title: task.title,
          description: task.description ?? "",
          status: task.status,
          priority: task.priority,
          dueDate: toInputDateValue(task.dueDate),
        }
      : undefined,
  });

  if (!task) {
    return (
      <div className="container">
        <section className="section-box">Task not found.</section>
      </div>
    );
  }

  const onSubmit = async (data: TaskInput) => {
    setSubmitting(true);
    try {
      clearError();
      await update(task.id, data);
      navigate(`/tasks/${task.id}`);
    } catch (err) {
      console.error("Unable to update task.", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <TaskErrorBanner message={error} onDismiss={clearError} />
      <section className="section-box">
        <div className="section-head">
          <h2>Edit task</h2>
          <p>Changes sync immediately to your active workspace.</p>
        </div>
        <form className="grid cols-2" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="field">
            <label className="field-label" htmlFor="edit-title">
              Title
            </label>
            <input id="edit-title" className="input" {...register("title")} />
            {errors.title && <span className="field-error">{errors.title.message}</span>}
          </div>

          <div className="field">
            <label className="field-label" htmlFor="edit-priority">
              Priority
            </label>
            <select id="edit-priority" className="select" {...register("priority")}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="edit-status">
              Status
            </label>
            <select id="edit-status" className="select" {...register("status")}>
              <option value="todo">To do</option>
              <option value="in_progress">In progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="edit-due">
              Due date
            </label>
            <input
              id="edit-due"
              type="datetime-local"
              className="input"
              {...register("dueDate")}
            />
            {errors.dueDate && <span className="field-error">{errors.dueDate.message}</span>}
          </div>

          <div className="field" style={{ gridColumn: "1 / -1" }}>
            <label className="field-label" htmlFor="edit-desc">
              Description
            </label>
            <textarea
              id="edit-desc"
              rows={5}
              className="textarea"
              {...register("description")}
            />
          </div>

          <div className="row" style={{ gridColumn: "1 / -1", justifyContent: "flex-end" }}>
            <button className="btn ghost" type="button" onClick={() => navigate(-1)}>
              Cancel
            </button>
            <button className="btn primary" type="submit" disabled={submitting}>
              Save changes
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default TaskEdit;
