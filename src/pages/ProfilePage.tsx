import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import Logout from "../components/Logout";

const ProfilePage: React.FC = () => {
  const { isConfigured, isAuthenticated, isLoading, user } = useAuth();

  if (!isConfigured) {
    return (
      <div className="container">
        <section className="section-box">
          <h2 style={{ margin: 0 }}>Profile</h2>
          <p className="lead">
            Supabase is not configured in this environment. You are running in local demo mode.
          </p>
          <div className="row">
            <Link className="btn primary" to="/tasks">
              Back to dashboard
            </Link>
          </div>
        </section>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container">
        <section className="section-box">Loading profile…</section>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="container">
        <section className="section-box">
          <h2 style={{ margin: 0 }}>Profile</h2>
          <p className="lead">Sign in with your Supabase account to view your profile details.</p>
          <div className="row">
            <Link className="btn primary" to="/login">
              Sign in
            </Link>
            <Link className="btn" to="/tasks">
              Back to dashboard
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="container">
      <section className="section-box">
        <div className="header">
          <div>
            <h2 style={{ margin: 0 }}>{user.name}</h2>
            <p className="small" style={{ margin: 0 }}>
              Authenticated Supabase account · PostgreSQL RLS enabled.
            </p>
          </div>
          <Logout />
        </div>
        <dl className="grid cols-3" style={{ margin: 0 }}>
          <div className="kpi-card">
            <dt className="kpi-label">Email</dt>
            <dd style={{ margin: "4px 0 0", wordBreak: "break-word", fontWeight: 600 }}>
              {user.email}
            </dd>
          </div>
          <div className="kpi-card">
            <dt className="kpi-label">User ID</dt>
            <dd style={{ margin: "4px 0 0", wordBreak: "break-word", fontWeight: 600 }}>
              {user.id}
            </dd>
          </div>
          <div className="kpi-card">
            <dt className="kpi-label">Member since</dt>
            <dd style={{ margin: "4px 0 0", fontWeight: 600 }}>
              {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "Active"}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
};

export default ProfilePage;
