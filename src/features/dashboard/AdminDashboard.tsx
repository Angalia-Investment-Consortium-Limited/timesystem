import { useState, useEffect, useMemo } from "react";
import { useInvestors } from "../../hooks/useInvestors";
import { useProjects } from "../../hooks/useProjects";
import { useMasterData } from "../../hooks/useMasterData";
import { Activity, Building2, FolderKanban, Users, Download, AlertTriangle, TrendingUp, TrendingDown, Clock, CheckSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { DashboardPreferencesModal } from "./DashboardPreferencesModal";
import { kpiRepository, executiveAlertRepository, projectHealthRepository } from "../../services/repositories/monitoringRepository";
import { KPI, ExecutiveAlert, ProjectHealth } from "../../types";
import { useAuth } from "../../hooks";
import { MonitoringManagerWorkspace } from "./workspaces/MonitoringManagerWorkspace";
import { MonitoringOfficerWorkspace } from "./workspaces/MonitoringOfficerWorkspace";
import { RegionalWorkspace } from "./workspaces/RegionalWorkspace";
import { SectorWorkspace } from "./workspaces/SectorWorkspace";
import { CommunicationsWorkspace } from "./workspaces/CommunicationsWorkspace";
import { ICTWorkspace } from "./workspaces/ICTWorkspace";
import { LineChart } from "../../components/charts/LineChart";
import { PieChart } from "../../components/charts/PieChart";
import { analyticsEngine } from "../../services/analytics/analyticsEngine";


export const AdminDashboard = () => {
  const { investors, isLoading: loadingInvestors } = useInvestors();
  const { projects, isLoading: loadingProjects } = useProjects();
  const { items: sectors } = useMasterData("sectors");
  const { roles } = useAuth();

  // Determine primary workspace from roles
  const primaryRole = roles.length > 0 ? roles[0].name.toLowerCase() : "";

  const [kpis, setKpis] = useState<KPI[]>([]);
  const [alerts, setAlerts] = useState<ExecutiveAlert[]>([]);
  const [healthScores, setHealthScores] = useState<ProjectHealth[]>([]);
  const [trends, setTrends] = useState<any[]>([]);
  
  useEffect(() => {
    const loadMonitoringData = async () => {
      const allKpis = await kpiRepository.getAll();
      setKpis(allKpis);
      const allAlerts = await executiveAlertRepository.getAll();
      setAlerts(allAlerts.filter(a => !a.isRead).slice(0, 5));
      const allHealth = await projectHealthRepository.getAll();
      setHealthScores(allHealth);
      
      const tr = await analyticsEngine.getHistoricalTrends('monthly');
      setTrends(tr);
    };
    loadMonitoringData();
  }, []);

  const totalInvestors = investors?.length || 0;
  const totalProjects = projects?.length || 0;
  
  const totalCommitment = useMemo(() => {
    if (!projects) return 0;
    return projects.reduce((acc, p) => acc + (p.investmentCommitment || 0), 0);
  }, [projects]);

  const totalRealized = useMemo(() => {
    return kpis.reduce((acc, kpi) => {
      const project = projects?.find(p => p.id === kpi.projectId);
      if (project && project.investmentCommitment) {
        return acc + (project.investmentCommitment * (kpi.investmentRealizationPercentage / 100));
      }
      return acc;
    }, 0);
  }, [kpis, projects]);

  const activeProjectsCount = useMemo(() => {
    if (!projects) return 0;
    return projects.filter(p => p.status === "active").length;
  }, [projects]);

  const highRiskProjectsCount = useMemo(() => {
    return healthScores.filter(h => h.status === "critical" || h.status === "needs_attention").length;
  }, [healthScores]);

  if (loadingInvestors || loadingProjects) {
    return <div className="p-8 text-center text-slate-500">Loading command center...</div>;
  }

  // Render role-specific workspaces
  if (primaryRole.includes("monitoring officer")) {
    return <MonitoringOfficerWorkspace />;
  }
  if (primaryRole.includes("regional officer")) {
    return <RegionalWorkspace />;
  }
  if (primaryRole.includes("sector officer")) {
    return <SectorWorkspace />;
  }
  if (primaryRole.includes("communications officer")) {
    return <CommunicationsWorkspace />;
  }
  if (primaryRole.includes("ict administrator") || primaryRole.includes("system administrator")) {
    return <ICTWorkspace />;
  }
  if (primaryRole.includes("head of monitoring") || primaryRole.includes("director of monitoring")) {
    return <MonitoringManagerWorkspace />;
  }

  // Fallback / Executive
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Executive Command Center</h1>
          <p className="text-slate-500 mt-2">Real-time intelligence on TISEZA's investment portfolio.</p>
        </div>
        <div className="flex items-center gap-3">
          <DashboardPreferencesModal />
          <Button variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Executive Report
          </Button>
        </div>
      </div>
      
      {/* Top Level KPIs */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Investment Commitment</CardTitle>
            <Building2 className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(totalCommitment)}
            </div>
            <p className="text-xs text-slate-500">Total pledged capital</p>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-emerald-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Capital Realized</CardTitle>
            <TrendingUp className="h-4 w-4 text-emerald-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
              {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(totalRealized)}
            </div>
            <p className="text-xs text-slate-500">
              {totalCommitment > 0 ? ((totalRealized / totalCommitment) * 100).toFixed(1) : 0}% realization rate
            </p>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-orange-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">High-Risk Projects</CardTitle>
            <AlertTriangle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">{highRiskProjectsCount}</div>
            <p className="text-xs text-slate-500">Requires immediate intervention</p>
          </CardContent>
        </Card>
        
        <Card className="border-l-4 border-l-purple-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Portfolio</CardTitle>
            <FolderKanban className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProjectsCount}</div>
            <p className="text-xs text-slate-500">Across {sectors?.length || 0} sectors</p>
          </CardContent>
        </Card>
      </div>

      {/* Sprint 5 Operations Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-l-4 border-l-slate-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Open Tasks</CardTitle>
            <CheckSquare className="h-4 w-4 text-slate-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
            <p className="text-xs text-slate-500">8 High Priority</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-red-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance Alerts</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">12</div>
            <p className="text-xs text-slate-500">Critical violations</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Approvals</CardTitle>
            <Clock className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-slate-500">Requires sign-off</p>
          </CardContent>
        </Card>
        <Card className="border-l-4 border-l-green-500">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Unread Messages</CardTitle>
            <Activity className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-slate-500">Platform communications</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        {/* Alerts Feed */}
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-red-500" />
              Executive Alerts
            </CardTitle>
            <CardDescription>Actionable intelligence requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {alerts.length === 0 ? (
                <div className="text-center py-8 text-slate-500">
                  <CheckSquare className="w-12 h-12 mx-auto text-emerald-200 mb-3" />
                  <p>All clear. No critical alerts.</p>
                </div>
              ) : (
                alerts.map(alert => (
                  <div key={alert.id} className="flex items-start gap-4 p-3 border rounded-lg bg-slate-50 dark:bg-slate-800/50">
                    {alert.severity === 'critical' ? (
                      <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                    ) : alert.severity === 'warning' ? (
                      <AlertTriangle className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" />
                    ) : (
                      <Clock className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" />
                    )}
                    <div>
                      <p className="font-medium text-sm text-slate-900 dark:text-slate-100">{alert.title}</p>
                      <p className="text-sm text-slate-500">{alert.message}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>

        {/* Sector Performance */}
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Sector Performance</CardTitle>
            <CardDescription>Project distribution by sector</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sectors?.slice(0, 5).map(sector => {
                const count = projects?.filter(p => p.sectorId === sector.id).length || 0;
                const percentage = totalProjects > 0 ? (count / totalProjects) * 100 : 0;
                
                return (
                  <div key={sector.id} className="flex items-center">
                    <div className="w-[120px] text-sm text-slate-600 dark:text-slate-400 truncate" title={sector.name}>
                      {sector.name}
                    </div>
                    <div className="ml-4 flex-1">
                      <Progress value={percentage} className="h-2" />
                    </div>
                    <div className="ml-4 w-8 text-right text-sm font-medium">{count}</div>
                  </div>
                );
              })}
              {(!sectors || sectors.length === 0) && (
                <p className="text-sm text-slate-500 text-center py-4">No sector data available.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        <LineChart 
          title="National Investment Realization" 
          xAxisData={trends.map(t => t.period)} 
          series={[{ name: 'Realized Capital', data: trends.map(t => t.capitalInvested), smooth: true, areaStyle: true }]} 
        />
        <PieChart 
          title="FDI vs Domestic (Mock)"
          data={[
            { name: 'Foreign Direct Investment', value: totalCommitment * 0.75 },
            { name: 'Domestic Investment', value: totalCommitment * 0.25 }
          ]}
        />
      </div>
    </div>
  );
};
