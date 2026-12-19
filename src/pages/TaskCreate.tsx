import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { taskSchema, type TaskInput } from "../validation/taskSchema";
import { useTasks } from "../context/TaskContext";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import type { Task } from "../types/task";
import { TaskErrorBanner } from "../components/TaskErrorBanner";

const TaskCreate: React.FC = () => {
  const { user } = useAuth();
  const { create, clearError, error } = useTasks();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<TaskInput>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(taskSchema) as any,
    defaultValues: { status: "todo", priority: "medium", dueDate: "" },
  });

  const onSubmit = async (data: TaskInput) => {
    const payload: Omit<Task, "id" | "createdAt" | "updatedAt"> = {
      ...data,
      ownerId: user?.id,
    };
    setSubmitting(true);
    try {
      clearError();
      const newTask = await create(payload);
      navigate(`/tasks/${newTask.id}`);
    } catch (err) {
      console.error("Unable to create task.", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <TaskErrorBanner message={error} onDismiss={clearError} />
      <section className="section-box">
        <div className="section-head">
          <h2>New task</h2>
          <p>Validated with Zod before saving.</p>
        </div>
        <form className="grid cols-2" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="field">
            <label className="field-label" htmlFor="create-title">
              Title
            </label>
            <input id="create-title" className="input" {...register("title")} />
            {errors.title && <span className="field-error">{errors.title.message}</span>}
          </div>

          <div className="field">
            <label className="field-label" htmlFor="create-priority">
              Priority
            </label>
            <select id="create-priority" className="select" {...register("priority")}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="create-status">
              Status
            </label>
            <select id="create-status" className="select" {...register("status")}>
              <option value="todo">To do</option>
              <option value="in_progress">In progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="create-due">
              Due date
            </label>
            <input
              id="create-due"
              type="datetime-local"
              className="input"
              {...register("dueDate")}
            />
            {errors.dueDate && <span className="field-error">{errors.dueDate.message}</span>}
          </div>

          <div className="field" style={{ gridColumn: "1 / -1" }}>
            <label className="field-label" htmlFor="create-desc">
              Description
            </label>
            <textarea
              id="create-desc"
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
              Create task
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default TaskCreate;
