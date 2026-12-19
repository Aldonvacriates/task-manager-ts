import React from "react";
import { useNavigate } from "react-router-dom";
import { isAuthConfigured, useOptionalAuth } from "../auth/useAuth";
import { useLanguage } from "../context/LanguageContext";

const LoginLanding: React.FC = () => {
  const authReady = isAuthConfigured();
  const { loginWithRedirect, enterDemoMode } = useOptionalAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const sampleTasks = [
    { title: "Finalize Q4 release checklist", status: t.statusProgress, cls: "in_progress", due: "In 2 days" },
    { title: "Audit mobile responsiveness", status: t.statusTodo, cls: "todo", due: "In 5 days" },
    { title: "Review Zod schema error states", status: t.statusDone, cls: "done", due: "Completed" },
  ];

  const handleDemo = () => {
    enterDemoMode();
    navigate("/tasks", { replace: true });
  };

  return (
    <div className="container">
      <section className="hero-section">
        <div>
          <span className="pill-badge">{t.loginBadge}</span>
          <h1>
            {t.loginTitlePrefix}
            <span className="hero-accent">{t.loginTitleAccent}</span>
          </h1>
          <p className="lead">{t.loginLead}</p>
          <div className="hero-actions">
            {authReady && (
              <button
                type="button"
                className="btn primary lg"
                onClick={() =>
                  loginWithRedirect({
                    appState: { returnTo: "/tasks" },
                    authorizationParams: { prompt: "login" },
                  })
                }
              >
                {t.login}
              </button>
            )}
            <button
              type="button"
              className={`btn lg ${authReady ? "accent-outline" : "primary"}`}
              onClick={handleDemo}
            >
              {t.tryDemo}
            </button>
          </div>
        </div>

        <aside className="kpi-panel" aria-label="Sample task preview">
          <ul className="sample-list">
            {sampleTasks.map((task) => (
              <li key={task.title} className="sample-item">
                <div>
                  <strong>{task.title}</strong>
                  <span className="small">{task.due}</span>
                </div>
                <span className={`task-chip task-chip--status-${task.cls}`}>
                  {task.status}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </section>
    </div>
  );
};

export default LoginLanding;
