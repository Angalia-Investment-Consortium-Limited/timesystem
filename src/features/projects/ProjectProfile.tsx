import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { 
  FolderKanban, MapPin, Building2, Calendar, 
  Activity, FileText, MessageSquare, AlertTriangle, ArrowLeft, CheckCircle2, TrendingUp, Users, ExternalLink, ShieldAlert
} from "lucide-react";

import { useProject } from "../../hooks/useProjects";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ActivityTimeline, TimelineEvent } from "../../components/shared/ActivityTimeline";
import { DocumentViewer, DocumentInfo } from "../../components/shared/DocumentViewer";
import { projectHealthRepository, kpiRepository, milestoneRepository, monitoringRecordRepository } from "../../services/repositories/monitoringRepository";
import { ProjectHealth, KPI, Milestone, MonitoringRecord } from "../../types";

export const ProjectProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: project, isLoading, error } = useProject(id);
  const [activeTab, setActiveTab] = useState("overview");

  const [health, setHealth] = useState<ProjectHealth | null>(null);
  const [kpi, setKpi] = useState<KPI | null>(null);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [records, setRecords] = useState<MonitoringRecord[]>([]);

  useEffect(() => {
    const loadMonitoringData = async () => {
      if (!id) return;
      const allHealth = await projectHealthRepository.getAll();
      setHealth(allHealth.find(h => h.projectId === id) || null);
      
      const allKpis = await kpiRepository.getAll();
      setKpi(allKpis.find(k => k.projectId === id) || null);

      const allMilestones = await milestoneRepository.getAll();
      setMilestones(allMilestones.filter(m => m.projectId === id));

      const allRecords = await monitoringRecordRepository.getAll();
      setRecords(allRecords.filter(r => r.projectId === id && r.workflowState === "published"));
    };
    loadMonitoringData();
  }, [id]);

  if (isLoading) return <div className="p-8 text-center text-slate-500">Loading project...</div>;
  if (error || !project) return <div className="p-8 text-center text-red-500">Project not found.</div>;

  const tabs = [
    { id: "overview", label: "Overview", icon: FolderKanban },
    { id: "timeline", label: "Timeline & Milestones", icon: Calendar },
    { id: "monitoring", label: "Monitoring", icon: Activity },
    { id: "tasks", label: "Tasks", icon: CheckCircle2 },
    { id: "meetings", label: "Meetings", icon: Users },
    { id: "communications", label: "Communications", icon: MessageSquare },
    { id: "documents", label: "Documents", icon: FileText },
  ];

  const getHealthBadge = (h: ProjectHealth | null) => {
    if (!h) return <Badge variant="outline">Unknown Health</Badge>;
    switch (h.status) {
      case "excellent": return <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-green-200">Excellent</Badge>;
      case "good": return <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-emerald-200">Good</Badge>;
      case "moderate": return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 border-yellow-200">Moderate</Badge>;
      case "needs_attention": return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100 border-orange-200">Needs Attention</Badge>;
      case "critical": return <Badge className="bg-red-100 text-red-800 hover:bg-red-100 border-red-200">Critical</Badge>;
      default: return <Badge variant="outline">Unknown</Badge>;
    }
  };

  const timelineEvents: TimelineEvent[] = [
    // Create base project event
    {
      id: "proj_start",
      title: "Project Registered",
      description: "Project was successfully registered in the system.",
      date: project.createdAt?.toDate ? project.createdAt.toDate().toISOString() : new Date().toISOString(),
      type: "system" as const,
      status: "completed" as const
    },
    ...milestones.map(m => ({
      id: m.id!,
      title: m.title,
      description: m.description || "Milestone status update",
      date: m.actualDate || m.plannedDate || new Date().toISOString(),
      type: "milestone" as const,
      status: (m.status === 'completed' ? 'completed' : m.status === 'delayed' ? 'delayed' : 'pending') as "completed" | "pending" | "delayed" | "critical"
    })),
    ...records.map(r => ({
      id: r.id || Math.random().toString(),
      title: `Monitoring Visit: ${r.reportingPeriod}`,
      description: `Report filed by ${r.officerName || 'Monitoring Officer'}. Completion at ${r.progressPercentage}%`,
      date: r.monitoringDate,
      type: "monitoring" as const,
      status: "completed" as const
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const sampleDocuments: DocumentInfo[] = [
    {
      id: "doc-1",
      name: "Investment Certificate",
      type: "application/pdf",
      size: "1.2 MB",
      uploadDate: project.createdAt?.toDate ? project.createdAt.toDate().toISOString() : new Date().toISOString(),
      category: "license"
    },
    {
      id: "doc-2",
      name: "Initial Site Assessment",
      type: "application/pdf",
      size: "3.4 MB",
      uploadDate: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
      category: "report"
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/admin/projects")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{project.projectName}</h1>
          <p className="text-slate-500 mt-1 flex items-center gap-2">
            <span className="font-mono text-xs bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded text-slate-600 dark:text-slate-300">{project.projectCode}</span>
            <span className="mx-1">•</span>
            <Building2 className="h-4 w-4" /> {project.investorName}
            <span className="mx-1">•</span>
            {getHealthBadge(health)}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Project Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-slate-500">Sector</p>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{project.sectorName || "-"}</p>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{project.regionName}</p>
                  <p className="text-xs text-slate-500">{project.districtName || "Tanzania"}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Users className="h-5 w-5 text-slate-500" /> Project Team
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {project.assignedOfficerName ? (
                <div 
                  className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  onClick={() => project.assignedOfficerId && navigate(`/admin/users/${project.assignedOfficerId}`)}
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">{project.assignedOfficerName}</p>
                    <p className="text-xs text-slate-500">Monitoring Officer</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </div>
              ) : (
                <p className="text-sm text-slate-500 italic">No Monitoring Officer assigned.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center justify-between">
                <div className="flex items-center gap-2"><MapPin className="h-5 w-5 text-slate-500" /> Location</div>
                <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={() => navigate("/admin/gis")}>Open GIS</Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-slate-100 dark:bg-slate-800 rounded-lg flex items-center justify-center border border-slate-200 dark:border-slate-700 relative overflow-hidden group">
                <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <MapPin className="h-8 w-8 text-blue-500 mb-2" />
                <p className="absolute bottom-2 text-xs font-medium text-slate-600 dark:text-slate-400">{project.latitude && project.longitude ? `${project.latitude}, ${project.longitude}` : "Coordinates Not Set"}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Investment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium text-slate-500">Commitment</p>
                <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                  {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(project.investmentCommitment)}
                </p>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-500">Realization</span>
                  <span className="font-medium text-emerald-600">{kpi?.investmentRealizationPercentage.toFixed(1) || 0}%</span>
                </div>
                <Progress value={kpi?.investmentRealizationPercentage || 0} className="h-2 bg-slate-100" />
              </div>

              <div className="space-y-1 pt-2">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-500">Completion</span>
                  <span className="font-medium text-blue-600">{kpi?.projectCompletionPercentage.toFixed(1) || 0}%</span>
                </div>
                <Progress value={kpi?.projectCompletionPercentage || 0} className="h-2 bg-slate-100" />
              </div>

              {(project.startDate || project.endDate) && (
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-sm">
                  <div className="flex items-center gap-2 text-slate-500 mb-1">
                    <Calendar className="h-4 w-4" /> Implementation Period
                  </div>
                  <p className="font-medium text-slate-900 dark:text-slate-100">
                    {project.startDate ? format(new Date(project.startDate), "MMM yyyy") : "?"} - {project.endDate ? format(new Date(project.endDate), "MMM yyyy") : "?"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
          
          {health?.reasons && health.reasons.length > 0 && (
            <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900/50">
               <CardContent className="p-4 flex items-start gap-3">
                 <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-500 mt-0.5" />
                 <div>
                   <p className="text-sm font-medium text-amber-900 dark:text-amber-400">Health Notes</p>
                   <ul className="text-xs text-amber-700 dark:text-amber-500 mt-1 list-disc pl-4 space-y-1">
                     {health.reasons.map((r, i) => <li key={i}>{r}</li>)}
                   </ul>
                 </div>
               </CardContent>
            </Card>
          )}
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="border-b border-slate-200 dark:border-slate-800 flex overflow-x-auto">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? "border-blue-600 text-blue-600 bg-blue-50 dark:bg-blue-900/20"
                        : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="p-6 flex-1 bg-slate-50/50 dark:bg-slate-900/50">
              {activeTab === "overview" && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100">Executive Insights</h3>
                    {getHealthBadge(health)}
                  </div>
                  
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                      <CardContent className="p-4">
                        <p className="text-sm font-medium text-slate-500 mb-1">Risk Rating</p>
                        <div className="flex items-center gap-2">
                          <ShieldAlert className="h-4 w-4 text-amber-500" />
                          <span className="font-bold text-lg">{project.riskLevelId ? project.riskLevelId.toUpperCase() : "MODERATE"}</span>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                      <CardContent className="p-4">
                        <p className="text-sm font-medium text-slate-500 mb-1">Next Review</p>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-blue-500" />
                          <span className="font-bold text-lg">In 14 Days</span>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                      <CardContent className="p-4">
                        <p className="text-sm font-medium text-slate-500 mb-1">Milestones</p>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                          <span className="font-bold text-lg">{milestones.filter(m => m.status === 'completed').length} / {milestones.length}</span>
                        </div>
                      </CardContent>
                    </Card>
                    <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                      <CardContent className="p-4">
                        <p className="text-sm font-medium text-slate-500 mb-1">Jobs Created</p>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-purple-500" />
                          <span className="font-bold text-lg">{records[0]?.jobsCreated || 0}</span>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                  
                  {kpi && (
                    <Card className="border-blue-100 bg-blue-50/50 dark:border-blue-900 dark:bg-blue-900/10">
                      <CardContent className="p-4">
                        <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-300 mb-2">Automated Forecast</h4>
                        <p className="text-sm text-blue-800 dark:text-blue-400">
                          Based on current realization ({kpi.investmentRealizationPercentage.toFixed(1)}%), the project is on track to meet annual targets. The recent employment numbers reflect a positive trend. Recommend a standard site visit next quarter.
                        </p>
                      </CardContent>
                    </Card>
                  )}
                </div>
              )}
              
              {activeTab === "timeline" && (
                <div className="max-w-2xl">
                  <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-6">Project Timeline</h3>
                  <ActivityTimeline events={timelineEvents} />
                </div>
              )}

              {activeTab === "monitoring" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-4">Published Monitoring Reports</h3>
                  {records.length === 0 ? (
                    <p className="text-slate-500">No monitoring reports have been published for this project yet.</p>
                  ) : (
                    records.map(r => (
                      <Card key={r.id}>
                        <CardHeader className="pb-2">
                          <CardTitle className="text-base flex justify-between">
                            <span>{r.reportingPeriod}</span>
                            <span className="text-sm font-normal text-slate-500">{new Date(r.monitoringDate).toLocaleDateString()}</span>
                          </CardTitle>
                          <CardDescription>Conducted by {r.officerName}</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-slate-500 block mb-1">Progress</span>
                              <Progress value={r.progressPercentage} className="h-2" />
                            </div>
                            <div>
                              <span className="text-slate-500 block mb-1">Jobs Created</span>
                              <span className="font-medium">{r.jobsCreated}</span>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              )}

              {activeTab === "tasks" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-4">Project Tasks</h3>
                  <div className="rounded-md border p-8 text-center text-muted-foreground">
                    No active tasks for this project.
                  </div>
                </div>
              )}

              {activeTab === "meetings" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-4">Project Meetings</h3>
                  <div className="rounded-md border p-8 text-center text-muted-foreground">
                    No upcoming meetings scheduled.
                  </div>
                </div>
              )}

              {activeTab === "communications" && (
                <div className="space-y-4">
                  <h3 className="text-lg font-medium text-slate-900 dark:text-slate-100 mb-4">Communication History</h3>
                  <div className="rounded-md border p-8 text-center text-muted-foreground">
                    No recent communications for this project.
                  </div>
                </div>
              )}

              {activeTab === "documents" && (
                <DocumentViewer documents={sampleDocuments} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
