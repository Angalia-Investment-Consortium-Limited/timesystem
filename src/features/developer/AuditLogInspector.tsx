import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Filter, Download, Play, ShieldAlert, Activity, User, Database } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const MOCK_LOGS = [
  { id: "LOG-001", time: "10:42:15 AM", actor: "admin@aicl.co.tz", action: "UPDATE_PROJECT_STATUS", entity: "Project-A12", status: "Success", type: "system" },
  { id: "LOG-002", time: "10:35:22 AM", actor: "john.doe@investor.com", action: "LOGIN", entity: "Auth", status: "Success", type: "auth" },
  { id: "LOG-003", time: "10:15:05 AM", actor: "system", action: "CRON_SYNC", entity: "TEIW_API", status: "Failed", type: "integration" },
  { id: "LOG-004", time: "09:45:11 AM", actor: "monitoring.officer1@aicl.co.tz", action: "CREATE_MILESTONE", entity: "Project-B89", status: "Success", type: "data" },
  { id: "LOG-005", time: "09:30:00 AM", actor: "admin@aicl.co.tz", action: "UPDATE_ROLE", entity: "User-124", status: "Success", type: "security" },
];

export const AuditLogInspector = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Audit Log Inspector</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Inspect, filter, and export system audit events.</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" className="border-slate-300 dark:border-slate-700">
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </Button>
          <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">
            <Play className="w-4 h-4 mr-2" />
            Replay Selected
          </Button>
        </div>
      </div>

      <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input className="pl-9 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800" placeholder="Search by actor, action, or entity ID..." />
          </div>
          <Button variant="outline" className="border-slate-300 dark:border-slate-700">
            <Filter className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
              <tr>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Time</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Type</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Actor</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Action</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Entity</th>
                <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Status</th>
                <th className="px-4 py-3 text-right font-medium text-slate-700 dark:text-slate-300">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {MOCK_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-4 py-3 whitespace-nowrap text-slate-500">{log.time}</td>
                  <td className="px-4 py-3">
                    {log.type === 'system' && <Activity className="w-4 h-4 text-purple-500" />}
                    {log.type === 'auth' && <User className="w-4 h-4 text-blue-500" />}
                    {log.type === 'integration' && <Database className="w-4 h-4 text-orange-500" />}
                    {log.type === 'data' && <Database className="w-4 h-4 text-green-500" />}
                    {log.type === 'security' && <ShieldAlert className="w-4 h-4 text-red-500" />}
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{log.actor}</td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="bg-slate-100 dark:bg-slate-800 font-mono text-xs">
                      {log.action}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-cyan-600 dark:text-cyan-400">{log.entity}</td>
                  <td className="px-4 py-3">
                    <span className={`flex items-center text-xs font-medium ${log.status === 'Success' ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                      <span className={`w-2 h-2 rounded-full mr-2 ${log.status === 'Success' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                      {log.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Button variant="ghost" size="sm" className="h-8 text-cyan-600 dark:text-cyan-400">View JSON</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
