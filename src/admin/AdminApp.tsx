import React from "react";
import { Routes, Route, Navigate, Outlet } from "react-router-dom";
import { Layout } from "../components_2/Layout";
import "../index_2.css";
import {
  DashboardOverview,
  ProductsPage,
  OrdersPage,
  UsersPage,
  ProfileSettings,
} from "../pages/AdminPages";

const defaultUser = {
  name: "Suresh Raina",
  avatar: "https://images.unsplash.com/photo-1617386124435-9eb3935b1e11",
  role: "Admin",
};

/* Admin Layout */
function AdminLayout() {
  return (
    <Layout user={defaultUser}>
      <Outlet />
    </Layout>
  );
}

export default function AdminApp() {
  return (
    <Routes>
      <Route element={<AdminLayout />}>
        {/* Default Admin Page */}
        <Route index element={<Navigate to="dashboard" replace />} />

        <Route path="dashboard" element={<DashboardOverview />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="users" element={<UsersPage />} />
        <Route
          path="settings"
          element={<ProfileSettings user={defaultUser} />}
        />
      </Route>
    </Routes>
  );
}
