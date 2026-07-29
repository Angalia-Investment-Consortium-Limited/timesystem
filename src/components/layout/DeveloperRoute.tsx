import { Navigate, Outlet } from "react-router-dom";

export const DeveloperRoute = () => {
  // Only allow access if the application is running in development mode
  if (!import.meta.env.DEV) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
