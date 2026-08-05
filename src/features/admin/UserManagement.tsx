import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Search, MoreHorizontal, CheckCircle2, XCircle, Clock, Key } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "../../hooks";
import { sendInviteEmail } from "../../services/emailService";

// Mock data until Firestore hook is wired
const mockUsers = [
  {
    id: "usr_1",
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@tiseza.go.tz",
    employeeNumber: "EMP-001",
    department: "Executive Office",
    role: "Director General",
    status: "active",
    lastLogin: "2026-08-04T10:30:00Z"
  },
  {
    id: "usr_2",
    firstName: "Jane",
    lastName: "Smith",
    email: "jane.smith@tiseza.go.tz",
    employeeNumber: "EMP-042",
    department: "Monitoring & Evaluation",
    role: "Monitoring Officer",
    status: "pending_activation",
    lastLogin: null
  }
];

export const UserManagement = () => {
  const { hasPermission, sendUserInvitation } = useAuth();
  const [users, setUsers] = useState(mockUsers);
  const [search, setSearch] = useState("");

  const handleInvite = async (user: any) => {
    try {
      await sendInviteEmail(user.email, `${user.firstName} ${user.lastName}`, user.role);
      // We can also trigger the context's sendUserInvitation if it has side effects like updating DB status
      await sendUserInvitation(user.email);
      alert("Invitation email process completed successfully.");
    } catch (e) {
      console.error(e);
      alert("Failed to send invitation email.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">User Management</h1>
          <p className="text-slate-500 mt-2">Manage enterprise users, roles, and assignments.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create User
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>System Users</CardTitle>
              <CardDescription>A complete list of registered TISEZA internal users.</CardDescription>
            </div>
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input 
                className="pl-9" 
                placeholder="Search by name, email, or EMP#" 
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
                  <TableHead>User Details</TableHead>
                  <TableHead>Organization</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium text-slate-900">{u.firstName} {u.lastName}</div>
                        <div className="text-sm text-slate-500">{u.email}</div>
                        <div className="text-xs text-slate-400 mt-1">ID: {u.employeeNumber}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-slate-900">{u.department}</div>
                      <div className="text-sm text-slate-500">{u.role}</div>
                    </TableCell>
                    <TableCell>
                      {u.status === "active" && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Active
                        </span>
                      )}
                      {u.status === "pending_activation" && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-amber-100 text-amber-700">
                          <Clock className="w-3 h-3 mr-1" /> Pending
                        </span>
                      )}
                      {u.status === "suspended" && (
                        <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700">
                          <XCircle className="w-3 h-3 mr-1" /> Suspended
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-slate-500">
                        {u.lastLogin ? new Date(u.lastLogin).toLocaleDateString() : "Never"}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Open menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                          <DropdownMenuItem>Edit Profile</DropdownMenuItem>
                          <DropdownMenuItem>Manage Roles & Assignments</DropdownMenuItem>
                          <DropdownMenuSeparator />
                          {u.status === "pending_activation" && (
                            <DropdownMenuItem onClick={() => handleInvite(u)}>
                              Resend Invitation
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem onClick={() => handleInvite(u)}>
                            <Key className="mr-2 h-4 w-4" />
                            Send Password Reset
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            {u.status === "suspended" ? "Reactivate User" : "Suspend User"}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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
