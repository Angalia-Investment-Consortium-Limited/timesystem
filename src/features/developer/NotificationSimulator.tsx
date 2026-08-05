import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, ShieldAlert, FileText, AlertTriangle, Send, Activity, DollarSign, Clock } from "lucide-react";
import { useNotification } from "../../hooks";

export const NotificationSimulator = () => {
  const { addNotification } = useNotification();

  const triggerNotification = (type: 'info' | 'success' | 'warning' | 'error', title: string, message: string) => {
    addNotification({ title, message, type });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Notification Simulator</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Trigger test notifications across various system events.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* System & Security */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <ShieldAlert className="w-5 h-5 mr-2 text-red-500" />
              Security & System
            </CardTitle>
            <CardDescription>System-level alerts and security warnings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700" onClick={() => triggerNotification('error', 'Security Alert', 'Multiple failed login attempts detected on your account.')}>
              <ShieldAlert className="w-4 h-4 mr-2 text-red-500" /> Trigger Security Alert
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700" onClick={() => triggerNotification('warning', 'System Maintenance', 'Scheduled downtime in 30 minutes.')}>
              <Activity className="w-4 h-4 mr-2 text-yellow-500" /> Trigger Maintenance Warning
            </Button>
          </CardContent>
        </Card>

        {/* Monitoring & Risk */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-orange-500" />
              Monitoring & Risk
            </CardTitle>
            <CardDescription>Project monitoring and risk flags.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700" onClick={() => triggerNotification('warning', 'High Risk Flag', 'Project PRJ-102 has been flagged for environmental risk.')}>
              <AlertTriangle className="w-4 h-4 mr-2 text-orange-500" /> Trigger Risk Flag
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700" onClick={() => triggerNotification('info', 'Monitoring Update', 'New field visit report submitted for PRJ-405.')}>
              <Activity className="w-4 h-4 mr-2 text-blue-500" /> Trigger Monitoring Update
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700" onClick={() => triggerNotification('error', 'Expired Milestone', 'Milestone for PRJ-221 has expired.')}>
              <Clock className="w-4 h-4 mr-2 text-red-500" /> Trigger Expiry Alert
            </Button>
          </CardContent>
        </Card>

        {/* Investment & Comms */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <DollarSign className="w-5 h-5 mr-2 text-green-500" />
              Investment & Reports
            </CardTitle>
            <CardDescription>Financial updates and generated reports.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700" onClick={() => triggerNotification('success', 'Investment Approved', 'Capital injection for Phase 2 has been approved.')}>
              <DollarSign className="w-4 h-4 mr-2 text-green-500" /> Trigger Investment Approval
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700" onClick={() => triggerNotification('success', 'Report Ready', 'Q3 Performance Report has been generated.')}>
              <FileText className="w-4 h-4 mr-2 text-cyan-500" /> Trigger Report Ready
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700" onClick={() => triggerNotification('info', 'Communication Sent', 'Newsletter sent to 452 investors.')}>
              <Send className="w-4 h-4 mr-2 text-slate-500" /> Trigger Comms Sent
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
