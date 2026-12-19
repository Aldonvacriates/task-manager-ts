import React, { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const AuthCallback: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const returnTo =
    (location.state as { returnTo?: string } | null | undefined)?.returnTo ??
    "/";

  useEffect(() => {
    const timer = window.setTimeout(
      () => navigate(returnTo, { replace: true }),
      400
    );
    return () => window.clearTimeout(timer);
  }, [returnTo, navigate]);

  return (
    <div className="container">
      <section className="section-box">
        <h2 style={{ marginTop: 0 }}>Completing sign in…</h2>
        <p className="small">
          If you are not redirected automatically, continue to the{" "}
          <Link to="/">dashboard</Link>.
        </p>
      </section>
    </div>
  );
};

export default AuthCallback;
