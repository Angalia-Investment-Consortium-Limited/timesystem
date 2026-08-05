import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ShieldAlert, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { riskRegisterRepository } from "../../../services/repositories/monitoringRepository";
import { projectRepo } from "../../../services/repositories/projectRepository";

export const RiskGenerator = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const generateRandomRisks = async () => {
    setLoading(true);
    setStatus("Fetching projects...");
    const projects = await projectRepo.getAll();
    if (projects.length === 0) {
      setStatus("No projects found to generate risks for.");
      setLoading(false);
      return;
    }

    setStatus("Generating random risks...");
    for (const project of projects) {
      if (!project.id) continue;
      
      const riskCategories = ["financial", "operational", "compliance", "strategic", "environmental"] as const;
      const levels = ["low", "medium", "high"] as const;
      
      const randomRisk = {
        projectId: project.id,
        title: `Random Generated Risk ${Math.floor(Math.random() * 1000)}`,
        category: riskCategories[Math.floor(Math.random() * riskCategories.length)],
        probability: levels[Math.floor(Math.random() * levels.length)],
        impact: levels[Math.floor(Math.random() * levels.length)],
        severity: levels[Math.floor(Math.random() * levels.length)],
        status: "open" as const
      };
      
      await riskRegisterRepository.create(randomRisk);
    }
    setStatus(`Generated 1 random risk for each of ${projects.length} projects.`);
    setLoading(false);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-indigo-500" />
          Risk Generator
        </CardTitle>
        <CardDescription>Generate random risks for projects.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={generateRandomRisks} disabled={loading}>
          <Plus className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
          Generate Random Risks
        </Button>
        {status && (
          <div className="text-sm text-slate-500">{status}</div>
        )}
      </CardContent>
    </Card>
  );
};
