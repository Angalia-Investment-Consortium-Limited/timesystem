import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Gauge, MemoryStick, Database, Server, Clock, ServerOff, Wifi, AlertTriangle } from "lucide-react";
import { useOnlineStatus } from "../../hooks";

export const PerformanceMonitor = () => {
  const { isOnline } = useOnlineStatus();
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Performance Monitor</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Monitor system performance metrics and resource usage.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Average Render Time</CardTitle>
            <Clock className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">14ms</div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Excellent (Target &lt; 16ms)</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Firestore R/W (per min)</CardTitle>
            <Database className="h-4 w-4 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">42 / 12</div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Moderate traffic</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Memory Usage</CardTitle>
            <MemoryStick className="h-4 w-4 text-cyan-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-cyan-500">48 MB</div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Stable</p>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-800 dark:text-slate-300">Offline Queue Size</CardTitle>
            <ServerOff className="h-4 w-4 text-slate-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-700 dark:text-slate-300">{isOnline ? "0" : "5"}</div>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{isOnline ? "All synced" : "Pending mutations"}</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Server className="w-5 h-5 mr-2 text-purple-500" />
              Repository & Network
            </CardTitle>
            <CardDescription>Metrics for repository layer and network requests.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500">Total Repository Calls</span>
              <span className="font-mono font-medium text-slate-700 dark:text-slate-200">124</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500">Cache Hits / Misses</span>
              <span className="font-mono font-medium text-slate-700 dark:text-slate-200">112 / 12 (90% Hit Rate)</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500">Active Network Requests</span>
              <span className="font-mono font-medium text-slate-700 dark:text-slate-200">0</span>
            </div>
            <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500">Storage API Requests</span>
              <span className="font-mono font-medium text-slate-700 dark:text-slate-200">2</span>
            </div>
            <div className="flex justify-between items-center pb-2">
              <span className="text-slate-500">Avg Network Latency</span>
              <span className="font-mono font-medium text-green-500">45ms</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-yellow-500" />
              Slow Components (Mock)
            </CardTitle>
            <CardDescription>Components taking longer than 16ms to render.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-yellow-50 dark:bg-yellow-950/30 p-3 rounded-md border border-yellow-200 dark:border-yellow-900/50">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-yellow-800 dark:text-yellow-500">DataGrid (DatasetGenerator)</span>
                  <span className="font-mono text-yellow-600 dark:text-yellow-500">24ms</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5">
                  <div className="bg-yellow-500 h-1.5 rounded-full" style={{ width: '60%' }}></div>
                </div>
              </div>

              <div className="bg-orange-50 dark:bg-orange-950/30 p-3 rounded-md border border-orange-200 dark:border-orange-900/50">
                <div className="flex justify-between mb-1">
                  <span className="font-medium text-orange-800 dark:text-orange-500">MapWidget (Dashboard)</span>
                  <span className="font-mono text-orange-600 dark:text-orange-500">42ms</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-1.5">
                  <div className="bg-orange-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
