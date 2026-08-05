import React, { useState } from "react";
import { 
  Download, Search, Filter, FileText, 
  Briefcase, Activity, Shield, PieChart
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type DownloadableItem = {
  id: string;
  name: string;
  category: "Certificate" | "Report" | "Summary" | "Compliance";
  date: string;
  size: string;
  project?: string;
};

export const DownloadCenter = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const items: DownloadableItem[] = [
    { id: "1", name: "TIC Investment Certificate - TanAgro", category: "Certificate", date: "2024-06-15", size: "1.2 MB" },
    { id: "2", name: "Q3 2026 Monitoring Report", category: "Report", date: "2026-10-15", size: "4.5 MB", project: "Mwanza Agro-Processing" },
    { id: "3", name: "Annual Compliance Summary 2025", category: "Compliance", date: "2026-01-10", size: "2.1 MB" },
    { id: "4", name: "Investor Portfolio Summary", category: "Summary", date: "2026-10-01", size: "800 KB" },
    { id: "5", name: "Environmental Clearance Certificate", category: "Certificate", date: "2025-11-20", size: "1.5 MB", project: "Mwanza Agro-Processing" },
    { id: "6", name: "Site Visit Report - Q2 2026", category: "Report", date: "2026-07-20", size: "3.2 MB", project: "Dodoma Logistics Hub" },
    { id: "7", name: "Board Presentation - Project Status", category: "Summary", date: "2026-09-30", size: "5.4 MB" },
  ];

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (item.project && item.project.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Certificate": return <Briefcase className="h-4 w-4 text-blue-500" />;
      case "Report": return <Activity className="h-4 w-4 text-purple-500" />;
      case "Compliance": return <Shield className="h-4 w-4 text-emerald-500" />;
      case "Summary": return <PieChart className="h-4 w-4 text-amber-500" />;
      default: return <FileText className="h-4 w-4 text-slate-500" />;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Download Center</h1>
          <p className="text-slate-500 mt-1">Access and download your official documents and reports.</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
            <Input 
              type="search" 
              placeholder="Search documents..." 
              className="pl-9 bg-white dark:bg-slate-900"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="outline" size="icon"><Filter className="h-4 w-4" /></Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Available Documents</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
              <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-800 dark:text-slate-300">
                <tr>
                  <th scope="col" className="px-4 py-3 rounded-l-lg">Document Name</th>
                  <th scope="col" className="px-4 py-3">Category</th>
                  <th scope="col" className="px-4 py-3">Project</th>
                  <th scope="col" className="px-4 py-3">Date</th>
                  <th scope="col" className="px-4 py-3">Size</th>
                  <th scope="col" className="px-4 py-3 rounded-r-lg text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map((item) => (
                  <tr key={item.id} className="bg-white border-b dark:bg-slate-900 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-4 py-4 font-medium text-slate-900 dark:text-white flex items-center gap-3">
                      <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded">
                        {getCategoryIcon(item.category)}
                      </div>
                      {item.name}
                    </td>
                    <td className="px-4 py-4">
                      <Badge variant="outline" className="bg-slate-50 dark:bg-slate-800">
                        {item.category}
                      </Badge>
                    </td>
                    <td className="px-4 py-4">{item.project || "-"}</td>
                    <td className="px-4 py-4">{item.date}</td>
                    <td className="px-4 py-4">{item.size}</td>
                    <td className="px-4 py-4 text-right">
                      <Button variant="outline" size="sm">
                        <Download className="h-4 w-4 mr-2" /> Download
                      </Button>
                    </td>
                  </tr>
                ))}
                {filteredItems.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                      No documents found matching your search criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
