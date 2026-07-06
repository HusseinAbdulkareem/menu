import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AdminProtectedRoute } from "@/components/AdminProtectedRoute";
import { AdminShell } from "@/components/AdminShell";
import { DashboardShell } from "@/components/DashboardShell";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { AppearancePage } from "@/pages/AppearancePage";
import { CategoriesPage } from "@/pages/CategoriesPage";
import { DashboardHome } from "@/pages/DashboardHome";
import { LoginPage } from "@/pages/LoginPage";
import { NotFound } from "@/pages/NotFound";
import { ProductsPage } from "@/pages/ProductsPage";
import { SettingsPage } from "@/pages/SettingsPage";
import { TablesPage } from "@/pages/TablesPage";
import { TableRequestsPage } from "@/pages/TableRequestsPage";
import { QrPage } from "@/pages/QrPage";
import { TemplatesPage } from "@/pages/TemplatesPage";
import { AdminDashboardPage } from "@/pages/admin/AdminDashboardPage";
import { AdminRestaurantDetailPage } from "@/pages/admin/AdminRestaurantDetailPage";
import { AdminRestaurantsPage } from "@/pages/admin/AdminRestaurantsPage";
import { AdminSettingsPage } from "@/pages/admin/AdminSettingsPage";
import { AdminUsersPage } from "@/pages/admin/AdminUsersPage";
import { useAuthStore } from "@/store/useAuthStore";

export default function App() {
  const restoreSession = useAuthStore((s) => s.restoreSession);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<Navigate to="/login" replace />} />

      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="menu-builder" element={<Navigate to="/products" replace />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="tables" element={<TablesPage />} />
        <Route path="table-requests" element={<TableRequestsPage />} />
        <Route path="templates" element={<TemplatesPage />} />
        <Route path="qr" element={<QrPage />} />
        <Route path="appearance" element={<AppearancePage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route
        path="/admin"
        element={
          <AdminProtectedRoute>
            <AdminShell />
          </AdminProtectedRoute>
        }
      >
        <Route index element={<AdminDashboardPage />} />
        <Route path="restaurants" element={<AdminRestaurantsPage />} />
        <Route path="restaurants/:id" element={<AdminRestaurantDetailPage />} />
        <Route path="users" element={<AdminUsersPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
