import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  Code,
  Database,
  Activity,
  Settings,
  ToggleLeft,
  WifiOff,
  Palette,
  Component,
  Route,
  Shield,
  FileDown,
  BookOpen,
  ArrowLeft,
  X,
  Play,
  Server,
  Webhook,
  Link,
  Key,
  Bell,
  ShieldAlert,
  Gauge,
  HeartPulse,
  PieChart
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNotification, useSettings } from "../../hooks";

const navItems = [
  { path: "/dev", label: "Dashboard", icon: Activity, exact: true },
  { path: "/dev/scenarios", label: "Scenario Manager", icon: Play },
  { path: "/dev/explorer", label: "Firestore Explorer", icon: Database },
  { path: "/dev/repositories", label: "Repository Inspector", icon: Server },
  { path: "/dev/api", label: "API Playground", icon: Webhook },
  { path: "/dev/integrations", label: "Integration Sandbox", icon: Link },
  { path: "/dev/flags", label: "Feature Flags", icon: ToggleLeft },
  { path: "/dev/permissions", label: "Permission Simulator", icon: Key },
  { path: "/dev/notifications", label: "Notification Simulator", icon: Bell },
  { path: "/dev/audit", label: "Audit Inspector", icon: ShieldAlert },
  { path: "/dev/performance", label: "Performance", icon: Gauge },
  { path: "/dev/health", label: "System Health", icon: HeartPulse },
  { path: "/dev/portal-health", label: "Portal Health", icon: Activity },
  { path: "/dev/docs", label: "Documentation", icon: BookOpen },
  { path: "/dev/settings", label: "Settings Viewer", icon: Settings },
  { path: "/dev/offline", label: "Offline Tools", icon: WifiOff },
  { path: "/dev/monitoring", label: "Monitoring Tools", icon: Activity },
  { path: "/dev/analytics/seeder", label: "Analytics Seeder", icon: PieChart },
  { path: "/dev/investor-seeder", label: "Investor Seeder", icon: Database },
  { path: "/dev/sprint5-seeders", label: "Sprint 5 Seeders", icon: Activity },
];

export const DeveloperLayout = () => {
  const navigate = useNavigate();
  const { notifications, markAsRead } = useNotification();
  const { settings } = useSettings();
  const isDark = settings.theme === "dark" || (settings.theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);

  return (
    <div className={`${isDark ? 'dark' : ''} flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-300 font-mono text-sm selection:bg-cyan-200 dark:bg-cyan-900`}>
      {/* Sidebar */}
      <aside className="w-64 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-cyan-600 dark:text-cyan-400 font-bold">
            <Code className="h-5 w-5" />
            <span>DEV CONSOLE</span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-md transition-colors ${
                  isActive
                    ? "bg-cyan-100 dark:bg-cyan-950 text-cyan-600 dark:text-cyan-400"
                    : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-100"
                }`
              }
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <Button 
            variant="outline" 
            className="w-full border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white text-slate-700 dark:text-slate-300"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Exit Dev Mode
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-8 relative">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
        
        {/* Simple Toaster for Developer Console */}
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
          {notifications.filter(n => !n.read).slice(0, 5).map((notif) => (
            <div 
              key={notif.id} 
              className={`p-4 rounded-lg shadow-lg border text-sm flex justify-between items-start ${
                notif.type === 'error' ? 'bg-red-950 border-red-900 text-red-200' :
                notif.type === 'warning' ? 'bg-yellow-950 border-yellow-900 text-yellow-200' :
                notif.type === 'success' ? 'bg-green-950 border-green-900 text-green-200' :
                'bg-blue-950 border-blue-900 text-blue-200'
              }`}
            >
              <div>
                <h4 className="font-bold mb-1">{notif.title}</h4>
                <p className="opacity-90">{notif.message}</p>
              </div>
              <button 
                onClick={() => markAsRead(notif.id)}
                className="ml-4 opacity-70 hover:opacity-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};
