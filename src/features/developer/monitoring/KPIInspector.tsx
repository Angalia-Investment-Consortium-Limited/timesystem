import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Activity, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { kpiRepository } from "../../../services/repositories/monitoringRepository";
import { KPI } from "../../../types";
import { kpiEngine } from "../../../services/monitoring/kpiEngine";

export const KPIInspector = () => {
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchKpis = async () => {
    setLoading(true);
    const data = await kpiRepository.getAll();
    setKpis(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchKpis();
  }, []);

  const recalculateAll = async () => {
    setLoading(true);
    for (const kpi of kpis) {
      if (kpi.projectId) {
        await kpiEngine.calculateForProject(kpi.projectId);
      }
    }
    await fetchKpis();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-indigo-500" />
          KPI Inspector
        </CardTitle>
        <CardDescription>View and force-recalculate all KPIs.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={recalculateAll} disabled={loading}>
          <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Force Recalculate All Projects
        </Button>
        <div className="border rounded-md overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 dark:bg-slate-900 border-b">
              <tr>
                <th className="px-4 py-2">Project ID</th>
                <th className="px-4 py-2">Completion %</th>
                <th className="px-4 py-2">Realization %</th>
                <th className="px-4 py-2">Last Calculated</th>
              </tr>
            </thead>
            <tbody>
              {kpis.map(kpi => (
                <tr key={kpi.id} className="border-b">
                  <td className="px-4 py-2 font-mono text-xs">{kpi.projectId}</td>
                  <td className="px-4 py-2">{kpi.projectCompletionPercentage.toFixed(1)}%</td>
                  <td className="px-4 py-2">{kpi.investmentRealizationPercentage.toFixed(1)}%</td>
                  <td className="px-4 py-2 text-slate-500">{kpi.lastCalculatedAt ? new Date(kpi.lastCalculatedAt).toLocaleString() : 'Never'}</td>
                </tr>
              ))}
              {kpis.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-4 py-4 text-center text-slate-500">No KPIs found. Run Seeder first.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
};
