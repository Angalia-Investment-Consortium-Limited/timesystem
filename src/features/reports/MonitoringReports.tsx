import React, { useState } from "react";
import { FileText, Download, FileSpreadsheet, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";

export const MonitoringReports = () => {
  const [generating, setGenerating] = useState<string | null>(null);
  
  const handleGenerate = (reportType: string) => {
    setGenerating(reportType);
    setTimeout(() => setGenerating(null), 1500); // Mock generation delay
  };

  const reports = [
    { id: "project_monitoring", title: "Project Monitoring Report", description: "Detailed monitoring records and milestones for a specific project.", icon: <FileText className="w-5 h-5 text-blue-500" /> },
    { id: "regional_monitoring", title: "Regional Monitoring Report", description: "Aggregated performance and risks across a specific region.", icon: <FileText className="w-5 h-5 text-emerald-500" /> },
    { id: "sector_monitoring", title: "Sector Monitoring Report", description: "Performance metrics and investment realization by sector.", icon: <FileText className="w-5 h-5 text-purple-500" /> },
    { id: "executive_summary", title: "Executive Summary", description: "High-level overview of portfolio health, realization, and critical alerts.", icon: <FileText className="w-5 h-5 text-orange-500" /> },
    { id: "investment_realization", title: "Investment Realization Report", description: "Financial tracking of committed vs realized capital.", icon: <FileSpreadsheet className="w-5 h-5 text-green-600" /> },
    { id: "kpi_summary", title: "KPI Summary", description: "Raw KPI data export for external analysis.", icon: <FileSpreadsheet className="w-5 h-5 text-slate-600" /> },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Monitoring Reports</h1>
        <p className="text-slate-500 mt-2">Generate standard and custom monitoring reports.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {reports.map(report => (
          <Card key={report.id} className="flex flex-col">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {report.icon}
                <span className="text-lg">{report.title}</span>
              </CardTitle>
              <CardDescription>{report.description}</CardDescription>
            </CardHeader>
            <CardContent className="mt-auto flex justify-end gap-2">
              <Button 
                variant="outline" 
                size="sm"
                disabled={generating !== null}
                onClick={() => handleGenerate(report.id)}
              >
                {generating === report.id ? <span className="animate-pulse">Generating...</span> : <><FileText className="w-4 h-4 mr-2" /> PDF</>}
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                disabled={generating !== null}
                onClick={() => handleGenerate(report.id)}
              >
                {generating === report.id ? <span className="animate-pulse">Generating...</span> : <><FileSpreadsheet className="w-4 h-4 mr-2" /> Excel</>}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
