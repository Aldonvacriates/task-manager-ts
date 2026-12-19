import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTasks } from "../context/TaskContext";
import { useLanguage } from "../context/LanguageContext";
import { useAuth } from "../auth/useAuth";
import { taskSchema, type TaskInput } from "../validation/taskSchema";
import type { Task } from "../types/task";

const TaskForm: React.FC = () => {
  const { create, clearError } = useTasks();
  const { user } = useAuth();
  const { t } = useLanguage();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<TaskInput>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(taskSchema) as any,
    defaultValues: {
      title: "",
      description: "",
      status: "todo",
      priority: "medium",
      dueDate: "",
    },
  });

  const watchedTitle = watch("title");
  const watchedDesc = watch("description");
  const watchedDue = watch("dueDate");
  const hasDraft = Boolean(watchedTitle || watchedDesc || watchedDue);

  const onSubmit = async (data: TaskInput) => {
    const payload: Omit<Task, "id" | "createdAt" | "updatedAt"> = {
      title: data.title.trim(),
      description: data.description?.trim() || undefined,
      status: data.status,
      priority: data.priority,
      dueDate: data.dueDate,
      ownerId: user?.id,
    };

    setSubmitting(true);
    try {
      clearError();
      await create(payload);
      reset();
    } catch (err) {
      console.error("Unable to create task.", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="grid" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="field">
        <label className="field-label" htmlFor="quick-title">
          {t.fieldTitle}
        </label>
        <input
          id="quick-title"
          className="input"
          placeholder={t.phTitle}
          {...register("title")}
        />
        {errors.title && <span className="field-error">{errors.title.message}</span>}
      </div>

      <div className="grid cols-3">
        <div className="field">
          <label className="field-label" htmlFor="quick-status">
            {t.fieldStatus}
          </label>
          <select id="quick-status" className="select" {...register("status")}>
            <option value="todo">{t.statusTodo}</option>
            <option value="in_progress">{t.statusProgress}</option>
            <option value="done">{t.statusDone}</option>
          </select>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="quick-priority">
            {t.fieldPriority}
          </label>
          <select id="quick-priority" className="select" {...register("priority")}>
            <option value="low">{t.prioLow}</option>
            <option value="medium">{t.prioMedium}</option>
            <option value="high">{t.prioHigh}</option>
          </select>
        </div>

        <div className="field">
          <label className="field-label" htmlFor="quick-due">
            {t.fieldDue}
          </label>
          <input
            id="quick-due"
            className="input"
            type="datetime-local"
            {...register("dueDate")}
          />
          {errors.dueDate && <span className="field-error">{errors.dueDate.message}</span>}
        </div>
      </div>

      <div className="field">
        <label className="field-label" htmlFor="quick-desc">
          {t.fieldDesc}
        </label>
        <textarea
          id="quick-desc"
          className="textarea"
          rows={3}
          placeholder={t.phDesc}
          {...register("description")}
        />
        {errors.description && <span className="field-error">{errors.description.message}</span>}
      </div>

      <div className="row" style={{ justifyContent: "flex-end" }}>
        <button
          className="btn ghost"
          type="button"
          onClick={() => reset()}
          disabled={!hasDraft || submitting}
        >
          {t.btnClear}
        </button>
        <button className="btn primary" type="submit" disabled={submitting}>
          {t.btnAddTask}
        </button>
      </div>
    </form>
  );
};

export default TaskForm;
