/* eslint-disable react-refresh/only-export-components */
import React from "react";
import { Outlet, createBrowserRouter } from "react-router-dom";
import { ProtectedRoute } from "./auth/AuthenticationGuard";
import { AuthProviderWithNavigate } from "./auth/Auth0Provider";
import { TaskProvider } from "./context/TaskContext";
import { NavBar } from "./components/NavBar";
import Signup from "./pages/Signup";
import { Footer } from "./components/Footer";
import HomePage from "./pages/HomePage";
import Signin from "./pages/Signin";
import ProfilePage from "./pages/ProfilePage";
import AuthCallback from "./pages/AuthCallback";
import Dashboard from "./pages/Dashboard";
import TaskCreate from "./pages/TaskCreate";
import TaskDetails from "./pages/TaskDetails";
import TaskEdit from "./pages/TaskEdit";
import NotFound from "./pages/NotFound";
import LoginLanding from "./pages/LoginLanding";
import { RouteError } from "./errors/RouteError";

const Layout: React.FC = () => (
  <AuthProviderWithNavigate>
    <TaskProvider>
      <div className="shell">
        <NavBar />
        <main className="main-stack">
          <Outlet />
        </main>
        <Footer />
      </div>
    </TaskProvider>
  </AuthProviderWithNavigate>
);

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <RouteError />,
    children: [
      { path: "home", element: <HomePage /> },
      {
        path: "tasks",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        index: true,
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: "tasks/new",
        element: (
          <ProtectedRoute>
            <TaskCreate />
          </ProtectedRoute>
        ),
      },
      {
        path: "tasks/:id",
        element: (
          <ProtectedRoute>
            <TaskDetails />
          </ProtectedRoute>
        ),
      },
      {
        path: "tasks/:id/edit",
        element: (
          <ProtectedRoute>
            <TaskEdit />
          </ProtectedRoute>
        ),
      },
      {
        path: "profile",
        element: (
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        ),
      },
      { path: "login", element: <LoginLanding /> },
      { path: "signin", element: <Signin /> },
      { path: "signup", element: <Signup /> },
      { path: "callback", element: <AuthCallback /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
