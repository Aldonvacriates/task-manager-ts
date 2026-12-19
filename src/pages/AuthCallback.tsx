import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useOptionalAuth } from "../auth/useAuth";

const AuthCallback: React.FC = () => {
  const navigate = useNavigate();
  const { isLoading, isAuthenticated, error, enterDemoMode } = useOptionalAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate("/tasks", { replace: true });
    }
  }, [isLoading, isAuthenticated, navigate]);

  if (error) {
    return (
      <div className="container">
        <section className="section-box error-view" role="alert">
          <span className="pill-badge">Auth0 callback error</span>
          <h1>Sign-in could not be completed.</h1>
          <p className="lead">{error.message}</p>
          <div className="row">
            <Link className="btn primary" to="/login">
              Back to sign in
            </Link>
            <button
              type="button"
              className="btn accent-outline"
              onClick={() => {
                enterDemoMode();
                navigate("/tasks", { replace: true });
              }}
            >
              Try live demo
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="section-box">
        <h2 style={{ margin: 0 }}>Completing sign in…</h2>
        <p className="lead">
          {isLoading
            ? "Verifying your Auth0 session token and preparing your workspace."
            : "Redirecting you to your tasks dashboard…"}
        </p>
        {!isLoading && !isAuthenticated && (
          <div className="row">
            <Link className="btn primary" to="/login">
              Return to sign in
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default AuthCallback;
