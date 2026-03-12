// ==========================================
// DEYAR Admin — Main Layout
// ==========================================

import React from "react";
import { Outlet, Navigate } from "react-router-dom";
import { Box, Toolbar, CircularProgress } from "@mui/material";
import AdminSidebar, { DRAWER_WIDTH } from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import { useAdminAuth } from "../../hooks/use-admin-auth";

const AdminLayout: React.FC = () => {
  const { isAuthenticated, isLoading, logout } = useAdminAuth();

  if (isLoading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
        }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <AdminSidebar />
      <AdminHeader onLogout={logout} />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          backgroundColor: "background.default",
          minHeight: "100vh",
        }}>
        <Toolbar /> {/* Spacer for fixed AppBar */}
        <Box sx={{ p: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};

export default AdminLayout;
