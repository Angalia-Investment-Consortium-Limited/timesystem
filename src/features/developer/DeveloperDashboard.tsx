import { Activity, Database, Server, GitBranch, Wifi, Users, Shield, Layout, MemoryStick } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth, useRole, usePortal, useOnlineStatus } from "../../hooks";

export const DeveloperDashboard = () => {
  const { user } = useAuth();
  const role = useRole();
  const portal = usePortal();
  const { isOnline } = useOnlineStatus();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Developer Console</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">Sprint 2.5 — Infrastructure & Quality Foundation</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Environment</CardTitle>
            <Server className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{import.meta.env.MODE.toUpperCase()}</div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">v1.2.0-sprint2.5</p>
          </CardContent>
        </Card>
        
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Firebase Status</CardTitle>
            <Database className="h-4 w-4 text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-400">Connected</div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Firestore & Auth active</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Network State</CardTitle>
            <Wifi className={`h-4 w-4 ${isOnline ? "text-green-400" : "text-red-400"}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${isOnline ? "text-green-400" : "text-red-400"}`}>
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
            <div className="text-2xl font-bold">Sprint 2.5</div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Build: 2026-07-30</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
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
              <span className="text-slate-400 dark:text-slate-500 dark:text-slate-400">User ID</span>
              <span className="font-mono text-slate-200">{user?.uid || "Not logged in"}</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-400 dark:text-slate-500 dark:text-slate-400">Email</span>
              <span className="font-mono text-slate-200">{user?.email || "N/A"}</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-400 dark:text-slate-500 dark:text-slate-400 flex items-center"><Shield className="w-4 h-4 mr-1" /> Role</span>
              <span className="font-mono text-cyan-600 dark:text-cyan-400">{role || "None"}</span>
            </div>
            <div className="flex justify-between items-center pb-2">
              <span className="text-slate-400 dark:text-slate-500 dark:text-slate-400 flex items-center"><Layout className="w-4 h-4 mr-1" /> Portal</span>
              <span className="font-mono text-purple-400">{portal || "None"}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-pink-400" />
              Performance Monitor
            </CardTitle>
            <CardDescription>Mocked application health & metrics.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-400 dark:text-slate-500 dark:text-slate-400">Render Time (Avg)</span>
              <span className="font-mono text-green-400">12ms</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-400 dark:text-slate-500 dark:text-slate-400">Firestore Requests</span>
              <span className="font-mono text-yellow-400">42 / min</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-400 dark:text-slate-500 dark:text-slate-400">Storage Requests</span>
              <span className="font-mono text-slate-200">0 / min</span>
            </div>
            <div className="flex justify-between items-center pb-2">
              <span className="text-slate-400 dark:text-slate-500 dark:text-slate-400 flex items-center"><MemoryStick className="w-4 h-4 mr-1"/> Memory Usage</span>
              <span className="font-mono text-slate-200">~ 45 MB</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
