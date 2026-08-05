import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { HeartPulse, ShieldCheck, Database, Cloud, Wifi, Bell, Server, Settings, ToggleLeft } from "lucide-react";

export const SystemHealth = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">System Health</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Overall platform health scores across core modules.</p>
      </div>

      <div className="mb-8">
        <Card className="bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg border-none">
          <CardContent className="p-8 flex items-center justify-between">
            <div>
              <h2 className="text-4xl font-bold">98%</h2>
              <p className="text-green-100 mt-2 text-lg">Overall Platform Health Score</p>
            </div>
            <HeartPulse className="w-24 h-24 opacity-20" />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <ShieldCheck className="w-8 h-8 text-green-500" />
              <span className="font-bold text-green-500">100%</span>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Authentication</h3>
            <p className="text-sm text-slate-500 mt-1">Firebase Auth</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <Database className="w-8 h-8 text-green-500" />
              <span className="font-bold text-green-500">98%</span>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Firestore</h3>
            <p className="text-sm text-slate-500 mt-1">Read/Write Latency OK</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <Cloud className="w-8 h-8 text-green-500" />
              <span className="font-bold text-green-500">100%</span>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Storage</h3>
            <p className="text-sm text-slate-500 mt-1">Bucket Connected</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <Wifi className="w-8 h-8 text-green-500" />
              <span className="font-bold text-green-500">100%</span>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Offline Engine</h3>
            <p className="text-sm text-slate-500 mt-1">Sync Ready</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <Bell className="w-8 h-8 text-green-500" />
              <span className="font-bold text-green-500">100%</span>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Notifications</h3>
            <p className="text-sm text-slate-500 mt-1">Dispatcher Active</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <Server className="w-8 h-8 text-yellow-500" />
              <span className="font-bold text-yellow-500">92%</span>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Repositories</h3>
            <p className="text-sm text-slate-500 mt-1">Cache Misses Detected</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <ToggleLeft className="w-8 h-8 text-green-500" />
              <span className="font-bold text-green-500">100%</span>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Feature Flags</h3>
            <p className="text-sm text-slate-500 mt-1">Synchronized</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <Settings className="w-8 h-8 text-green-500" />
              <span className="font-bold text-green-500">100%</span>
            </div>
            <h3 className="font-bold text-slate-800 dark:text-slate-200">Settings</h3>
            <p className="text-sm text-slate-500 mt-1">Valid Schema</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
