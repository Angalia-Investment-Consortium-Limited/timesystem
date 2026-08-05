import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ListTree, FolderKanban, Briefcase, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export const SystemConfig = () => {
  const navigate = useNavigate();
  
  const configSections = [
    {
      title: "Master Data Management",
      description: "Manage core lookup values used across the system.",
      icon: <ListTree className="w-6 h-6 text-primary" />,
      items: [
        { name: "Regions", path: "/admin/master-data/regions" },
        { name: "Districts", path: "/admin/master-data/districts" },
        { name: "Countries", path: "/admin/master-data/countries" },
        { name: "Sectors", path: "/admin/master-data/sectors" }
      ]
    },
    {
      title: "Project Configuration",
      description: "Setup project statuses, categories, and investment types.",
      icon: <FolderKanban className="w-6 h-6 text-primary" />,
      items: [
        { name: "Project Statuses", path: "#" },
        { name: "Investment Types", path: "#" },
        { name: "Risk Levels", path: "#" }
      ]
    },
    {
      title: "Workflow & Notifications",
      description: "Configure email templates and workflow rules.",
      icon: <Briefcase className="w-6 h-6 text-primary" />,
      items: [
        { name: "Notification Templates", path: "#" },
        { name: "Monitoring Frequency", path: "#" },
        { name: "Document Categories", path: "#" }
      ]
    }
  ];

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">System Configuration</h1>
        <p className="text-slate-500 mt-2">Central administration for system-wide variables, lookups, and workflows.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {configSections.map((section, idx) => (
          <Card key={idx} className="h-full flex flex-col">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-primary/10 rounded-lg">
                  {section.icon}
                </div>
                <CardTitle className="text-lg">{section.title}</CardTitle>
              </div>
              <CardDescription>{section.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <div className="flex-1 space-y-2">
                {section.items.map((item, i) => (
                  <Button 
                    key={i}
                    variant="ghost" 
                    className="w-full justify-start text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                    onClick={() => {
                      if (item.path !== "#") {
                        navigate(item.path);
                      } else {
                        alert(`Configuration for ${item.name} is a future placeholder.`);
                      }
                    }}
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2 text-slate-400" />
                    {item.name}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
