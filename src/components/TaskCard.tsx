import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import { useLanguage } from "../context/LanguageContext";
import type { Task } from "../types/task";
import { StatusBadge } from "./StatusBadge";
import { toInputDateValue } from "../lib/date";

type TaskCardProps = {
  task: Task;
  onDelete?: (id: string) => Promise<void> | void;
};

const formatDate = (value: string | undefined, fallback: string, lang: string) =>
  value
    ? new Date(value).toLocaleString(lang === "es" ? "es-MX" : "en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : fallback;

export const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete }) => {
  const { update, remove, clearError } = useTasks();
  const { lang, t } = useLanguage();
  const [isEditing, setIsEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? "");
  const [dueDate, setDueDate] = useState<string>(toInputDateValue(task.dueDate));
  const isDone = task.status === "done";

  useEffect(() => {
    if (!isEditing) {
      setTitle(task.title);
      setDescription(task.description ?? "");
      setDueDate(toInputDateValue(task.dueDate));
    }
  }, [task.title, task.description, task.dueDate, isEditing]);

  const handleDelete = async () => {
    setBusy(true);
    try {
      clearError();
      await (onDelete ?? remove)(task.id);
    } catch (err) {
      console.error("Unable to delete task.", err);
    } finally {
      setBusy(false);
    }
  };

  const trimmedTitle = title.trim();
  const canSave = trimmedTitle.length > 0 && trimmedTitle.length <= 120;

  const handleSave = async () => {
    if (!canSave) return;
    setBusy(true);
    try {
      clearError();
      const dueDateIso = dueDate ? new Date(dueDate).toISOString() : undefined;
      await update(task.id, {
        title: trimmedTitle,
        description: description.trim() || undefined,
        dueDate: dueDateIso,
      });
      setIsEditing(false);
    } catch (err) {
      console.error("Unable to update task.", err);
    } finally {
      setBusy(false);
    }
  };

  const handleToggleStatus = async () => {
    setBusy(true);
    try {
      clearError();
      await update(task.id, { status: isDone ? "todo" : "done" });
    } catch (err) {
      console.error("Unable to toggle task status.", err);
    } finally {
      setBusy(false);
    }
  };

  const meta = useMemo(
    () => [
      { label: t.dueLabel, value: formatDate(task.dueDate, t.noDue, lang) },
      { label: t.createdLabel, value: formatDate(task.createdAt, "—", lang) },
    ],
    [task.dueDate, task.createdAt, t.dueLabel, t.noDue, t.createdLabel, lang]
  );

  return (
    <article className={`task-card ${isDone ? "card--done" : ""}`}>
      <div className="task-card__heading">
        <div className="task-card__title-row">
          {isEditing ? (
            <input
              className="input"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              autoFocus
            />
          ) : (
            <h3 className="task-card__title">{task.title}</h3>
          )}
          <StatusBadge task={task} />
        </div>
        <p className="task-card__meta-text">
          {t.updatedLabel} {formatDate(task.updatedAt, "—", lang)}
        </p>
      </div>

      <div className="task-card__body">
        {isEditing ? (
          <textarea
            className="textarea"
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        ) : description ? (
          <p className="task-card__description">{description}</p>
        ) : (
          <p className="task-card__description task-card__description--empty">{t.emptyDesc}</p>
        )}
      </div>

      {isEditing && (
        <div className="field">
          <label className="field-label" htmlFor={`due-${task.id}`}>
            {t.fieldDue}
          </label>
          <input
            id={`due-${task.id}`}
            className="input"
            type="datetime-local"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
          />
        </div>
      )}

      <div className="task-card__meta">
        {meta.map((item) => (
          <div key={item.label} className="task-card__meta-item">
            <span className="task-card__meta-label">{item.label}</span>
            <span className="task-card__meta-value">{item.value}</span>
          </div>
        ))}
      </div>

      <div className="task-card__actions">
        {isEditing ? (
          <>
            <button
              className="btn ghost"
              type="button"
              onClick={() => setIsEditing(false)}
              disabled={busy}
            >
              {t.btnCancel}
            </button>
            <button
              className="btn primary"
              type="button"
              onClick={handleSave}
              disabled={!canSave || busy}
            >
              {t.btnSave}
            </button>
          </>
        ) : (
          <>
            <Link className="btn ghost" to={`/tasks/${task.id}`}>
              {t.btnDetails}
            </Link>
            <button
              className="btn ghost"
              type="button"
              onClick={() => setIsEditing(true)}
              disabled={busy}
            >
              {t.btnEdit}
            </button>
            <button
              className={`btn ${isDone ? "ghost" : "accent-outline"}`}
              type="button"
              onClick={handleToggleStatus}
              disabled={busy}
            >
              {isDone ? t.btnReopen : t.btnComplete}
            </button>
            <button
              className="btn danger"
              type="button"
              onClick={handleDelete}
              disabled={busy}
            >
              {t.btnDelete}
            </button>
          </>
        )}
      </div>
    </article>
  );
};
