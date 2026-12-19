import React, { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useTasks } from "../context/TaskContext";
import { TaskErrorBanner } from "../components/TaskErrorBanner";
import { StatusBadge } from "../components/StatusBadge";

const TaskDetails: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, remove, clearError, error } = useTasks();
  const task = useMemo(() => tasks.find((t) => t.id === id), [tasks, id]);

  if (!task) {
    return (
      <div className="container">
        <section className="section-box">
          <h2 style={{ margin: 0 }}>Task not found</h2>
          <p className="lead">This task may have been deleted or belongs to another browser session.</p>
          <div className="row">
            <Link className="btn primary" to="/tasks">
              Back to dashboard
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const formatDate = (value?: string) =>
    value ? new Date(value).toLocaleString() : "Not set";

  return (
    <div className="container">
      <TaskErrorBanner message={error} onDismiss={clearError} />
      <section className="section-box">
        <div className="header">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <StatusBadge task={task} />
            <h2 style={{ margin: 0 }}>{task.title}</h2>
          </div>
          <div className="row">
            <Link className="btn ghost" to="/tasks">
              Back
            </Link>
            <Link className="btn" to={`/tasks/${task.id}/edit`}>
              Edit
            </Link>
            <button
              className="btn danger"
              type="button"
              onClick={async () => {
                try {
                  clearError();
                  await remove(task.id);
                  navigate("/tasks", { replace: true });
                } catch (err) {
                  console.error("Unable to delete task.", err);
                }
              }}
            >
              Delete
            </button>
          </div>
        </div>

        <div className="task-card__body">
          {task.description ? (
            <p className="task-card__description">{task.description}</p>
          ) : (
            <p className="task-card__description task-card__description--empty">
              No description added.
            </p>
          )}
        </div>

        <dl className="grid cols-3" style={{ margin: 0 }}>
          <div className="kpi-card">
            <dt className="kpi-label">Due</dt>
            <dd style={{ margin: "4px 0 0", fontWeight: 600 }}>{formatDate(task.dueDate)}</dd>
          </div>
          <div className="kpi-card">
            <dt className="kpi-label">Created</dt>
            <dd style={{ margin: "4px 0 0", fontWeight: 600 }}>{formatDate(task.createdAt)}</dd>
          </div>
          <div className="kpi-card">
            <dt className="kpi-label">Last updated</dt>
            <dd style={{ margin: "4px 0 0", fontWeight: 600 }}>{formatDate(task.updatedAt)}</dd>
          </div>
        </dl>
      </section>
    </div>
  );
};

export default TaskDetails;
