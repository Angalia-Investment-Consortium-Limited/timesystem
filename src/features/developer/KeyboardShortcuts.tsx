import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useNotification } from "../../hooks";

export const KeyboardShortcuts = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { addNotification } = useNotification();

  useEffect(() => {
    // Only register shortcuts in development mode
    if (!import.meta.env.DEV) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Check if Ctrl+Shift or Cmd+Shift is pressed
      if ((e.ctrlKey || e.metaKey) && e.shiftKey) {
        
        switch (e.key.toLowerCase()) {
          case 'd':
            e.preventDefault();
            if (location.pathname.startsWith('/dev')) {
              navigate('/');
              addNotification({ title: "Exited Dev Mode", message: "Returned to application", type: "info" });
            } else {
              navigate('/dev');
              addNotification({ title: "Entered Dev Mode", message: "Welcome to Developer Console", type: "success" });
            }
            break;
            
          case 'f':
            e.preventDefault();
            if (location.pathname.startsWith('/dev')) navigate('/dev/flags');
            break;
            
          case 'a':
            e.preventDefault();
            if (location.pathname.startsWith('/dev')) navigate('/dev/audit');
            break;
            
          case 'p':
            e.preventDefault();
            if (location.pathname.startsWith('/dev')) navigate('/dev/permissions');
            break;
            
          case 'n':
            e.preventDefault();
            if (location.pathname.startsWith('/dev')) navigate('/dev/notifications');
            break;
            
          case 'o':
            e.preventDefault();
            if (location.pathname.startsWith('/dev')) navigate('/dev/offline');
            break;
            
          case 's':
            e.preventDefault();
            if (location.pathname.startsWith('/dev')) navigate('/dev/scenarios');
            break;
            
          default:
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigate, location.pathname, addNotification]);

  return null; // This is a logic-only component
};
