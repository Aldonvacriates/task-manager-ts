import React from "react";
import { isRouteErrorResponse, Link, useRouteError } from "react-router-dom";

export const RouteError: React.FC = () => {
  const error = useRouteError();
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error instanceof Error
      ? error.message
      : "An unexpected error occurred while rendering this view.";

  return (
    <div className="container">
      <section className="section-box error-view" role="alert">
        <span className="pill-badge">Workspace recovery</span>
        <h1>Something went wrong.</h1>
        <p className="lead">{message}</p>
        <div className="row">
          <Link className="btn primary" to="/">
            Back to dashboard
          </Link>
          <button
            type="button"
            className="btn"
            onClick={() => window.location.reload()}
          >
            Reload page
          </button>
        </div>
      </section>
    </div>
  );
};
