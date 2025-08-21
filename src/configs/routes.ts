import DashboardPage from "../pages/DashboardPage";
import LoginPage from "../pages/LoginPage";

export const publicRoutes = [
  {
    path: "/login",
    element: LoginPage,
    layout: "auth",
  },
];

export const privateRoutes = [
  {
    path: "/dashboard",
    element: DashboardPage,
    layout: "main",
    child: null,
  },
];
