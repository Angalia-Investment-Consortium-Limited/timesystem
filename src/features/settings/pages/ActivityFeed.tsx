import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ActivityFeedEntry } from "../../../types/enterprise";
import { MessageSquare, FileEdit, UserPlus, Upload, ShieldCheck, CheckCircle2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export const ActivityFeed = () => {
  const [activities] = useState<ActivityFeedEntry[]>([
    {
      id: "act_1",
      userId: "user_123",
      action: "Project Status Update",
      status: "success",
      actionType: "update",
      description: "Updated the status of 'Mkulazi Sugar Factory' to Active.",
      entityId: "proj_456",
      entityType: "Project",
      details: JSON.stringify({ field: "status", oldValue: "pending", newValue: "approved" }),
      timestamp: Date.now() - 1000 * 60 * 30,
    },
    {
      id: "act_2",
      userId: "user_456",
      action: "Document Upload",
      status: "info",
      actionType: "upload",
      description: "Uploaded 'Q3_Financial_Report.pdf' to TIC Portfolio.",
      entityId: "doc_111",
      entityType: "Document",
      details: JSON.stringify({ fileSize: "2.4MB" }),
      timestamp: Date.now() - 1000 * 60 * 45,
    },
    {
      id: "act_3",
      userId: "system",
      action: "Role Modification",
      status: "warning",
      actionType: "security",
      description: "Granted 'M&E Officer' role to new user Jane Doe.",
      entityId: "user_999",
      entityType: "User",
      timestamp: Date.now() - 1000 * 60 * 60 * 3,
    }
  ]);

  const getActionIcon = (type: string) => {
    switch (type) {
      case "Project Update": return <FileEdit className="w-5 h-5 text-blue-500" />;
      case "Document Upload": return <Upload className="w-5 h-5 text-green-500" />;
      case "Role Assignment": return <ShieldCheck className="w-5 h-5 text-purple-500" />;
      case "User Creation": return <UserPlus className="w-5 h-5 text-indigo-500" />;
      default: return <MessageSquare className="w-5 h-5 text-slate-500" />;
    }
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Activity Feed</h1>
        <p className="text-slate-500 mt-2">Real-time stream of collaboration and updates across the platform.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>The latest events in your organization.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative border-l border-slate-200 ml-4 space-y-8 pb-4">
            {activities.map((entry) => (
              <div key={entry.id} className="relative pl-8">
                <span className="absolute -left-3.5 bg-white p-1 rounded-full border border-slate-200">
                  {getActionIcon(entry.actionType as string)}
                </span>
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline gap-1">
                    <p className="text-sm text-slate-600">
                      <span className="font-medium text-slate-900">{entry.userId}</span> {entry.description}
                    </p>
                    <span className="text-xs text-slate-400 whitespace-nowrap">
                      {entry.timestamp ? formatDistanceToNow(entry.timestamp as number, { addSuffix: true }) : ''}
                    </span>
                </div>
                <div className="mt-2 text-sm">
                  <span className="inline-flex items-center text-primary hover:underline cursor-pointer">
                    View {entry.entityType} <CheckCircle2 className="w-3 h-3 ml-1" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
