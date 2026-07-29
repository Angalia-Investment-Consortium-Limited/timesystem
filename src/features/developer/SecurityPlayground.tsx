import { useState } from "react";
import { Shield, ShieldAlert, ShieldCheck, Key, Lock, Unlock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useRole } from "../../hooks";

type Role = "admin" | "officer" | "investor" | "guest";

const ROLE_PERMISSIONS: Record<Role, string[]> = {
  admin: ["read:all", "write:all", "delete:all", "manage:users", "manage:settings", "view:reports"],
  officer: ["read:all", "write:projects", "write:investors", "view:reports"],
  investor: ["read:own_profile", "write:own_profile", "read:own_projects", "write:own_projects"],
  guest: ["read:public_data"]
};

const APP_MODULES = [
  "Admin Dashboard",
  "Investor Directory",
  "Project Directory",
  "Master Data",
  "GIS Mapping",
  "Excel Import",
  "Settings",
  "Investor Portal - Dashboard",
  "Investor Portal - Compliance",
];

export const SecurityPlayground = () => {
  const actualRole = useRole() as Role || "guest";
 
  
  // Allow developers to mock their role just for this view
  const [mockRole, setMockRole] = useState<Role>(actualRole);

  const getAccessibleModules = (r: Role) => {
    switch (r) {
      case "admin": return APP_MODULES;
      case "officer": return APP_MODULES.filter(m => !["Excel Import", "Settings", "Investor Portal - Dashboard", "Investor Portal - Compliance"].includes(m));
      case "investor": return ["Investor Portal - Dashboard", "Investor Portal - Compliance"];
      default: return [];
    }
  };

  const accessibleModules = getAccessibleModules(mockRole);
  const deniedModules = APP_MODULES.filter(m => !accessibleModules.includes(m));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Security Playground</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">Inspect and mock role-based access control (RBAC) rules.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 md:col-span-1">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Key className="w-5 h-5 mr-2 text-cyan-600 dark:text-cyan-400" />
              Role Simulator
            </CardTitle>
            <CardDescription>Test the system under different roles.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-1">Actual Session Role</p>
              <div className="flex items-center text-slate-800 dark:text-slate-300 font-mono bg-slate-50 dark:bg-slate-950 p-2 rounded border border-slate-200 dark:border-slate-800">
                <ShieldCheck className="w-4 h-4 mr-2 text-green-400" />
                {actualRole}
              </div>
            </div>
            
            <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-2">Simulated Role</p>
              <div className="grid grid-cols-2 gap-2">
                {(["admin", "officer", "investor", "guest"] as Role[]).map(r => (
                  <button
                    key={r}
                    onClick={() => setMockRole(r)}
                    className={`py-2 px-3 rounded text-xs font-mono transition-colors ${
                      mockRole === r 
                        ? "bg-cyan-200 dark:bg-cyan-900 text-cyan-900 dark:text-cyan-100 border border-cyan-700" 
                        : "bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:bg-slate-800"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-2">Effective Permissions</p>
              <div className="flex flex-wrap gap-2">
                {ROLE_PERMISSIONS[mockRole].map(p => (
                  <span key={p} className="bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 text-[10px] px-2 py-1 rounded-full border border-slate-300 dark:border-slate-700">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-purple-400" />
              Module Access Matrix
            </CardTitle>
            <CardDescription>Visualizing which frontend routes and components are unlocked.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-green-400 flex items-center border-b border-slate-200 dark:border-slate-800 pb-2">
                  <Unlock className="w-4 h-4 mr-2" /> Accessible Modules
                </h3>
                <ul className="space-y-2">
                  {accessibleModules.length === 0 ? (
                    <li className="text-slate-400 dark:text-slate-500 text-sm">None</li>
                  ) : (
                    accessibleModules.map(m => (
                      <li key={m} className="flex items-center text-sm text-slate-800 dark:text-slate-300 bg-green-950/20 p-2 rounded border border-green-900/30">
                        <ShieldCheck className="w-4 h-4 mr-2 text-green-500" /> {m}
                      </li>
                    ))
                  )}
                </ul>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-red-400 flex items-center border-b border-slate-200 dark:border-slate-800 pb-2">
                  <Lock className="w-4 h-4 mr-2" /> Denied Modules
                </h3>
                <ul className="space-y-2">
                  {deniedModules.length === 0 ? (
                    <li className="text-slate-400 dark:text-slate-500 text-sm">None</li>
                  ) : (
                    deniedModules.map(m => (
                      <li key={m} className="flex items-center text-sm text-slate-400 dark:text-slate-500 dark:text-slate-400 bg-red-950/20 p-2 rounded border border-red-900/30">
                        <ShieldAlert className="w-4 h-4 mr-2 text-red-500" /> {m}
                      </li>
                    ))
                  )}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
