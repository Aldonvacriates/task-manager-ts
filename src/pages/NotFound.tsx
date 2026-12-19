import React from "react";
import { Link } from "react-router-dom";

const NotFound: React.FC = () => {
  return (
    <div className="container">
      <section className="section-box error-view">
        <span className="pill-badge">404</span>
        <h1>We couldn&apos;t find that page.</h1>
        <p className="lead">
          The link may be broken or the route may have moved. Head back to your task dashboard to continue.
        </p>
        <div className="row">
          <Link className="btn primary" to="/tasks">
            Go to dashboard
          </Link>
          <Link className="btn" to="/home">
            Overview
          </Link>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
