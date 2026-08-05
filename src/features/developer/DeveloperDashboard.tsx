import { Activity, Database, Server, GitBranch, Wifi, Users, Shield, Layout, MemoryStick, Key, Bell, ToggleLeft, Cloud, ServerOff } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth, useRole, usePortal, useOnlineStatus } from "../../hooks";
import { useLocation } from "react-router-dom";
import { UserSwitcher } from "./UserSwitcher";
import { IdentitySeeder } from "./IdentitySeeder";

export const DeveloperDashboard = () => {
  const { user } = useAuth();
  const role = useRole();
  const portal = usePortal();
  const { isOnline } = useOnlineStatus();
  const location = useLocation();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Developer Dashboard</h1>
        <p className="text-slate-400 dark:text-slate-500 mt-2">Sprint 2.6 — Developer & Operations Console Extension</p>
      </div>

      {/* Top Level Platform Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Environment</CardTitle>
            <Server className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{import.meta.env.MODE.toUpperCase()}</div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">v1.2.0-sprint2.6</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Firebase Auth</CardTitle>
            <Key className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">Active</div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Authentication Service OK</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Network State</CardTitle>
            <Wifi className={`h-4 w-4 ${isOnline ? "text-green-400" : "text-red-400"}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isOnline ? "text-green-500" : "text-red-500"}`}>
              {isOnline ? "Online" : "Offline"}
            </div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Browser connectivity</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Current Sprint</CardTitle>
            <GitBranch className="h-4 w-4 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-500">Sprint 2.6</div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Commit: a1b2c3d4 (Mock)</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Session Context */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Users className="w-5 h-5 mr-2 text-cyan-600 dark:text-cyan-400" />
              Session Context
            </CardTitle>
            <CardDescription>Current user context for testing.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500">User ID</span>
              <span className="font-mono text-slate-700 dark:text-slate-200">{user?.uid || "Not logged in"}</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500">Email</span>
              <span className="font-mono text-slate-700 dark:text-slate-200">{user?.email || "N/A"}</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 flex items-center"><Shield className="w-4 h-4 mr-1" /> Role</span>
              <span className="font-mono text-cyan-600 dark:text-cyan-400">{role || "None"}</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 flex items-center"><Layout className="w-4 h-4 mr-1" /> Portal</span>
              <span className="font-mono text-purple-500">{portal || "None"}</span>
            </div>
            <div className="flex justify-between items-center pb-2">
              <span className="text-slate-500 flex items-center"><Activity className="w-4 h-4 mr-1" /> Current Route</span>
              <span className="font-mono text-slate-700 dark:text-slate-200">{location.pathname}</span>
            </div>
          </CardContent>
        </Card>

        {/* Platform Status */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-pink-500" />
              Platform Status
            </CardTitle>
            <CardDescription>Mocked health metrics of core services.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 flex items-center"><Database className="w-4 h-4 mr-2" /> Firestore Database</span>
              <span className="font-bold text-green-500">Healthy</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 flex items-center"><Cloud className="w-4 h-4 mr-2" /> Firebase Storage</span>
              <span className="font-bold text-green-500">Healthy</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 flex items-center"><ServerOff className="w-4 h-4 mr-2" /> Offline Engine</span>
              <span className="font-bold text-yellow-500">Queue: 0 Items</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 flex items-center"><Server className="w-4 h-4 mr-2" /> Repository Layer</span>
              <span className="font-bold text-green-500">Connected</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 flex items-center"><Bell className="w-4 h-4 mr-2" /> Notification Service</span>
              <span className="font-bold text-green-500">Running</span>
            </div>
            <div className="flex justify-between items-center pb-2">
              <span className="text-slate-500 flex items-center"><ToggleLeft className="w-4 h-4 mr-2" /> Feature Flags</span>
              <span className="font-bold text-cyan-500">Active (12 Flags)</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sprint 2.7 Identity Tools */}
      <div className="grid gap-6 md:grid-cols-2 mt-6">
        <UserSwitcher />
        <IdentitySeeder />
      </div>
    </div>
  );
};
