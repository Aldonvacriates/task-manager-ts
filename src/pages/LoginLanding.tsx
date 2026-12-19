import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { useLanguage } from "../context/LanguageContext";
import { AuthFormCard } from "../components/AuthFormCard";

const LoginLanding: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/tasks", { replace: true });
    }
  }, [isAuthenticated, navigate]);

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
        </div>

        <AuthFormCard initialMode="signin" />
      </section>
    </div>
  );
};

export default LoginLanding;
