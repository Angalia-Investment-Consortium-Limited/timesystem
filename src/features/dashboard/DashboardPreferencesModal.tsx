import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Settings2, GripVertical, Check } from "lucide-react";
import { Switch } from "@/components/ui/switch";

export const DashboardPreferencesModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const [preferences, setPreferences] = useState<any>({
    id: "pref_1",
    userId: "user_123",
    layout: {
      widgets: [
        { id: "stats_overview", type: "stats", position: { x: 0, y: 0, w: 12, h: 2 }, isVisible: true },
        { id: "project_status", type: "chart", position: { x: 0, y: 2, w: 8, h: 4 }, isVisible: true },
        { id: "recent_activities", type: "list", position: { x: 8, y: 2, w: 4, h: 4 }, isVisible: true },
        { id: "investment_map", type: "map", position: { x: 0, y: 6, w: 12, h: 6 }, isVisible: false }
      ],
      theme: "system"
    },
    defaultTimeRange: "year",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    isDeleted: false
  });

  const toggleWidget = (widgetId: string) => {
    setPreferences((prev: any) => ({
      ...prev,
      layout: {
        ...prev.layout,
        widgets: prev.layout.widgets.map((w: any) => 
          w.id === widgetId ? { ...w, isVisible: !w.isVisible } : w
        )
      }
    }));
  };

  const savePreferences = () => {
    // Save to backend...
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm">
          <Settings2 className="w-4 h-4 mr-2" />
          Customize Layout
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Customize Dashboard</DialogTitle>
          <DialogDescription>
            Choose which widgets to display on your dashboard.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          {preferences.layout?.widgets?.map((widget: any) => (
            <div key={widget.id} className="flex items-center justify-between p-3 rounded-lg border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center gap-3">
                <GripVertical className="w-4 h-4 text-slate-400 cursor-move" />
                <span className="text-sm font-medium text-slate-700 capitalize">
                  {widget.id.replace("_", " ")}
                </span>
              </div>
              <Switch 
                checked={widget.isVisible} 
                onCheckedChange={() => toggleWidget(widget.id)} 
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button onClick={savePreferences}>
            <Check className="w-4 h-4 mr-2" /> Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};
