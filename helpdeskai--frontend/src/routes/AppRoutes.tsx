import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardPage } from "../pages/DashboardPage";
import { TicketListPage } from "../pages/TicketListPage";
import { TicketDetailPage } from "../pages/TicketDetailPage";
import { TicketCreatePage } from "../pages/TicketCreatePage";
import LoginPage from "../pages/LoginPage";
import { useAuth } from "../context/AuthContext";

export function AppRoutes() {
  const { isAuthenticated } = useAuth();

  return (
    <Routes>
      <Route
        path="/"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/login"
        element={
          isAuthenticated ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <LoginPage />
          )
        }
      />

      <Route
        path="/dashboard"
        element={
          isAuthenticated ? (
            <DashboardPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/tickets"
        element={
          isAuthenticated ? (
            <TicketListPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/tickets/new"
        element={
          isAuthenticated ? (
            <TicketCreatePage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="/tickets/:id"
        element={
          isAuthenticated ? (
            <TicketDetailPage />
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="*"
        element={
          <Navigate
            to={isAuthenticated ? "/dashboard" : "/login"}
            replace
          />
        }
      />
    </Routes>
  );
}