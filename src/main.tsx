import React from "react";
import ReactDOM from "react-dom/client";
import "./App.css";
import { LanguageProvider } from "./context/LanguageContext";
import { AppErrorBoundary } from "./errors/AppErrorBoundary";
import { RouterProvider } from "react-router-dom";
import { router as routes } from "./routes";

const bootstrap = (
  <React.StrictMode>
    <AppErrorBoundary>
      <LanguageProvider>
        <RouterProvider router={routes} />
      </LanguageProvider>
    </AppErrorBoundary>
  </React.StrictMode>
);

ReactDOM.createRoot(document.getElementById("root")!).render(bootstrap);
