import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Server, Database, Clock, RefreshCw, Layers } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const REPOSITORIES = [
  { name: "ProjectRepository", collection: "projects", cached: true, lastQuery: "getProjectsBySector('AGRICULTURE')", time: "12ms" },
  { name: "InvestorRepository", collection: "investors", cached: false, lastQuery: "getInvestorById('INV-992')", time: "45ms" },
  { name: "MonitoringRepository", collection: "monitoring_records", cached: true, lastQuery: "getRecentRecords(10)", time: "8ms" },
  { name: "NotificationRepository", collection: "notifications", cached: false, lastQuery: "getUnread('user-1')", time: "22ms" },
];

export const RepositoryInspector = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Repository Inspector</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Inspect repository pattern implementations, caching, and query performance.</p>
      </div>

      <div className="grid gap-6">
        {REPOSITORIES.map(repo => (
          <Card key={repo.name} className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader className="flex flex-row items-start justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
              <div>
                <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
                  <Server className="w-5 h-5 mr-2 text-purple-500" />
                  {repo.name}
                </CardTitle>
                <CardDescription className="flex items-center mt-1">
                  <Database className="w-3 h-3 mr-1 text-slate-400" /> Collection: {repo.collection}
                </CardDescription>
              </div>
              <div>
                {repo.cached ? (
                  <Badge className="bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"><Layers className="w-3 h-3 mr-1"/> Cached (Redis/Local)</Badge>
                ) : (
                  <Badge variant="outline" className="text-slate-500">Direct DB Access</Badge>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Last Executed Query</p>
                <code className="text-xs bg-slate-50 dark:bg-slate-950 px-2 py-1 rounded text-slate-600 dark:text-slate-400 mt-1 block">
                  {repo.lastQuery}
                </code>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">Execution Time</p>
                <span className="flex items-center justify-end text-sm text-green-600 dark:text-green-400 font-mono mt-1">
                  <Clock className="w-3 h-3 mr-1" /> {repo.time}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
