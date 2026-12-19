import React from "react";
import ReactDOM from "react-dom/client";
import "./App.css";
import { TaskProvider } from "./context/TaskContext";
import { LanguageProvider } from "./context/LanguageContext";
import { AppErrorBoundary } from "./errors/AppErrorBoundary";
import { RouterProvider } from "react-router-dom";
import { router as routes } from "./routes";

const bootstrap = (
  <React.StrictMode>
    <AppErrorBoundary>
      <LanguageProvider>
        <TaskProvider>
          <RouterProvider router={routes} />
        </TaskProvider>
      </LanguageProvider>
    </AppErrorBoundary>
  </React.StrictMode>
);

ReactDOM.createRoot(document.getElementById("root")!).render(bootstrap);
