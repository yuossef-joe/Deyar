// ==========================================
// DEYAR Admin — Router Configuration
// ==========================================

import { createBrowserRouter } from "react-router-dom";
import AdminLayout from "./components/layout/AdminLayout";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import PropertiesPage from "./pages/PropertiesPage";
import PropertyFormPage from "./pages/PropertyFormPage";
import PropertyUnitsPage from "./pages/PropertyUnitsPage";
import BookingsPage from "./pages/BookingsPage";
import DevelopersPage from "./pages/DevelopersPage";
import DeveloperFormPage from "./pages/DeveloperFormPage";
import ContentPagesPage from "./pages/ContentPagesPage";
import PageFormPage from "./pages/PageFormPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import SettingsPage from "./pages/SettingsPage";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "users",
        element: <UsersPage />,
      },
      {
        path: "properties",
        element: <PropertiesPage />,
      },
      {
        path: "properties/new",
        element: <PropertyFormPage />,
      },
      {
        path: "properties/:id/edit",
        element: <PropertyFormPage />,
      },
      {
        path: "properties/:id/units",
        element: <PropertyUnitsPage />,
      },
      {
        path: "bookings",
        element: <BookingsPage />,
      },
      {
        path: "developers",
        element: <DevelopersPage />,
      },
      {
        path: "developers/new",
        element: <DeveloperFormPage />,
      },
      {
        path: "developers/:id/edit",
        element: <DeveloperFormPage />,
      },
      {
        path: "pages",
        element: <ContentPagesPage />,
      },
      {
        path: "pages/new",
        element: <PageFormPage />,
      },
      {
        path: "pages/:id/edit",
        element: <PageFormPage />,
      },
      {
        path: "analytics",
        element: <AnalyticsPage />,
      },
      {
        path: "settings",
        element: <SettingsPage />,
      },
    ],
  },
]);

export default router;
