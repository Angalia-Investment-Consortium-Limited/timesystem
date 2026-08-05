import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Activity, Calendar, AlertTriangle, CheckSquare, Plus, FileText, ChevronRight, Clock, Users, ShieldAlert } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { projectRepo } from "../../services/repositories/projectRepository";
import { monitoringRecordRepository, milestoneRepository, riskRegisterRepository, projectHealthRepository } from "../../services/repositories/monitoringRepository";
import { Project, MonitoringRecord, Milestone, RiskRegister, ProjectHealth } from "../../types";
import { Badge } from "@/components/ui/badge";

export const MonitoringWorkspace = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState<Project[]>([]);
  const [healthScores, setHealthScores] = useState<Record<string, ProjectHealth>>({});
  
  // Stats
  const [activeRecordsCount, setActiveRecordsCount] = useState(0);
  const [upcomingMilestones, setUpcomingMilestones] = useState(0);
  const [criticalRisks, setCriticalRisks] = useState(0);
  
  const [recentReports, setRecentReports] = useState<MonitoringRecord[]>([]);
  const [highRiskProjects, setHighRiskProjects] = useState<string[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const allProjects = await projectRepo.getAll();
      setProjects(allProjects);

      const healths = await projectHealthRepository.getAll();
      const healthMap: Record<string, ProjectHealth> = {};
      healths.forEach(h => healthMap[h.projectId] = h);
      setHealthScores(healthMap);

      const records = await monitoringRecordRepository.getAll();
      setActiveRecordsCount(records.filter(r => r.workflowState !== 'published').length);
      setRecentReports(records.sort((a, b) => new Date(b.monitoringDate).getTime() - new Date(a.monitoringDate).getTime()).slice(0, 5));

      const milestones = await milestoneRepository.getAll();
      setUpcomingMilestones(milestones.filter(m => m.status === 'pending' || m.status === 'in_progress').length);

      const risks = await riskRegisterRepository.getAll();
      setCriticalRisks(risks.filter(r => r.severity === 'critical' && r.status !== 'closed').length);
      setHighRiskProjects(risks.filter(r => r.severity === 'critical').map(r => r.projectId));
    };
    loadData();
  }, []);

  const getHealthBadge = (health?: ProjectHealth) => {
    if (!health) return <span className="px-2 py-1 bg-slate-100 text-slate-800 rounded-full text-xs font-medium">Unknown</span>;
    switch (health.status) {
      case "excellent": return <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">Excellent</span>;
      case "good": return <span className="px-2 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-medium">Good</span>;
      case "moderate": return <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs font-medium">Moderate</span>;
      case "needs_attention": return <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">Needs Attention</span>;
      case "critical": return <span className="px-2 py-1 bg-red-100 text-red-800 rounded-full text-xs font-medium">Critical</span>;
      default: return <span className="px-2 py-1 bg-slate-100 text-slate-800 rounded-full text-xs font-medium">Unknown</span>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Monitoring Workspace</h1>
          <p className="text-slate-500 mt-2">Manage monitoring records, milestones, and risks.</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors">
              <Plus className="w-4 h-4 mr-2" />
              New Monitoring Record
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md bg-white dark:bg-slate-900">
            <DialogHeader>
              <DialogTitle>Select Project</DialogTitle>
              <DialogDescription>
                Choose a project to add a new monitoring record.
              </DialogDescription>
            </DialogHeader>
            <div className="max-h-[300px] overflow-y-auto space-y-2 mt-4 pr-2">
              {projects.map((project) => (
                <div 
                  key={project.id}
                  onClick={() => navigate(`/admin/projects/${project.id}?tab=monitoring`)}
                  className="p-3 border rounded-md hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer flex justify-between items-center transition-colors"
                >
                  <div className="flex flex-col">
                    <span className="font-medium text-sm text-slate-900 dark:text-slate-100">{project.projectName}</span>
                    <span className="text-xs text-slate-500">{project.projectCode}</span>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-400" />
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Metrics Row */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Assigned Projects</CardTitle>
            <Activity className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-xs text-slate-500 mt-1">Active investments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Records</CardTitle>
            <FileText className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeRecordsCount}</div>
            <p className="text-xs text-slate-500 mt-1">Drafts and under review</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Upcoming Milestones</CardTitle>
            <CheckSquare className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{upcomingMilestones}</div>
            <p className="text-xs text-slate-500 mt-1">Pending completion</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Risks</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{criticalRisks}</div>
            <p className="text-xs text-slate-500 mt-1">Requires immediate action</p>
          </CardContent>
        </Card>
      </div>

      {/* Projects List */}
      <Card>
        <CardHeader>
          <CardTitle>Monitored Projects</CardTitle>
          <CardDescription>Overview of project health and latest activities.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projects.map(project => (
              <div 
                key={project.id} 
                onClick={() => navigate(`/admin/projects/${project.id}`)}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-slate-900 dark:text-slate-100">{project.projectName}</span>
                  <span className="text-sm text-slate-500">{project.sectorName} • {project.regionName}</span>
                </div>
                <div className="flex items-center gap-4">
                  {getHealthBadge(healthScores[project.id!])}
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </div>
              </div>
            ))}
            {projects.length === 0 && (
              <div className="text-center text-slate-500 py-8">No projects assigned.</div>
            )}
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Clock className="w-5 h-5 text-indigo-500" /> Recent Monitoring Reports</CardTitle>
            <CardDescription>Latest published and pending reports</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentReports.map(report => (
                <div 
                  key={report.id} 
                  onClick={() => navigate(`/admin/projects/${report.projectId}`)}
                  className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <div>
                    <p className="font-medium text-sm">{projects.find(p => p.id === report.projectId)?.projectName || 'Unknown Project'}</p>
                    <p className="text-xs text-slate-500">By {report.officerName} on {new Date(report.monitoringDate).toLocaleDateString()}</p>
                  </div>
                  <Badge variant={report.workflowState === 'published' ? 'default' : 'outline'}>{report.workflowState}</Badge>
                </div>
              ))}
              {recentReports.length === 0 && <p className="text-sm text-slate-500 text-center py-4">No recent reports found.</p>}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><ShieldAlert className="w-5 h-5 text-red-500" /> High-Risk Projects</CardTitle>
            <CardDescription>Projects requiring immediate attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.filter(p => highRiskProjects.includes(p.id!)).slice(0, 5).map(project => (
                <div 
                  key={project.id} 
                  onClick={() => navigate(`/admin/projects/${project.id}`)}
                  className="flex items-center justify-between p-3 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/10 rounded-r-lg cursor-pointer hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                >
                  <div>
                    <p className="font-medium text-sm text-red-900 dark:text-red-100">{project.projectName}</p>
                    <p className="text-xs text-red-700 dark:text-red-300">Multiple critical risks identified</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-red-400" />
                </div>
              ))}
              {projects.filter(p => highRiskProjects.includes(p.id!)).length === 0 && (
                <p className="text-sm text-slate-500 text-center py-4">No high-risk projects currently.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
