import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";

const AuthCallback: React.FC = () => {
  const navigate = useNavigate();
  const { isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isLoading && isAuthenticated) {
      navigate("/tasks", { replace: true });
    }
  }, [isLoading, isAuthenticated, navigate]);

  return (
    <div className="container">
      <section className="section-box">
        <h2 style={{ margin: 0 }}>Completing sign in…</h2>
        <p className="lead">
          {isLoading
            ? "Confirming your Supabase session and loading your workspace."
            : "Your email is verified. Continue to your tasks dashboard."}
        </p>
        {!isLoading && !isAuthenticated && (
          <div className="row">
            <Link className="btn primary" to="/login">
              Sign in
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default AuthCallback;
