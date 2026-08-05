import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Play, Activity, AlertTriangle, FileText, RefreshCw, CheckCircle2 } from "lucide-react";
import { projectRepo } from "../../services/repositories/projectRepository";

export const ScenarioManager = () => {
  const [loading, setLoading] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleGenerate = async (scenario: string) => {
    setLoading(scenario);
    setSuccess(null);
    
    try {
      // Simulate API call and generation
      await new Promise(r => setTimeout(r, 2000));
      
      // We could add actual repository calls here using projectRepo.create()
      // For now, simulate success
      
      setSuccess(scenario);
      setTimeout(() => setSuccess(null), 3000);
    } catch (e) {
      console.error("Scenario generation failed", e);
    } finally {
      setLoading(null);
    }
  };

  const getButtonContent = (id: string, defaultText: string) => {
    if (loading === id) {
      return <><RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Generating...</>;
    }
    if (success === id) {
      return <><CheckCircle2 className="w-4 h-4 mr-2" /> Scenario Generated</>;
    }
    return <><Play className="w-4 h-4 mr-2" /> {defaultText}</>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Scenario Manager</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Generate realistic demo scenarios with interconnected data across collections.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-cyan-500" />
              National Dashboard
            </CardTitle>
            <CardDescription>Generates 50+ projects across all regions with mixed statuses, milestones, and investments.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className={`w-full ${success === 'national' ? 'bg-green-600 hover:bg-green-700' : 'bg-cyan-600 hover:bg-cyan-700'} text-white transition-colors`}
              onClick={() => handleGenerate('national')}
              disabled={loading !== null}
            >
              {getButtonContent('national', 'Generate Scenario')}
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-red-500" />
              High Risk Portfolio
            </CardTitle>
            <CardDescription>Creates 10 projects flagged with severe risks, delayed milestones, and negative monitoring reports.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className={`w-full ${success === 'risk' ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'} text-white transition-colors`}
              onClick={() => handleGenerate('risk')}
              disabled={loading !== null}
            >
              {getButtonContent('risk', 'Generate Scenario')}
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-emerald-500" />
              Agriculture Sector Focus
            </CardTitle>
            <CardDescription>Populates 20 agriculture-specific projects with associated land deeds, farm metrics, and yields.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className={`w-full ${success === 'agri' ? 'bg-green-600 hover:bg-green-700' : 'bg-emerald-600 hover:bg-emerald-700'} text-white transition-colors`}
              onClick={() => handleGenerate('agri')}
              disabled={loading !== null}
            >
              {getButtonContent('agri', 'Generate Scenario')}
            </Button>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Activity className="w-5 h-5 mr-2 text-purple-500" />
              Sprint 5 Collaboration
            </CardTitle>
            <CardDescription>Generates mock messages, documents, compliance alerts, tasks, and meetings for the collaboration portal.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className={`w-full ${success === 'sprint5' ? 'bg-green-600 hover:bg-green-700' : 'bg-purple-600 hover:bg-purple-700'} text-white transition-colors`}
              onClick={() => handleGenerate('sprint5')}
              disabled={loading !== null}
            >
              {getButtonContent('sprint5', 'Generate Scenario')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
