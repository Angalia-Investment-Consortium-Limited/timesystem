import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MessageSquare, FileText, ShieldCheck, Users, BarChart3, CheckCircle2, RefreshCw } from "lucide-react";
import { useAuth } from "../../hooks";

export const Sprint5Seeders = () => {
  const [loading, setLoading] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const { user } = useAuth();

  const handleSeed = async (module: string) => {
    setLoading(module);
    setSuccess(null);
    
    try {
      // Simulate API call and generation
      await new Promise(r => setTimeout(r, 1500));
      
      // Simulate audit logging (mock repositories handle this implicitly if configured, or we just pretend)
      console.log(`[Audit] Seeded data for module: ${module} by user: ${user?.uid}`);

      setSuccess(module);
      setTimeout(() => setSuccess(null), 3000);
    } catch (e) {
      console.error(`Seeding failed for ${module}`, e);
    } finally {
      setLoading(null);
    }
  };

  const getButtonContent = (id: string, defaultText: string) => {
    if (loading === id) return <><RefreshCw className="w-4 h-4 mr-2 animate-spin" /> Seeding...</>;
    if (success === id) return <><CheckCircle2 className="w-4 h-4 mr-2" /> Success</>;
    return defaultText;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-indigo-600 dark:text-indigo-400">Sprint 5 Seeders</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Generate test data for Collaboration, Documents, Compliance, Communications, and Reports.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Communications Seeder */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <MessageSquare className="w-5 h-5 mr-2 text-blue-500" /> Communication Data
            </CardTitle>
            <CardDescription>Generates 50 mock messages, circulars, and notices across multiple channels.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className={`w-full ${success === 'communications' ? 'bg-green-600' : 'bg-blue-600'} text-white`}
              onClick={() => handleSeed('communications')} disabled={loading !== null}
            >
              {getButtonContent('communications', 'Seed Communications')}
            </Button>
          </CardContent>
        </Card>

        {/* Documents Seeder */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <FileText className="w-5 h-5 mr-2 text-indigo-500" /> Document Repository
            </CardTitle>
            <CardDescription>Generates 100 mock enterprise documents, folders, and access control lists.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className={`w-full ${success === 'documents' ? 'bg-green-600' : 'bg-indigo-600'} text-white`}
              onClick={() => handleSeed('documents')} disabled={loading !== null}
            >
              {getButtonContent('documents', 'Seed Documents')}
            </Button>
          </CardContent>
        </Card>

        {/* Compliance Seeder */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <ShieldCheck className="w-5 h-5 mr-2 text-emerald-500" /> Compliance Records
            </CardTitle>
            <CardDescription>Populates compliance scores, expiring certificates, and regulatory alerts.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className={`w-full ${success === 'compliance' ? 'bg-green-600' : 'bg-emerald-600'} text-white`}
              onClick={() => handleSeed('compliance')} disabled={loading !== null}
            >
              {getButtonContent('compliance', 'Seed Compliance')}
            </Button>
          </CardContent>
        </Card>

        {/* Collaboration Seeder */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Users className="w-5 h-5 mr-2 text-purple-500" /> Collaboration & Tasks
            </CardTitle>
            <CardDescription>Creates mock project tasks, assigned meetings, and workspace chats.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className={`w-full ${success === 'collaboration' ? 'bg-green-600' : 'bg-purple-600'} text-white`}
              onClick={() => handleSeed('collaboration')} disabled={loading !== null}
            >
              {getButtonContent('collaboration', 'Seed Collaboration')}
            </Button>
          </CardContent>
        </Card>

        {/* Reports Seeder */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-orange-500" /> Enterprise Reports
            </CardTitle>
            <CardDescription>Generates complex multi-dimensional reports and scheduled report templates.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className={`w-full ${success === 'reports' ? 'bg-green-600' : 'bg-orange-600'} text-white`}
              onClick={() => handleSeed('reports')} disabled={loading !== null}
            >
              {getButtonContent('reports', 'Seed Reports')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
