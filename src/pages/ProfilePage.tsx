import React from "react";
import { Link } from "react-router-dom";
import { isAuthConfigured, useOptionalAuth } from "../auth/useAuth";
import Logout from "../components/Logout";

const ProfilePage: React.FC = () => {
  const configured = isAuthConfigured();
  const { isAuthenticated, isLoading, user, loginWithRedirect } =
    useOptionalAuth();

  if (!configured) {
    return (
      <div className="container">
        <section className="section-box">
          <h2 style={{ margin: 0 }}>Profile</h2>
          <p className="lead">
            Auth0 credentials are not configured in this environment. You are running in local demo mode.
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
          <p className="lead">Sign in with Auth0 to view your authenticated account details.</p>
          <div className="row">
            <button className="btn primary" type="button" onClick={() => loginWithRedirect()}>
              Sign in
            </button>
            <Link className="btn" to="/tasks">
              Back to dashboard
            </Link>
          </div>
        </section>
      </div>
    );
  }

  const entries = Object.entries(user).filter(([, value]) =>
    ["string", "number", "boolean"].includes(typeof value)
  );

  return (
    <div className="container">
      <section className="section-box">
        <div className="header">
          <div>
            <h2 style={{ margin: 0 }}>{user.name ?? "Profile"}</h2>
            <p className="small" style={{ margin: 0 }}>
              Authenticated Auth0 profile attributes.
            </p>
          </div>
          <Logout />
        </div>
        {user.picture && (
          <img
            src={user.picture}
            alt={user.name ?? "User avatar"}
            width={80}
            height={80}
            style={{ borderRadius: "50%" }}
          />
        )}
        <dl className="grid cols-3" style={{ margin: 0 }}>
          {entries.map(([key, value]) => (
            <div key={key} className="kpi-card">
              <dt className="kpi-label">{key}</dt>
              <dd style={{ margin: "4px 0 0", wordBreak: "break-word", fontWeight: 600 }}>
                {String(value)}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};

export default ProfilePage;
