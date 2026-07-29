import { useState } from "react";
import { Database, AlertTriangle, Play, RefreshCcw, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export const DemoControlCenter = () => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentAction, setCurrentAction] = useState("");

  const handleAction = async (actionName: string) => {
    if (!confirm(`Are you sure you want to run: ${actionName}?`)) return;
    
    setIsProcessing(true);
    setCurrentAction(actionName);
    setProgress(0);
    
    // Simulate loading for now until we connect to mock scenarios
    for (let i = 0; i <= 100; i += 10) {
      await new Promise(r => setTimeout(r, 200));
      setProgress(i);
    }
    
    setIsProcessing(false);
    setCurrentAction("");
    alert(`${actionName} completed successfully.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Demo Control Center</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">Instantly prepare demonstrations by loading predefined scenarios.</p>
      </div>

      {isProcessing && (
        <Card className="border-cyan-800 bg-cyan-100 dark:bg-cyan-950/20">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Running: {currentAction}</span>
                <span>{progress}%</span>
              </div>
              <Progress value={progress} className="h-2 bg-slate-100 dark:bg-slate-800" />
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Play className="h-5 w-5 mr-2 text-green-400" />
              Scenarios
            </CardTitle>
            <CardDescription>Load predefined data contexts for specific demo paths.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700" onClick={() => handleAction("Load Agriculture Scenario")}>
              🌱 Agriculture Focus
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700" onClick={() => handleAction("Load Manufacturing Scenario")}>
              🏭 Manufacturing Growth
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700" onClick={() => handleAction("Load National Dashboard Scenario")}>
              🗺️ National Overview
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700" onClick={() => handleAction("Load Investor Portal Scenario")}>
              💼 Investor Portal View
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700" onClick={() => handleAction("Load High Performing Regions")}>
              📈 High Performing Regions
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700" onClick={() => handleAction("Load Delayed Projects")}>
              ⚠️ Delayed Projects
            </Button>
          </CardContent>
        </Card>

        <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 border-red-900/30">
          <CardHeader>
            <CardTitle className="flex items-center text-red-400">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Database Operations
            </CardTitle>
            <CardDescription>Destructive actions to reset or seed the environment.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="destructive" className="w-full justify-start" onClick={() => handleAction("Reset Database")}>
              <RefreshCcw className="h-4 w-4 mr-2" />
              Reset Database
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700" onClick={() => handleAction("Clear Demo Data")}>
              <Database className="h-4 w-4 mr-2" />
              Clear Demo Data
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700" onClick={() => handleAction("Rebuild Sample Dataset")}>
              <Settings2 className="h-4 w-4 mr-2" />
              Rebuild Sample Dataset
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
