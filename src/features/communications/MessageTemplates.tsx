import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardDescription
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Copy, Edit, Trash2 } from "lucide-react";

const mockTemplates = [
  { id: "1", name: "Investment Approval", category: "Approvals", lastUpdated: "2026-07-20" },
  { id: "2", name: "Monitoring Reminder", category: "Compliance", lastUpdated: "2026-08-01" },
  { id: "3", name: "Certificate Ready", category: "Certificates", lastUpdated: "2026-07-15" },
  { id: "4", name: "Policy Update Notification", category: "Announcements", lastUpdated: "2026-06-10" },
];

export function MessageTemplates() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Message Templates</CardTitle>
          <CardDescription>Manage reusable templates for standardized communications.</CardDescription>
        </div>
        <Button size="sm">Create Template</Button>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {mockTemplates.map(template => (
            <Card key={template.id} className="overflow-hidden">
              <div className="h-2 bg-primary"></div>
              <CardHeader className="p-4 pb-2">
                <div className="flex justify-between items-start">
                  <Badge variant="secondary" className="mb-2">{template.category}</Badge>
                  <div className="flex gap-1 text-muted-foreground">
                    <Button variant="ghost" size="icon" className="h-6 w-6"><Copy className="h-3 w-3" /></Button>
                    <Button variant="ghost" size="icon" className="h-6 w-6"><Edit className="h-3 w-3" /></Button>
                    <Button variant="ghost" size="icon" className="h-6 w-6 hover:text-destructive"><Trash2 className="h-3 w-3" /></Button>
                  </div>
                </div>
                <CardTitle className="text-lg">{template.name}</CardTitle>
                <CardDescription className="text-xs">Last updated {template.lastUpdated}</CardDescription>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <div className="bg-muted p-2 rounded-md text-xs text-muted-foreground h-20 overflow-hidden line-clamp-4">
                  Dear {"{{investor_name}}"},<br/>
                  This is a standardized template for {template.name.toLowerCase()}.<br/>
                  Please review the attached documents...
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
