import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Building, Users, Briefcase } from "lucide-react";

const initialOrgData = [
  {
    id: "dept_1",
    name: "Executive Office",
    code: "EXEC",
    teams: ["Strategic Planning", "Legal"]
  },
  {
    id: "dept_2",
    name: "Monitoring & Evaluation Directorate",
    code: "M&E",
    teams: ["Data Analytics", "Field Operations", "Reporting"]
  },
  {
    id: "dept_3",
    name: "Investment Promotion Directorate",
    code: "IPD",
    teams: ["Investor Relations", "Sector Analysis"]
  },
  {
    id: "dept_4",
    name: "Communications Unit",
    code: "COMMS",
    teams: ["Public Relations", "Internal Comms"]
  },
  {
    id: "dept_5",
    name: "ICT Unit",
    code: "ICT",
    teams: ["Infrastructure", "Software Engineering", "Support"]
  }
];

export const OrganizationStructure = () => {
  const [departments] = useState(initialOrgData);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Organization Structure</h1>
          <p className="text-slate-500 mt-2">Manage departments, units, and hierarchical structure.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Department
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map(dept => (
          <Card key={dept.id} className="hover:border-primary/50 transition-colors">
            <CardHeader className="pb-3 border-b border-slate-100">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Building className="w-5 h-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{dept.name}</CardTitle>
                    <CardDescription className="font-mono text-xs mt-1">{dept.code}</CardDescription>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-4 space-y-3">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  <span>Sub-units</span>
                </div>
                <span className="font-medium bg-slate-100 px-2 py-0.5 rounded-full">{dept.teams.length}</span>
              </div>
              
              <div className="space-y-2 mt-4 pt-4 border-t border-slate-50">
                {dept.teams.map((team, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 p-2 rounded-md">
                    <Users className="w-4 h-4 text-slate-400" />
                    <span>{team}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
