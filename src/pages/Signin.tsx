import React from "react";
import { useNavigate } from "react-router-dom";
import { isAuthConfigured, useOptionalAuth } from "../auth/useAuth";
import { useLanguage } from "../context/LanguageContext";

const Signin: React.FC = () => {
  const configured = isAuthConfigured();
  const { loginWithRedirect, enterDemoMode } = useOptionalAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="container">
      <section className="section-box">
        <span className="pill-badge">Auth0 Universal Login</span>
        <h2 style={{ margin: 0 }}>{t.login}</h2>
        <p className="lead">
          {configured
            ? "Sign in securely through Auth0 Universal Login, or jump straight into the local demo workspace."
            : "Auth0 environment variables are not configured locally. Continue in Demo Mode to test the full app."}
        </p>
        <div className="row">
          {configured && (
            <button
              className="btn primary"
              type="button"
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
            className={`btn ${configured ? "accent-outline" : "primary"}`}
            type="button"
            onClick={() => {
              enterDemoMode();
              navigate("/tasks", { replace: true });
            }}
          >
            {t.tryDemo}
          </button>
        </div>
      </section>
    </div>
  );
};

export default Signin;
