import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { useLanguage } from "../context/LanguageContext";

const HomePage: React.FC = () => {
  const { isConfigured, isAuthenticated, enterDemoMode } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const highlights = [
    {
      title: "Strict TypeScript + Zod 4",
      body: "Every task creation and edit flow validates against a shared Zod schema with react-hook-form before persisting.",
    },
    {
      title: "URL-Synced Filter State",
      body: "Search queries, status, priority, and sort direction live in validated URL parameters so filtered views are shareable.",
    },
    {
      title: "Supabase Auth + Postgres RLS",
      body: "Signed-in users store tasks in PostgreSQL protected by strict Row Level Security, with a one-click local demo workspace.",
    },
  ];

  return (
    <div className="container">
      <section className="hero-section">
        <div>
          <span className="pill-badge">{t.dashBadge}</span>
          <h1>
            {t.dashTitlePrefix}
            <span className="hero-accent">{t.dashTitleAccent}</span>
          </h1>
          <p className="lead">{t.dashLead}</p>
          <div className="hero-actions">
            {isConfigured && !isAuthenticated ? (
              <>
                <Link className="btn primary lg" to="/login">
                  {t.login}
                </Link>
                <button
                  type="button"
                  className="btn accent-outline lg"
                  onClick={() => {
                    enterDemoMode();
                    navigate("/tasks");
                  }}
                >
                  {t.tryDemo}
                </button>
              </>
            ) : (
              <Link className="btn primary lg" to="/tasks">
                {t.navDashboard}
              </Link>
            )}
          </div>
        </div>

        <aside className="kpi-panel" aria-label="Architecture summary">
          <div className="kpi-grid">
            <div className="kpi-card">
              <span className="kpi-label">Frontend</span>
              <span className="kpi-value">React 19</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Database</span>
              <span className="kpi-value accent">Postgres</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Validation</span>
              <span className="kpi-value">Zod 4</span>
            </div>
            <div className="kpi-card">
              <span className="kpi-label">Access Control</span>
              <span className="kpi-value accent">RLS</span>
            </div>
          </div>
        </aside>
      </section>

      <section className="section-box">
        <div className="section-head">
          <h2>Architecture highlights</h2>
          <p>Focused full-stack patterns engineered for reliability and strict data isolation.</p>
        </div>
        <div className="grid cols-3">
          {highlights.map((item) => (
            <article key={item.title} className="feature-card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
