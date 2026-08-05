import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Shuffle } from "lucide-react";
import { useAuth } from "../../hooks";
import { Role } from "../../types/identity";

export const UserSwitcher = () => {
  const { switchUser, userProfile, clearSwitchedUser } = useAuth();
  
  const mockPersonas = [
    {
      label: "Director General",
      email: "dg@tiseza.go.tz",
      firstName: "James",
      lastName: "Mushi",
      roleName: "Director General"
    },
    {
      label: "Director of M&E",
      email: "dir.me@tiseza.go.tz",
      firstName: "Sarah",
      lastName: "Kibona",
      roleName: "Director of Monitoring & Evaluation"
    },
    {
      label: "Monitoring Officer",
      email: "mofficer@tiseza.go.tz",
      firstName: "David",
      lastName: "Kalu",
      roleName: "Monitoring Officer"
    },
    {
      label: "Regional Officer",
      email: "regional.officer@tiseza.go.tz",
      firstName: "Amina",
      lastName: "Said",
      roleName: "Regional Officer"
    },
    {
      label: "Communications Officer",
      email: "comms@tiseza.go.tz",
      firstName: "Peter",
      lastName: "Warioba",
      roleName: "Communications Officer"
    },
    {
      label: "ICT Administrator",
      email: "ict@tiseza.go.tz",
      firstName: "System",
      lastName: "Admin",
      roleName: "System Administrator"
    },
    {
      label: "Investor (External)",
      email: "investor@example.com",
      firstName: "Acme",
      lastName: "Corp",
      roleName: "Investor"
    },
    {
      label: "Small Investor",
      email: "small@investor.com",
      firstName: "Jane",
      lastName: "Smith",
      roleName: "Investor"
    },
    {
      label: "Large Investor",
      email: "large@investor.com",
      firstName: "Mega",
      lastName: "Corp",
      roleName: "Investor"
    },
    {
      label: "Foreign Investor",
      email: "foreign@investor.com",
      firstName: "Global",
      lastName: "Inc",
      roleName: "Investor"
    },
    {
      label: "Domestic Investor",
      email: "domestic@investor.com",
      firstName: "Local",
      lastName: "Ltd",
      roleName: "Investor"
    },
    {
      label: "Inactive Investor",
      email: "inactive@investor.com",
      firstName: "Dormant",
      lastName: "Co",
      roleName: "Investor"
    },
    {
      label: "Multi-Project Investor",
      email: "multi@investor.com",
      firstName: "Diversified",
      lastName: "Group",
      roleName: "Investor"
    },
    {
      label: "Compliance Issues Investor",
      email: "issues@investor.com",
      firstName: "Warning",
      lastName: "Ltd",
      roleName: "Investor"
    }
  ];

  const handleSwitch = (persona: any) => {
    switchUser(
      persona.email,
      {
        uid: "mock-uid-" + persona.email,
        email: persona.email,
        firstName: persona.firstName,
        lastName: persona.lastName,
        status: "active",
        roleIds: ["role_mock"],
        assignments: { regionIds: [], sectorIds: [], projectIds: [], investorIds: [] },
        isDeleted: false,
      },
      [
        {
          id: "role_mock",
          name: persona.roleName,
          permissions: [
            { module: "Dashboard", actions: ["view"] },
            { module: "Monitoring", actions: ["view", "create", "edit"] },
            { module: "Projects", actions: ["view", "edit"] },
            { module: "Settings", actions: persona.roleName === "System Administrator" ? ["view", "configure"] : [] },
            { module: "Administration", actions: persona.roleName === "System Administrator" ? ["view", "configure"] : [] },
            { module: "DeveloperConsole", actions: ["view", "configure"] } // So dev can always stay in console
          ],
          isSystemDefault: true,
          isDeleted: false
        }
      ]
    );
  };

  return (
    <Card className="border-slate-200">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Shuffle className="w-5 h-5 mr-2 text-primary" />
          User Switcher (Act As)
        </CardTitle>
        <CardDescription>
          Instantly switch between personas to test role-based workspaces and permissions without logging out.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-100 rounded-lg">
            <div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Current User</div>
              <div className="font-medium text-slate-900 mt-1">
                {userProfile ? `${userProfile.firstName} ${userProfile.lastName}` : "None"}
              </div>
              <div className="text-xs text-slate-500">{userProfile?.email || "N/A"}</div>
            </div>
            <Button variant="outline" size="sm" onClick={clearSwitchedUser}>
              Reset to Auth
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mockPersonas.map((p, idx) => (
              <Button
                key={idx}
                variant="outline"
                className="justify-start h-auto py-3 px-4"
                onClick={() => handleSwitch(p)}
              >
                <div className="text-left">
                  <div className="font-medium">{p.label}</div>
                  <div className="text-xs text-slate-500 font-normal">{p.firstName} {p.lastName}</div>
                </div>
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
