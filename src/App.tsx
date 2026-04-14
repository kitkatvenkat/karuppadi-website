import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import UserApp from "./user/UserApp";
import AdminApp from "./admin/AdminApp";
import { AuthPages } from "./auth/AuthPages";
import ProtectedRoute from "./routes/ProtectedRoute";
import { AuthProvider } from "./context/AuthContext";

const App: React.FC = () => {
  const role = localStorage.getItem("user_role"); // "USER" | "ADMIN" | null

  const getDefaultRoute = () => {
    if (role === "USER") return "/user";
    if (role === "ADMIN") return "/admin";
    return "/login";
  };

  return (
    <AuthProvider>
      <Routes>
        {/* Default route */}
        <Route path="/" element={<Navigate to='/user' replace />} />

        {/* Login/Register Pages */}
        <Route path="/login" element={<AuthPages />} />

        {/* User routes */}
        <Route
          path="/user/*"
          element={
            <ProtectedRoute allowedRole="USER">
              <UserApp />
            </ProtectedRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin/*"
          element={
            <ProtectedRoute allowedRole="ADMIN">
              <AdminApp />
            </ProtectedRoute>
          }
        />

        {/* Catch-all: redirect to login */}
        <Route path="*" element={<Navigate to="/user" replace />} />
      </Routes>
    </AuthProvider>
  );
};

export default App;
