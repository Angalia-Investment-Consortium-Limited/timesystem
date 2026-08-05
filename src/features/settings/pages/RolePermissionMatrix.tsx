import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, Plus, Search, Edit2, Trash2, LayoutDashboard, Briefcase, Eye, FileText, Settings, ShieldAlert, BarChart } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Role } from "../../../types/identity";

const mockRoles: Role[] = [
  {
    id: "role_1",
    name: "System Administrator",
    description: "Full access to all enterprise settings, user management, and system configuration.",
    permissions: [
      { module: "Administration", actions: ["view", "create", "edit", "delete", "approve", "export", "configure", "assign"] },
      { module: "Settings", actions: ["view", "create", "edit", "delete", "approve", "export", "configure", "assign"] },
      { module: "DeveloperConsole", actions: ["view", "create", "edit", "delete", "approve", "export", "configure", "assign"] }
    ],
    isSystemDefault: true,
    isDeleted: false
  },
  {
    id: "role_2",
    name: "Director of Monitoring & Evaluation",
    description: "Executive oversight over all M&E activities, projects, and site visits.",
    permissions: [
      { module: "Dashboard", actions: ["view"] },
      { module: "Projects", actions: ["view", "approve", "assign"] },
      { module: "Monitoring", actions: ["view", "approve", "assign", "export"] },
      { module: "Reports", actions: ["view", "export"] }
    ],
    isSystemDefault: true,
    isDeleted: false
  },
  {
    id: "role_3",
    name: "Monitoring Officer",
    description: "Responsible for conducting site visits and logging monitoring records.",
    permissions: [
      { module: "Dashboard", actions: ["view"] },
      { module: "Projects", actions: ["view"] },
      { module: "Monitoring", actions: ["view", "create", "edit"] },
      { module: "SiteVisits", actions: ["view", "create", "edit"] }
    ],
    isSystemDefault: true,
    isDeleted: false
  }
];

export const RolePermissionMatrix = () => {
  const [roles, setRoles] = useState<Role[]>(mockRoles);
  const [search, setSearch] = useState("");

  const filteredRoles = roles.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Roles & Permissions</h1>
          <p className="text-slate-500 mt-2">Manage access control policies and permission assignments.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Role
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Security Roles</CardTitle>
              <CardDescription>A list of all roles defined in the system and their respective module access.</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input 
                className="pl-9" 
                placeholder="Search roles..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-slate-200">
            <Table>
              <TableHeader className="bg-slate-50">
                <TableRow>
                  <TableHead className="w-[300px]">Role Details</TableHead>
                  <TableHead>Permissions by Module</TableHead>
                  <TableHead className="w-[100px]">Type</TableHead>
                  <TableHead className="text-right w-[150px]">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRoles.map((role) => (
                  <TableRow key={role.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-slate-900">{role.name}</div>
                        <div className="text-xs text-slate-500 line-clamp-1">{role.description}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-2">
                        {role.permissions.map((p, idx) => (
                          <div key={idx} className="flex items-start gap-2">
                            <span className="text-xs font-semibold text-slate-700 min-w-[100px] flex items-center gap-1">
                              {p.module}
                            </span>
                            <div className="flex flex-wrap gap-1">
                              {p.actions.map((action, i) => (
                                <span key={i} className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-600 border border-slate-200 uppercase tracking-wider">
                                  {action}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      {role.isSystemDefault ? (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-[10px] uppercase font-bold bg-primary/10 text-primary">
                          <ShieldCheck className="w-3 h-3 mr-1" /> System
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-[10px] uppercase font-bold bg-slate-100 text-slate-600">
                          Custom
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                        <Edit2 className="w-4 h-4 text-slate-500" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0" disabled={role.isSystemDefault}>
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
