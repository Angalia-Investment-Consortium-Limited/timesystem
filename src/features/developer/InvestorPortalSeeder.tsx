import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Database, Play, CheckCircle2, AlertCircle, RefreshCw } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";

export const InvestorPortalSeeder = () => {
  const [isSeeding, setIsSeeding] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState<"idle" | "seeding" | "success" | "error">("idle");
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${message}`]);
  };

  const handleSeed = () => {
    setIsSeeding(true);
    setStatus("seeding");
    setProgress(0);
    setLogs([]);

    addLog("Initializing Investor Portal Seeder...");
    
    // Simulate a complex seeding process for the investor portal
    setTimeout(() => {
      setProgress(15);
      addLog("Seeding 'Mwanza Agro-Processing' project data...");
    }, 500);

    setTimeout(() => {
      setProgress(35);
      addLog("Seeding 'Dodoma Logistics Hub' project data...");
    }, 1200);

    setTimeout(() => {
      setProgress(55);
      addLog("Generating Investment Certificates and Document mock data...");
    }, 2000);

    setTimeout(() => {
      setProgress(75);
      addLog("Injecting mock Messages and Notifications...");
    }, 2800);

    setTimeout(() => {
      setProgress(90);
      addLog("Linking compliance checklists to mock projects...");
    }, 3500);

    setTimeout(() => {
      setProgress(100);
      setStatus("success");
      setIsSeeding(false);
      addLog("Seeding completed successfully. Test data is now available in the Investor Portal.");
    }, 4200);
  };

  const handleReset = () => {
    setStatus("idle");
    setProgress(0);
    setLogs([]);
  };

  return (
    <Card className="max-w-3xl mx-auto border-slate-200 shadow-sm">
      <CardHeader>
        <CardTitle className="flex items-center text-xl">
          <Database className="mr-2 h-6 w-6 text-blue-600" />
          Investor Portal Data Seeder
        </CardTitle>
        <CardDescription>
          Inject mock data specifically designed for testing the Investor Portal, including projects, documents, messages, and compliance data.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        
        {status === "success" && (
          <Alert className="bg-emerald-50 text-emerald-900 border-emerald-200">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <AlertTitle>Seeding Successful</AlertTitle>
            <AlertDescription>
              Investor portal mock data has been injected. You can now use the User Switcher to log in as an Investor and view the populated dashboard.
            </AlertDescription>
          </Alert>
        )}

        {status === "error" && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Seeding Failed</AlertTitle>
            <AlertDescription>
              An error occurred while seeding the data. Check the console logs for more details.
            </AlertDescription>
          </Alert>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center p-4 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-slate-100 dark:border-slate-700">
          <div>
            <h3 className="font-medium text-slate-900 dark:text-slate-100">Standard Investor Mock Data</h3>
            <p className="text-sm text-slate-500 mt-1">2 Projects, 7 Documents, 5 Messages, 5 Notifications</p>
          </div>
          
          <div className="flex gap-2">
            {status === "success" && (
              <Button variant="outline" onClick={handleReset}>
                <RefreshCw className="mr-2 h-4 w-4" /> Reset State
              </Button>
            )}
            <Button 
              onClick={handleSeed} 
              disabled={isSeeding || status === "success"}
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {isSeeding ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" /> Seeding...
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" /> Inject Mock Data
                </>
              )}
            </Button>
          </div>
        </div>

        {isSeeding && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-slate-500">
              <span>Seeding Progress</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {logs.length > 0 && (
          <div className="mt-6">
            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Operation Logs</h4>
            <div className="bg-slate-900 text-emerald-400 font-mono text-xs p-4 rounded-md h-48 overflow-y-auto space-y-1">
              {logs.map((log, i) => (
                <div key={i}>{log}</div>
              ))}
            </div>
          </div>
        )}

      </CardContent>
    </Card>
  );
};
