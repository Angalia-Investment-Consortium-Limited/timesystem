import { Navigate, Outlet } from "react-router-dom";

export const DeveloperRoute = () => {
  // TEMPORARILY DISABLED FOR PRESENTATION: 
  // Normally, this blocks access in production. We are leaving it accessible 
  // so you can use the Dev Console User Switcher while presenting on Firebase Hosting.
  /*
  if (!import.meta.env.DEV) {
    return <Navigate to="/" replace />;
  }
  */

  return <Outlet />;
};
