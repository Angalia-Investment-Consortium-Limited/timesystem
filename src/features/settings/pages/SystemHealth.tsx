import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SystemHealth as SystemHealthType } from "../../../types/enterprise";
import { Activity, Server, Database, AlertTriangle, CheckCircle2 } from "lucide-react";

export const SystemHealth = () => {
  const [healthData] = useState<SystemHealthType>({
    id: "health_current",
    status: "operational",
    services: [
      { name: "Authentication API", status: "operational", latency: 45, lastChecked: Date.now() },
      { name: "Database Cluster", status: "operational", latency: 12, lastChecked: Date.now() },
      { name: "Storage Service", status: "operational", latency: 85, lastChecked: Date.now() },
      { name: "Email Gateway", status: "degraded", latency: 450, lastChecked: Date.now() }
    ],
    activeUsers: 142,
    errorRate: 0.05,
    cpuUsage: 45.2,
    memoryUsage: 68.9,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    isDeleted: false
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "operational": return <CheckCircle2 className="w-5 h-5 text-green-500" />;
      case "degraded": return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case "down": return <AlertTriangle className="w-5 h-5 text-red-500" />;
      default: return <Activity className="w-5 h-5 text-slate-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "operational": return "text-green-600 bg-green-50 border-green-200";
      case "degraded": return "text-yellow-600 bg-yellow-50 border-yellow-200";
      case "down": return "text-red-600 bg-red-50 border-red-200";
      default: return "text-slate-600 bg-slate-50 border-slate-200";
    }
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">System Health</h1>
          <p className="text-slate-500 mt-2">Monitor the operational status of all platform services.</p>
        </div>
        <div className={`px-4 py-2 rounded-full border flex items-center gap-2 font-medium ${getStatusColor(healthData.status)}`}>
          {getStatusIcon(healthData.status)}
          <span className="capitalize">System {healthData.status}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-500">Active Users</p>
                <p className="text-2xl font-bold text-slate-900">{healthData.activeUsers}</p>
              </div>
              <div className="p-3 bg-blue-50 rounded-full">
                <Activity className="w-5 h-5 text-blue-500" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-500">Error Rate</p>
                <p className="text-2xl font-bold text-slate-900">{healthData.errorRate}%</p>
              </div>
              <div className="p-3 bg-red-50 rounded-full">
                <AlertTriangle className="w-5 h-5 text-red-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-500">CPU Usage</p>
                <p className="text-2xl font-bold text-slate-900">{healthData.cpuUsage}%</p>
              </div>
              <div className="p-3 bg-indigo-50 rounded-full">
                <Server className="w-5 h-5 text-indigo-500" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-slate-500">Memory</p>
                <p className="text-2xl font-bold text-slate-900">{healthData.memoryUsage}%</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-full">
                <Database className="w-5 h-5 text-purple-500" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Service Status</CardTitle>
          <CardDescription>Real-time metrics for underlying infrastructure components.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {healthData.services.map((service: any, idx: number) => (
              <div key={idx} className="flex items-center justify-between p-4 rounded-lg border border-slate-100 bg-slate-50/50">
                <div className="flex items-center gap-4">
                  {getStatusIcon(service.status)}
                  <div>
                    <h4 className="font-medium text-slate-900">{service.name}</h4>
                    <p className="text-xs text-slate-500 capitalize">{service.status}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-slate-900">{service.latency} ms</div>
                  <div className="text-xs text-slate-500">Latency</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
