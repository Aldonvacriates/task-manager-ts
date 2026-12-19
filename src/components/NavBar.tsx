import React from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { isAuthConfigured, useOptionalAuth } from "../auth/useAuth";
import { useLanguage } from "../context/LanguageContext";

export const NavBar: React.FC = () => {
  const configured = isAuthConfigured();
  const { isAuthenticated, isDemoMode, user, loginWithRedirect, logout, exitDemoMode } =
    useOptionalAuth();
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();

  const canAccessWorkspace = !configured || isAuthenticated || isDemoMode;
  const userLabel = user?.given_name || user?.name || user?.email || t.navProfile;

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
            {user.picture && (
              <img
                className="user-pill__avatar"
                src={user.picture}
                alt=""
                width={22}
                height={22}
              />
            )}
            <span>{userLabel}</span>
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

        {configured ? (
          isAuthenticated ? (
            <button type="button" className="btn ghost" onClick={() => logout()}>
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
              <button
                type="button"
                className="btn primary"
                onClick={() =>
                  loginWithRedirect({
                    appState: { returnTo: "/tasks" },
                    authorizationParams: { prompt: "login" },
                  })
                }
              >
                {t.login}
              </button>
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
