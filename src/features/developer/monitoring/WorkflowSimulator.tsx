import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GitBranch, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { auditLogRepo, activityFeedRepo } from "../../../services/repositories/enterprise";

export const WorkflowSimulator = () => {
  const [log, setLog] = useState<string[]>([]);

  const runSimulation = () => {
    setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Started Monitoring Workflow Simulation`]);
    setTimeout(() => {
      setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Officer submits draft Monitoring Record`]);
    }, 500);
    setTimeout(() => {
      setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] State changed: draft -> submitted`]);
    }, 1000);
    setTimeout(() => {
      setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Supervisor reviews record`]);
    }, 1500);
    setTimeout(() => {
      setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] State changed: submitted -> approved`]);
    }, 2000);
    setTimeout(async () => {
      setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Engine recalculates KPI & Health`]);
      
      await auditLogRepo.create({
        action: "UPDATE",
        resource: "MonitoringRecord",
        resourceId: "mock-record-123",
        user: "simulator",
        details: { oldState: "approved", newState: "published" },
        ipAddress: "127.0.0.1"
      });

      await activityFeedRepo.create({
        userId: "simulator",
        userEmail: "simulator@workflow.com",
        action: "status_change",
        actionType: "UPDATE",
        description: "A monitoring record was published and KPIs were recalculated.",
        entityType: "MonitoringRecord",
        entityId: "mock-record-123",
        timestamp: Date.now(),
        status: "success",
        details: "Mock Record Published"
      });

      setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] State changed: approved -> published`]);
      setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] AuditLog & ActivityFeed entries generated.`]);
    }, 2500);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-indigo-500" />
          Workflow Simulator
        </CardTitle>
        <CardDescription>Simulate the transition of monitoring records across workflow states.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={runSimulation}>
          <Play className="w-4 h-4 mr-2" />
          Run Simulation
        </Button>
        <div className="bg-slate-950 text-green-400 font-mono text-sm p-4 rounded-md h-64 overflow-y-auto">
          {log.length === 0 ? "Ready." : log.map((l, i) => <div key={i}>{l}</div>)}
        </div>
      </CardContent>
    </Card>
  );
};
