import React, { useState, useEffect } from "react";
import { useMasterData } from "../../hooks/useMasterData";
import { useProjects } from "../../hooks/useProjects";
import { kpiRepository, projectHealthRepository } from "../../services/repositories/monitoringRepository";
import { KPI, ProjectHealth } from "../../types";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Briefcase, TrendingUp, AlertTriangle } from "lucide-react";
import { Progress } from "../../components/ui/progress";
import { BarChart } from "../../components/charts/BarChart";
import { analyticsEngine } from "../../services/analytics/analyticsEngine";

export const SectorIntelligence = () => {
  const { items: sectors, isLoading: loadingSectors } = useMasterData("sectors");
  const { projects, isLoading: loadingProjects } = useProjects();
  
  const [kpis, setKpis] = useState<KPI[]>([]);
  const [healthScores, setHealthScores] = useState<ProjectHealth[]>([]);
  const [sectorPerformance, setSectorPerformance] = useState<any[]>([]);
  
  useEffect(() => {
    const loadMonitoringData = async () => {
      const allKpis = await kpiRepository.getAll();
      setKpis(allKpis);
      const allHealth = await projectHealthRepository.getAll();
      setHealthScores(allHealth);
      
      const sp = await analyticsEngine.getPerformanceBySector();
      setSectorPerformance(sp);
    };
    loadMonitoringData();
  }, []);

  if (loadingSectors || loadingProjects) {
    return <div className="p-8 text-center text-slate-500">Loading sector intelligence...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Sector Intelligence</h1>
        <p className="text-slate-500 mt-2">Performance and risk analysis across industrial sectors.</p>
      </div>

      <div className="bg-white p-4 rounded-xl border mb-6">
        <BarChart 
          title="Employment Generation by Sector" 
          xAxisData={sectorPerformance.map(sp => sp.sectorName)} 
          series={[{ name: 'Jobs Created', data: sectorPerformance.map(sp => sp.employment) }]} 
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {sectors?.map(sector => {
          const sectorProjects = projects?.filter(p => p.sectorId === sector.id) || [];
          
          let totalInvestment = 0;
          let totalJobs = 0;
          let criticalProjects = 0;
          
          sectorProjects.forEach(p => {
            totalInvestment += (p.investmentCommitment || 0);
            const kpi = kpis.find(k => k.projectId === p.id);
            if (kpi) {
              totalJobs += (kpi.employmentAchievementPercentage > 0 ? 100 : 0); // Simplified for mock
            }
            const health = healthScores.find(h => h.projectId === p.id);
            if (health && (health.status === "critical" || health.status === "needs_attention")) {
              criticalProjects++;
            }
          });

          return (
            <Card key={sector.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="flex items-center justify-between">
                  <span className="text-lg">{sector.name}</span>
                  <Briefcase className="w-5 h-5 text-slate-400" />
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-sm text-slate-500">Projects</span>
                  <span className="font-bold">{sectorProjects.length}</span>
                </div>
                <div className="flex justify-between items-center border-b pb-2">
                  <span className="text-sm text-slate-500">Investment</span>
                  <span className="font-bold text-blue-600">
                    {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(totalInvestment)}
                  </span>
                </div>
                <div className="flex justify-between items-center pb-2">
                  <span className="text-sm text-slate-500">Critical Risks</span>
                  <div className="flex items-center gap-2">
                    {criticalProjects > 0 && <AlertTriangle className="w-4 h-4 text-orange-500" />}
                    <span className="font-bold">{criticalProjects}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
        {(!sectors || sectors.length === 0) && (
          <div className="col-span-full p-8 text-center text-slate-500">No sectors configured.</div>
        )}
      </div>
    </div>
  );
};
