import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { 
  FolderKanban, MapPin, Building2, Calendar, 
  Activity, FileText, MessageSquare, AlertTriangle, ArrowLeft 
} from "lucide-react";

import { useProject } from "../../hooks/useProjects";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export const ProjectProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: project, isLoading, error } = useProject(id);
  const [activeTab, setActiveTab] = useState("overview");

  if (isLoading) return <div className="p-8 text-center text-slate-500">Loading project...</div>;
  if (error || !project) return <div className="p-8 text-center text-red-500">Project not found.</div>;

  const tabs = [
    { id: "overview", label: "Overview", icon: FolderKanban },
    { id: "monitoring", label: "Monitoring", icon: Activity },
    { id: "timeline", label: "Timeline", icon: Calendar },
    { id: "documents", label: "Documents", icon: FileText },
    { id: "activities", label: "Activities", icon: MessageSquare },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/admin/projects")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{project.projectName}</h1>
          <p className="text-slate-500 mt-1 flex items-center gap-2">
            <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded text-slate-600">{project.projectCode}</span>
            <span className="mx-1">•</span>
            <Building2 className="h-4 w-4" /> {project.investorName}
            <span className="mx-1">•</span>
            <Badge variant="outline" className="bg-slate-50">{project.currentStatusName || "Draft"}</Badge>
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
                <p className="text-sm font-medium text-slate-900">{project.sectorName || "-"}</p>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">{project.regionName}</p>
                  <p className="text-xs text-slate-500">{project.districtName || "Tanzania"}</p>
                </div>
              </div>
              {project.assignedOfficerName && (
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-sm font-medium text-slate-500">Assigned Officer</p>
                  <p className="text-sm font-medium text-slate-900">{project.assignedOfficerName}</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Investment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <p className="text-sm font-medium text-slate-500">Commitment</p>
                <p className="text-sm font-bold text-slate-900">
                  {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(project.investmentCommitment)}
                </p>
              </div>
              
              <div className="space-y-1">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-500">Completion</span>
                  <span className="font-medium text-slate-900">{project.completionPercentage}%</span>
                </div>
                <Progress value={project.completionPercentage} className="h-2" />
              </div>

              {(project.startDate || project.endDate) && (
                <div className="pt-4 border-t border-slate-100 text-sm">
                  <div className="flex items-center gap-2 text-slate-500 mb-1">
                    <Calendar className="h-4 w-4" /> Implementation Period
                  </div>
                  <p className="font-medium text-slate-900">
                    {project.startDate ? format(new Date(project.startDate), "MMM yyyy") : "?"} - {project.endDate ? format(new Date(project.endDate), "MMM yyyy") : "?"}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
          
          <Card className="bg-amber-50 border-amber-200">
             <CardContent className="p-4 flex items-start gap-3">
               <AlertTriangle className="h-5 w-5 text-amber-600 mt-0.5" />
               <div>
                 <p className="text-sm font-medium text-amber-900">Risk Assessment</p>
                 <p className="text-xs text-amber-700 mt-1">Pending comprehensive environmental review.</p>
               </div>
             </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="border-b border-slate-200 flex overflow-x-auto">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? "border-primary text-primary bg-primary/5"
                        : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="p-6 flex-1 bg-slate-50/50">
              {activeTab === "overview" && (
                <div className="text-center py-12 text-slate-500">
                  <FolderKanban className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>Overview dashboard for {project.projectName} will appear here.</p>
                </div>
              )}
              {activeTab !== "overview" && (
                <div className="text-center py-12 text-slate-500">
                  <p>{tabs.find(t => t.id === activeTab)?.label} module is under construction.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
