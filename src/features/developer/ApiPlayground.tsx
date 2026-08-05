import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Webhook, Play, Clock, Code, Copy, Check } from "lucide-react";

export const ApiPlayground = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string>("");
  const [executionTime, setExecutionTime] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const handleExecute = () => {
    setLoading(true);
    const start = performance.now();
    setTimeout(() => {
      setResponse(JSON.stringify({
        status: 200,
        data: [
          { id: "proj-1", title: "Solar Grid Alpha", status: "ACTIVE" },
          { id: "proj-2", title: "Wind Farm Beta", status: "PENDING" }
        ],
        meta: { total: 2, timestamp: new Date().toISOString() }
      }, null, 2));
      setExecutionTime(Math.round(performance.now() - start));
      setLoading(false);
    }, 600);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">API Playground</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Test Repository methods, Firebase Cloud Functions, and external integrations.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-12">
        <div className="md:col-span-5 space-y-6">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
                <Webhook className="w-5 h-5 mr-2 text-purple-500" />
                Request Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Target Endpoint / Method</label>
                <select className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded p-2 text-sm text-slate-800 dark:text-slate-200">
                  <option>ProjectRepository.getProjects()</option>
                  <option>InvestorRepository.getInvestors()</option>
                  <option>CloudFunction: calculateRiskScore</option>
                  <option>CloudFunction: syncTEIWData</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Payload (JSON)</label>
                <textarea 
                  className="w-full h-32 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded p-2 font-mono text-sm text-slate-800 dark:text-slate-200"
                  defaultValue={'{\n  "limit": 10,\n  "status": "ACTIVE"\n}'}
                />
              </div>
              <Button 
                onClick={handleExecute} 
                disabled={loading}
                className="w-full bg-cyan-600 hover:bg-cyan-700 text-white"
              >
                {loading ? "Executing..." : <><Play className="w-4 h-4 mr-2" /> Execute Request</>}
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-7">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-full flex flex-col">
            <CardHeader className="flex flex-row items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
              <div>
                <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
                  <Code className="w-5 h-5 mr-2 text-cyan-500" />
                  Response Output
                </CardTitle>
                {executionTime !== null && (
                  <CardDescription className="flex items-center mt-1">
                    <Clock className="w-3 h-3 mr-1 text-green-500" /> 
                    Execution time: <span className="text-green-500 font-mono ml-1">{executionTime}ms</span>
                  </CardDescription>
                )}
              </div>
              {response && (
                <Button variant="ghost" size="sm" onClick={handleCopy} className="text-slate-500">
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                </Button>
              )}
            </CardHeader>
            <CardContent className="flex-1 p-0 relative">
              {response ? (
                <pre className="p-4 overflow-auto h-full absolute inset-0 text-sm font-mono text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-950/50">
                  {response}
                </pre>
              ) : (
                <div className="flex items-center justify-center h-64 text-slate-400">
                  <p>Execute a request to see the response.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
