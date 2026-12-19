import React from "react";
import { useNavigate } from "react-router-dom";
import { isAuthConfigured, useOptionalAuth } from "../auth/useAuth";
import { useLanguage } from "../context/LanguageContext";

const Signup: React.FC = () => {
  const configured = isAuthConfigured();
  const { loginWithRedirect, enterDemoMode } = useOptionalAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <div className="container">
      <section className="section-box">
        <span className="pill-badge">Auth0 Universal Login</span>
        <h2 style={{ margin: 0 }}>Create your account</h2>
        <p className="lead">
          {configured
            ? "Continue to Auth0 to create an account with isolated task storage, or try the instant demo workspace."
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
                  authorizationParams: { screen_hint: "signup" },
                })
              }
            >
              Sign up with Auth0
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

export default Signup;
