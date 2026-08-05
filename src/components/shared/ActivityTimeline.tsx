import React from "react";
import { CheckCircle2, Clock, AlertCircle, FileText, LucideIcon } from "lucide-react";

export type TimelineEvent = {
  id: string;
  title: string;
  description: string;
  date: string;
  type: "milestone" | "monitoring" | "risk" | "document" | "system";
  status?: "completed" | "pending" | "delayed" | "critical";
};

const getIconForType = (type: TimelineEvent["type"], status?: TimelineEvent["status"]) => {
  if (status === "critical" || status === "delayed") return <AlertCircle className="w-5 h-5 text-red-500" />;
  if (status === "completed") return <CheckCircle2 className="w-5 h-5 text-green-500" />;
  
  switch (type) {
    case "milestone": return <CheckCircle2 className="w-5 h-5 text-blue-500" />;
    case "monitoring": return <Clock className="w-5 h-5 text-purple-500" />;
    case "risk": return <AlertCircle className="w-5 h-5 text-orange-500" />;
    case "document": return <FileText className="w-5 h-5 text-slate-500" />;
    default: return <Clock className="w-5 h-5 text-slate-500" />;
  }
};

export const ActivityTimeline = ({ events }: { events: TimelineEvent[] }) => {
  return (
    <div className="relative border-l border-slate-200 dark:border-slate-800 ml-3 space-y-6 pb-4">
      {events.map((event) => (
        <div key={event.id} className="relative pl-6">
          <div className="absolute -left-3.5 top-1 bg-white dark:bg-slate-900 rounded-full p-1 border border-slate-200 dark:border-slate-800">
            {getIconForType(event.type, event.status)}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-slate-900 dark:text-slate-100">{event.title}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400">{event.description}</span>
            <span className="text-xs text-slate-400 mt-1">
              {new Date(event.date).toLocaleDateString()}
            </span>
          </div>
        </div>
      ))}
      {events.length === 0 && (
        <div className="pl-6 text-sm text-slate-500">No activity recorded yet.</div>
      )}
    </div>
  );
};
