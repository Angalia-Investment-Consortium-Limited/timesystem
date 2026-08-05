import { useState } from "react";
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { 
  CheckCircle2, 
  Circle, 
  Clock, 
  MoreVertical,
  Plus,
  Filter
} from "lucide-react";

// Mock Data
const mockTasks = [
  { id: "1", title: "Review Q2 Financials for EcoResort", project: "EcoResort Dev", priority: "high", status: "todo", dueDate: "2026-08-10" },
  { id: "2", title: "Schedule site visit for Project Alpha", project: "Project Alpha", priority: "medium", status: "in_progress", dueDate: "2026-08-15" },
  { id: "3", title: "Update compliance guidelines", project: "Internal", priority: "low", status: "completed", dueDate: "2026-08-01" },
];

export function TaskManagement() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Tasks & Actions</h2>
          <p className="text-muted-foreground">Manage your assignments and monitor team progress.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Task
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {['todo', 'in_progress', 'completed'].map(status => (
          <div key={status} className="space-y-4">
            <h3 className="font-semibold text-lg capitalize">{status.replace('_', ' ')}</h3>
            {mockTasks.filter(t => t.status === status).map(task => (
              <Card key={task.id}>
                <CardHeader className="p-4 pb-2">
                  <div className="flex justify-between items-start">
                    <Badge variant={task.priority === 'high' ? 'destructive' : 'secondary'} className="mb-2">
                      {task.priority}
                    </Badge>
                    <Button variant="ghost" size="icon" className="h-6 w-6"><MoreVertical className="h-4 w-4" /></Button>
                  </div>
                  <CardTitle className="text-base">{task.title}</CardTitle>
                </CardHeader>
                <CardContent className="p-4 pt-0 text-sm text-muted-foreground">
                  <div className="flex justify-between items-center mt-2">
                    <span>{task.project}</span>
                    <span className="flex items-center"><Clock className="mr-1 h-3 w-3" /> {task.dueDate}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
