import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { AlertTriangle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projectHealthRepository } from "../../../services/repositories/monitoringRepository";
import { ProjectHealth } from "../../../types";
import { healthEngine } from "../../../services/monitoring/healthEngine";

export const HealthSimulator = () => {
  const [healths, setHealths] = useState<ProjectHealth[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchHealths = async () => {
    setLoading(true);
    const data = await projectHealthRepository.getAll();
    setHealths(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchHealths();
  }, []);

  const recalculateAll = async () => {
    setLoading(true);
    for (const health of healths) {
      if (health.projectId) {
        await healthEngine.assessProjectHealth(health.projectId);
      }
    }
    await fetchHealths();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "excellent": return "text-green-600";
      case "good": return "text-emerald-600";
      case "moderate": return "text-yellow-600";
      case "needs_attention": return "text-orange-600";
      case "critical": return "text-red-600";
      default: return "text-slate-600";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-indigo-500" />
          Health Simulator
        </CardTitle>
        <CardDescription>View and force-recalculate Project Health.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={recalculateAll} disabled={loading}>
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Force Assess All Projects
        </Button>
        <div className="border rounded-md overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-900 border-b">
              <tr>
                <th className="px-4 py-2">Project ID</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Score</th>
                <th className="px-4 py-2">Reasons</th>
              </tr>
            </thead>
            <tbody>
              {healths.map(h => (
                <tr key={h.id} className="border-b">
                  <td className="px-4 py-2 font-mono text-xs">{h.projectId}</td>
                  <td className={`px-4 py-2 font-bold ${getStatusColor(h.status)}`}>{h.status.toUpperCase()}</td>
                  <td className="px-4 py-2">{h.score}</td>
                  <td className="px-4 py-2 text-xs text-slate-500 max-w-xs truncate">{h.reasons.join(", ")}</td>
                </tr>
              ))}
              {healths.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-4 text-center text-slate-500">No Health records found. Run Seeder first.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};
