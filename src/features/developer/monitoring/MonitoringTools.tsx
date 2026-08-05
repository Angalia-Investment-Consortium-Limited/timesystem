import React, { useState } from "react";
import { MonitoringSeeder } from "./MonitoringSeeder";
import { KPIInspector } from "./KPIInspector";
import { WorkflowSimulator } from "./WorkflowSimulator";
import { HealthSimulator } from "./HealthSimulator";
import { RiskGenerator } from "./RiskGenerator";
import { Database, Activity, GitBranch, AlertTriangle, ShieldAlert } from "lucide-react";

export const MonitoringTools = () => {
  const [activeTab, setActiveTab] = useState("seeder");

  const tabs = [
    { id: "seeder", label: "M&E Seeder", icon: Database },
    { id: "kpi", label: "KPI Inspector", icon: Activity },
    { id: "workflow", label: "Workflow Simulator", icon: GitBranch },
    { id: "health", label: "Health Simulator", icon: AlertTriangle },
    { id: "risk", label: "Risk Generator", icon: ShieldAlert },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Monitoring Tools</h1>
        <p className="text-slate-500 mt-2">Tools for testing the M&E Business Engine (Sprint 3).</p>
      </div>

      <div className="flex border-b border-slate-200 dark:border-slate-800">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-indigo-500 text-indigo-600 dark:text-indigo-400"
                  : "border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
              }`}
            >
              <Icon className="w-4 h-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="pt-4">
        {activeTab === "seeder" && <MonitoringSeeder />}
        {activeTab === "kpi" && <KPIInspector />}
        {activeTab === "workflow" && <WorkflowSimulator />}
        {activeTab === "health" && <HealthSimulator />}
        {activeTab === "risk" && <RiskGenerator />}
      </div>
    </div>
  );
};
