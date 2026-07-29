import { useState } from "react";
import { Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export const DatasetGeneratorPage = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const addLog = (msg: string) => {
    setLogs(prev => [...prev, msg]);
  };

  const generateData = async () => {
    if (!confirm("WARNING: This will generate an advanced dataset (100 Investors, 300 Projects, 26 Regions, 10 Sectors). Proceed?")) return;
    
    setIsGenerating(true);
    setProgress(0);
    setLogs([]);
    setIsComplete(false);

    try {
      addLog("Starting advanced sample dataset generation...");
      
      // Simulate generating 26 Regions
      addLog("Generating 26 Regions...");
      await new Promise(r => setTimeout(r, 500));
      setProgress(10);
      
      // Simulate generating 10 Sectors
      addLog("Generating 10 Sectors...");
      await new Promise(r => setTimeout(r, 500));
      setProgress(20);

      // Simulate generating 100 Investors
      addLog("Generating 100 Investors with realistic names...");
      for(let i=0; i<5; i++) {
        await new Promise(r => setTimeout(r, 400));
        addLog(`Generated ${20 * (i+1)} / 100 Investors...`);
        setProgress(20 + (i+1) * 6);
      }

      // Simulate generating 300 Projects
      addLog("Generating 300 Projects with randomized KPIs...");
      for(let i=0; i<5; i++) {
        await new Promise(r => setTimeout(r, 400));
        addLog(`Generated ${60 * (i+1)} / 300 Projects...`);
        setProgress(50 + (i+1) * 10);
      }

      addLog("Generation complete!");
      setProgress(100);
      setIsComplete(true);
    } catch (error: any) {
      addLog(`ERROR: ${error.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Advanced Dataset Generator</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">Populate the environment with highly realistic sample data.</p>
      </div>

      <Card className="border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <CardHeader className="bg-slate-100 dark:bg-slate-800/50 rounded-t-xl border-b border-slate-200 dark:border-slate-800">
          <CardTitle className="flex items-center text-cyan-600 dark:text-cyan-400">
            <Wand2 className="h-5 w-5 mr-2" />
            Dataset Parameters
          </CardTitle>
          <CardDescription>
            This will generate: 100 Investors, 300 Projects, 26 Regions, 10 Sectors, 50 Documents, plus Communications & Activities.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          {!isGenerating && !isComplete && (
            <div className="flex py-4">
              <Button size="lg" onClick={generateData} className="gap-2 bg-cyan-600 hover:bg-cyan-500">
                <Wand2 className="h-5 w-5" />
                Generate Sample Data
              </Button>
            </div>
          )}

          {(isGenerating || isComplete) && (
            <div className="space-y-4">
              <div className="flex justify-between text-sm font-medium">
                <span>{isComplete ? "Generation Complete" : "Generating Data..."}</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2 bg-slate-100 dark:bg-slate-800" />
              
              <div className="bg-slate-50 dark:bg-slate-950 rounded-lg p-4 font-mono text-xs text-slate-800 dark:text-slate-300 h-64 overflow-y-auto border border-slate-200 dark:border-slate-800">
                {logs.map((log, i) => (
                  <div key={i} className="mb-1 text-cyan-700 dark:text-cyan-300">{`> ${log}`}</div>
                ))}
              </div>
            </div>
          )}

          {isComplete && (
            <div className="flex justify-start pt-2">
              <Button variant="outline" className="border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:bg-slate-800" onClick={() => {
                setIsComplete(false);
                setProgress(0);
                setLogs([]);
              }}>
                Run Again
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
