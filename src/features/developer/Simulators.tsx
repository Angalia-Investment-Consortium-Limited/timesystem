import { useOnlineStatus, useNotification } from "../../hooks";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wifi, WifiOff, Bell, UserPlus, FileEdit, AlertCircle, MessageSquare, CheckCircle, LogIn } from "lucide-react";

export const Simulators = () => {
  const { isOnline, isForcedOffline, toggleForcedOffline } = useOnlineStatus();
  const { addNotification } = useNotification();

  const handleSimulateNotification = (title: string, message: string, type: "info" | "success" | "warning" | "error") => {
    addNotification({ title, message, type });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Simulators</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">Test offline behaviors, conflicts, and system notifications.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center text-slate-800 dark:text-slate-300">
              {isForcedOffline ? <WifiOff className="h-5 w-5 mr-2 text-red-400" /> : <Wifi className="h-5 w-5 mr-2 text-green-400" />}
              Network Simulation
            </CardTitle>
            <CardDescription>Simulate offline mode by disconnecting Firestore.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg">
              <div>
                <p className="font-medium text-slate-200">Force Offline Mode</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">Disables Firestore network access</p>
              </div>
              <Switch checked={isForcedOffline} onCheckedChange={toggleForcedOffline} />
            </div>
            
            <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 dark:text-slate-500 dark:text-slate-400">Browser Status:</span>
                <span className={navigator.onLine ? "text-green-400" : "text-red-400"}>
                  {navigator.onLine ? "Online" : "Offline"}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400 dark:text-slate-500 dark:text-slate-400">Application Status:</span>
                <span className={isOnline ? "text-green-400" : "text-red-400"}>
                  {isOnline ? "Online" : "Offline"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="flex items-center text-slate-800 dark:text-slate-300">
              <Bell className="h-5 w-5 mr-2 text-yellow-400" />
              Notification Simulation
            </CardTitle>
            <CardDescription>Generate system events to test the notification UI.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700" 
              onClick={() => handleSimulateNotification("New Investor", "Acme Corp has registered on the portal.", "success")}>
              <UserPlus className="h-4 w-4 mr-2 text-green-400" />
              New Investor
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700"
              onClick={() => handleSimulateNotification("Project Updated", "Project PRJ-001 details were modified.", "info")}>
              <FileEdit className="h-4 w-4 mr-2 text-cyan-600 dark:text-cyan-400" />
              Project Updated
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700"
              onClick={() => handleSimulateNotification("Project Delayed", "Project PRJ-004 has missed a milestone.", "warning")}>
              <AlertCircle className="h-4 w-4 mr-2 text-yellow-400" />
              Project Delayed
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700"
              onClick={() => handleSimulateNotification("Communication Sent", "Email sent to Acme Corp.", "info")}>
              <MessageSquare className="h-4 w-4 mr-2 text-blue-400" />
              Communication Sent
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700"
              onClick={() => handleSimulateNotification("Import Complete", "Successfully imported 45 projects.", "success")}>
              <CheckCircle className="h-4 w-4 mr-2 text-green-400" />
              Import Complete
            </Button>
            <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700"
              onClick={() => handleSimulateNotification("Authentication Alert", "Failed login attempt from IP 192.168.1.1", "error")}>
              <LogIn className="h-4 w-4 mr-2 text-red-400" />
              Failed Login
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
