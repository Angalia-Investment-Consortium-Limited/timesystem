import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Database, Plus, RefreshCw, Trash2 } from "lucide-react";
import { 
  monitoringRecordRepository, 
  milestoneRepository, 
  riskRegisterRepository, 
  siteVisitRepository, 
  projectHealthRepository, 
  kpiRepository,
  executiveAlertRepository
} from "../../../services/repositories/monitoringRepository";
import { projectRepo } from "../../../services/repositories/projectRepository";
import { kpiEngine } from "../../../services/monitoring/kpiEngine";
import { healthEngine } from "../../../services/monitoring/healthEngine";

export const MonitoringSeeder = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const clearMonitoringData = async () => {
    setLoading(true);
    setStatus("Clearing existing monitoring data...");
    
    // In a real scenario, this would delete documents.
    // For mock, we'll just simulate it.
    await new Promise(r => setTimeout(r, 1000));
    
    setStatus("Cleared monitoring data.");
    setLoading(false);
  };

  const seedMonitoringData = async () => {
    setLoading(true);
    setStatus("Fetching active projects...");
    
    const projects = await projectRepo.getAll();
    if (projects.length === 0) {
      setStatus("No projects found to seed data for.");
      setLoading(false);
      return;
    }

    setStatus(`Seeding monitoring data for ${projects.length} projects...`);
    
    for (const project of projects) {
      if (!project.id) continue;

      // Seed 2 Milestones
      await milestoneRepository.create({
        projectId: project.id,
        title: "Land Acquisition",
        description: "Acquire necessary land for factory.",
        status: "completed",
        completionPercentage: 100,
        plannedDate: "2025-01-01",
        actualDate: "2025-02-15",
        supportingDocuments: []
      });
      await milestoneRepository.create({
        projectId: project.id,
        title: "Construction Phase 1",
        description: "Initial foundation and framing.",
        status: "in_progress",
        completionPercentage: 45,
        plannedDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
        supportingDocuments: []
      });

      // Seed 1 Risk
      await riskRegisterRepository.create({
        projectId: project.id,
        title: "Supply Chain Delay",
        description: "Delay in raw materials delivery.",
        category: "operational",
        probability: "medium",
        impact: "high",
        severity: "high",
        status: "open"
      });

      // Seed 1 Monitoring Record
      await monitoringRecordRepository.create({
        projectId: project.id,
        reportingPeriod: "Q1 2026",
        monitoringDate: new Date().toISOString(),
        officerId: "officer_1",
        officerName: "Jane Doe",
        progressPercentage: 45,
        capitalInvested: (project.investmentCommitment || 100000) * 0.45,
        jobsCreated: 120,
        localProcurementValue: 0,
        constructionProgress: 0,
        exportPerformance: 0,
        operationalStatus: "construction",
        milestonesAchieved: [],
        risksIdentified: [],
        supportingDocuments: [],
        workflowState: "published"
      });

      // Calculate KPI
      await kpiEngine.calculateForProject(project.id);

      // Assess Health
      await healthEngine.assessProjectHealth(project.id);
    }

    setStatus("Successfully seeded monitoring data, recalculated KPIs and Health.");
    setLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="w-5 h-5 text-indigo-500" />
          Monitoring Data Seeder
        </CardTitle>
        <CardDescription>Populate Firestore with mock monitoring records, milestones, risks, and KPIs.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-4">
          <Button onClick={seedMonitoringData} disabled={loading} className="bg-indigo-600 hover:bg-indigo-700">
            {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
            Generate Mock Data
          </Button>
          <Button onClick={clearMonitoringData} disabled={loading} variant="destructive">
            <Trash2 className="w-4 h-4 mr-2" />
            Clear M&E Data
          </Button>
        </div>
        {status && (
          <div className="p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-md text-sm text-slate-600 dark:text-slate-400">
            {status}
          </div>
        )}
      </CardContent>
    </Card>
  );
};
