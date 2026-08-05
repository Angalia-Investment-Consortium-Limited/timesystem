import { Outlet, NavLink } from "react-router-dom";
import { 
  Settings, 
  Building2, 
  ShieldCheck, 
  Activity,
  HeartPulse,
  Link2,
  ListTree,
  FileKey
} from "lucide-react";

export const SettingsLayout = () => {
  const navGroups = [
    {
      title: "General",
      items: [
        { label: "Settings Center", path: "/admin/settings", end: true, icon: <Settings className="w-4 h-4 mr-3" /> },
        { label: "Organization Profile", path: "/admin/settings/organization", icon: <Building2 className="w-4 h-4 mr-3" /> },
      ]
    },
    {
      title: "Users & Access",
      items: [
        { label: "Roles & Permissions", path: "/admin/settings/permissions", icon: <ShieldCheck className="w-4 h-4 mr-3" /> },
      ]
    },
    {
      title: "System",
      items: [
        { label: "System Configuration", path: "/admin/settings/config", icon: <ListTree className="w-4 h-4 mr-3" /> },
        { label: "Feature Management", path: "/admin/settings/features", icon: <FileKey className="w-4 h-4 mr-3" /> },
        { label: "Integrations", path: "/admin/settings/integrations", icon: <Link2 className="w-4 h-4 mr-3" /> },
      ]
    },
    {
      title: "Monitoring",
      items: [
        { label: "Audit Logs", path: "/admin/settings/audit-logs", icon: <FileKey className="w-4 h-4 mr-3" /> }, // Change icon later
        { label: "Activity Feed", path: "/admin/settings/activity", icon: <Activity className="w-4 h-4 mr-3" /> },
        { label: "System Health", path: "/admin/settings/health", icon: <HeartPulse className="w-4 h-4 mr-3" /> },
      ]
    }
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] overflow-hidden bg-slate-50">
      <div className="bg-white border-b border-slate-200 px-8 py-4 shrink-0">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Platform Settings</h1>
        <p className="text-slate-500 mt-1">Manage enterprise configuration, security, and integrations.</p>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Settings Sidebar */}
        <div className="w-64 bg-white border-r border-slate-200 shrink-0 overflow-y-auto">
          <nav className="p-4 space-y-6">
            {navGroups.map((group, idx) => (
              <div key={idx}>
                <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">
                  {group.title}
                </h4>
                <div className="space-y-1">
                  {group.items.map((item, i) => (
                    <NavLink
                      key={i}
                      to={item.path}
                      end={item.end}
                      className={({ isActive }) =>
                        `flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                          isActive
                            ? "bg-primary/10 text-primary"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                        }`
                      }
                    >
                      {item.icon}
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 overflow-y-auto p-8 relative">
          <Outlet />
        </div>
      </div>
    </div>
  );
};
