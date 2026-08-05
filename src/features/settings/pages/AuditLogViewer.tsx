import { useState } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AuditLog } from "../../../types/enterprise";
import { Input } from "@/components/ui/input";
import { Search, Filter, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatDistanceToNow } from "date-fns";

export const AuditLogViewer = () => {
  const [logs] = useState<AuditLog[]>([
    {
      id: "log_1",
      user: "john.doe@tiseza.go.tz",
      action: "UPDATE",
      resource: "Project",
      resourceId: "proj_456",
      details: { field: "status", oldValue: "Planning", newValue: "Active" },
      ipAddress: "192.168.1.100",
      createdAt: Date.now() - 1000 * 60 * 30, // 30 mins ago
    },
    {
      id: "log_2",
      user: "jane.smith@tiseza.go.tz",
      action: "CREATE",
      resource: "Investor",
      resourceId: "inv_123",
      details: { name: "New Tech Partners Ltd" },
      ipAddress: "10.0.0.55",
      createdAt: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
    },
    {
      id: "log_3",
      user: "system@tiseza.go.tz",
      action: "LOGIN",
      resource: "Auth",
      resourceId: "session_999",
      details: { method: "Email/Password" },
      ipAddress: "192.168.1.100",
      createdAt: Date.now() - 1000 * 60 * 60 * 5, // 5 hours ago
    }
  ]);

  const getActionColor = (action: string) => {
    switch (action) {
      case "CREATE": return "bg-green-100 text-green-800";
      case "UPDATE": return "bg-blue-100 text-blue-800";
      case "DELETE": return "bg-red-100 text-red-800";
      case "LOGIN": return "bg-purple-100 text-purple-800";
      default: return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Audit Logs</h1>
          <p className="text-slate-500 mt-2">Track user actions, system events, and data modifications.</p>
        </div>
        <Button variant="outline">
          <Download className="w-4 h-4 mr-2" /> Export CSV
        </Button>
      </div>

      <Card>
        <CardHeader className="pb-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="relative w-full sm:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input className="pl-9" placeholder="Search logs by user, resource, or action..." />
            </div>
            <Button variant="outline" className="shrink-0">
              <Filter className="w-4 h-4 mr-2" /> Filters
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-slate-200">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="w-[180px]">Timestamp</TableHead>
                  <TableHead>User / IP</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Resource</TableHead>
                  <TableHead>Details</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {logs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="text-slate-500 text-sm whitespace-nowrap">
                      {formatDistanceToNow(log.createdAt, { addSuffix: true })}
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-slate-900">{log.user}</span>
                        <div className="text-xs text-slate-500">{log.ipAddress}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getActionColor(log.action)}`}>
                        {log.action}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm font-medium text-slate-900">{log.resource}</div>
                      <div className="text-xs text-slate-500">{log.resourceId}</div>
                    </TableCell>
                    <TableCell>
                      <div className="text-xs text-slate-600 max-w-xs truncate">
                        {JSON.stringify(log.details)}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
