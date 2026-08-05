import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth, useRole } from "../../hooks";
import { Shield, Key, RefreshCw, UserCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const ROLES = [
  { id: "admin", name: "Administrator", desc: "Full access to all system features" },
  { id: "executive", name: "Executive", desc: "High-level dashboards and approvals" },
  { id: "monitoring_officer", name: "Monitoring Officer", desc: "Field data entry and project updates" },
  { id: "regional_officer", name: "Regional Officer", desc: "Regional aggregation and review" },
  { id: "investor", name: "Investor", desc: "External portal access for project owners" },
];

export const PermissionSimulator = () => {
  const currentRole = useRole();
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Permission Simulator</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Instantly switch roles to test UI rendering and API access control.</p>
        </div>
        <Button variant="outline" className="border-slate-300 dark:border-slate-700">
          <RefreshCw className="w-4 h-4 mr-2" />
          Reset to Actual Role
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 space-y-6">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
                <UserCheck className="w-5 h-5 mr-2 text-cyan-500" />
                Current Context
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
               <div className="flex flex-col space-y-1 border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="text-slate-500 text-sm">Active User</span>
                <span className="font-medium">{user?.email || "No user session"}</span>
              </div>
              <div className="flex flex-col space-y-1 pb-2">
                <span className="text-slate-500 text-sm">Simulated Role</span>
                <span className="font-bold text-cyan-600 dark:text-cyan-400 capitalize">{currentRole || "None"}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
                <Key className="w-5 h-5 mr-2 text-yellow-500" />
                Active Permissions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline">read:projects</Badge>
                <Badge variant="outline">write:projects</Badge>
                <Badge variant="outline">delete:projects</Badge>
                <Badge variant="outline">approve:milestones</Badge>
                <Badge variant="outline">manage:users</Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 h-full">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
                <Shield className="w-5 h-5 mr-2 text-purple-500" />
                Role Switcher
              </CardTitle>
              <CardDescription>Click a role below to immediately adopt its permissions.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {ROLES.map((role) => (
                  <div 
                    key={role.id} 
                    className={`p-4 border rounded-lg cursor-pointer transition-colors flex justify-between items-center ${
                      currentRole === role.id 
                        ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-950/30' 
                        : 'border-slate-200 dark:border-slate-800 hover:border-cyan-300 dark:hover:border-cyan-700'
                    }`}
                  >
                    <div>
                      <h3 className={`font-bold ${currentRole === role.id ? 'text-cyan-700 dark:text-cyan-400' : 'text-slate-800 dark:text-slate-200'}`}>
                        {role.name}
                      </h3>
                      <p className="text-sm text-slate-500">{role.desc}</p>
                    </div>
                    {currentRole === role.id && (
                      <Badge className="bg-cyan-500 hover:bg-cyan-600 text-white">Active</Badge>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
