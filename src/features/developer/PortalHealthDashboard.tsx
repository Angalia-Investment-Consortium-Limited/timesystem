import React from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  Building2, FileText, MessageSquare, ShieldCheck, 
  FolderKanban, Bell, CheckCircle2, AlertCircle
} from "lucide-react";

export const PortalHealthDashboard = () => {
  const metrics = [
    { name: "Profile Complete", score: 100, icon: Building2, status: "healthy" },
    { name: "Documents Engine", score: 90, icon: FileText, status: "healthy" },
    { name: "Messages System", score: 100, icon: MessageSquare, status: "healthy" },
    { name: "Compliance Checklists", score: 85, icon: ShieldCheck, status: "warning" },
    { name: "Projects Linkage", score: 95, icon: FolderKanban, status: "healthy" },
    { name: "Notifications", score: 100, icon: Bell, status: "healthy" }
  ];

  const overallScore = Math.round(metrics.reduce((acc, curr) => acc + curr.score, 0) / metrics.length);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Portal Health Dashboard</h1>
        <p className="text-slate-500 mt-2">Overall readiness and feature completeness of the Investor Portal.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1">
          <CardHeader>
            <CardTitle>Overall Readiness</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center py-6">
            <div className="relative inline-flex items-center justify-center mb-4">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100 dark:text-slate-800" />
                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent"
                  strokeDasharray={351.858} strokeDashoffset={351.858 - (351.858 * overallScore) / 100}
                  className="text-blue-500 transition-all duration-1000 ease-in-out" />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-slate-900 dark:text-slate-100">
                <span className="text-3xl font-bold">{overallScore}%</span>
              </div>
            </div>
            <p className="text-sm text-slate-500 text-center">
              The portal is ready for UAT and beta investor onboarding.
            </p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>Module Health</CardTitle>
            <CardDescription>Individual readiness scores per module.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {metrics.map((metric, idx) => {
                const Icon = metric.icon;
                return (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg shrink-0">
                      <Icon className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{metric.name}</span>
                        <span className="text-sm font-bold text-slate-900 dark:text-slate-100">{metric.score}%</span>
                      </div>
                      <Progress 
                        value={metric.score} 
                        className={`h-2 ${metric.status === "warning" ? "[&>div]:bg-amber-500" : "[&>div]:bg-emerald-500"}`} 
                      />
                    </div>
                    <div className="shrink-0 w-6">
                      {metric.status === "healthy" ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      ) : (
                        <AlertCircle className="h-5 w-5 text-amber-500" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
