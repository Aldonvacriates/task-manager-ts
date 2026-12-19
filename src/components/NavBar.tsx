import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { useLanguage } from "../context/LanguageContext";

export const NavBar: React.FC = () => {
  const { isConfigured, isAuthenticated, isDemoMode, user, signOut, exitDemoMode } =
    useAuth();
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();

  const canAccessWorkspace = !isConfigured || isAuthenticated || isDemoMode;

  return (
    <header className="topbar">
      <Link className="brand" to="/" aria-label="Task Manager TS — Aldo Website LLC">
        <img className="brand-logo" src="/Logo.svg" alt="" width={38} height={38} />
        <div className="brand-copy">
          <span className="brand-name">Task Manager TS</span>
          <span className="brand-sub">{t.brandSub}</span>
        </div>
      </Link>

      <nav className="nav-links" aria-label="Primary navigation">
        {canAccessWorkspace && (
          <>
            <NavLink to="/tasks">{t.navDashboard}</NavLink>
            <NavLink to="/tasks/new">{t.navNewTask}</NavLink>
          </>
        )}
        <NavLink to="/home">{t.navOverview}</NavLink>
        {isAuthenticated && <NavLink to="/profile">{t.navProfile}</NavLink>}
        <a href="https://aldowebsitellc.com" target="_blank" rel="noopener noreferrer">
          {t.navStudio}
        </a>
      </nav>

      <div className="topbar-actions">
        {isAuthenticated && user ? (
          <Link className="user-pill" to="/profile">
            <span className="user-pill__initial" aria-hidden="true">
              {user.name.slice(0, 1).toUpperCase()}
            </span>
            <span>{user.name}</span>
          </Link>
        ) : (
          isDemoMode && (
            <span className="status-pill">
              <span className="status-dot" aria-hidden="true" />
              <span>{t.demoBadge}</span>
            </span>
          )
        )}

        <div className="lang-switch" role="group" aria-label="Language selector">
          <button
            type="button"
            className={`lang-btn ${lang === "en" ? "active" : ""}`}
            aria-pressed={lang === "en"}
            onClick={() => setLang("en")}
          >
            EN
          </button>
          <button
            type="button"
            className={`lang-btn ${lang === "es" ? "active" : ""}`}
            aria-pressed={lang === "es"}
            onClick={() => setLang("es")}
          >
            ES
          </button>
        </div>

        {isConfigured ? (
          isAuthenticated ? (
            <button
              type="button"
              className="btn ghost"
              onClick={async () => {
                await signOut();
                navigate("/login", { replace: true });
              }}
            >
              {t.logout}
            </button>
          ) : (
            <>
              {isDemoMode && (
                <button
                  type="button"
                  className="btn ghost"
                  onClick={() => {
                    exitDemoMode();
                    navigate("/login");
                  }}
                >
                  {t.exitDemo}
                </button>
              )}
              <Link className="btn primary" to="/login">
                {t.login}
              </Link>
            </>
          )
        ) : (
          <a
            className="btn ghost"
            href="https://github.com/Aldonvacriates/task-manager-ts"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        )}
      </div>
    </header>
  );
};
