import React from "react";
import { 
  ShieldCheck, AlertCircle, FileCheck, CheckCircle2, 
  Clock, XCircle, FileText, Download, Eye, Calendar, Upload
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ActivityTimeline } from "../../components/shared/ActivityTimeline";

export const ComplianceDashboard = () => {
  const complianceScore = 92;

  const getStatusBadge = (status: "Good" | "Needs Attention" | "Pending" | "Expired") => {
    switch (status) {
      case "Good": return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200">Valid</Badge>;
      case "Needs Attention": return <Badge className="bg-amber-100 text-amber-800 border-amber-200">Expiring Soon</Badge>;
      case "Pending": return <Badge className="bg-blue-100 text-blue-800 border-blue-200">Under Review</Badge>;
      case "Expired": return <Badge className="bg-red-100 text-red-800 border-red-200">Expired</Badge>;
    }
  };

  const complianceItems = [
    { name: "Investment Certificate", status: "Good", issueDate: "2024-06-15", expiryDate: "2029-06-15" },
    { name: "Business Registration", status: "Good", issueDate: "2023-08-10", expiryDate: "N/A" },
    { name: "Tax Compliance", status: "Good", issueDate: "2026-01-05", expiryDate: "2027-01-05" },
    { name: "Environmental Permit", status: "Needs Attention", issueDate: "2025-11-20", expiryDate: "2026-11-20" },
    { name: "Land Documentation", status: "Good", issueDate: "2024-02-14", expiryDate: "2054-02-14" },
    { name: "Construction Permit", status: "Good", issueDate: "2024-07-01", expiryDate: "2027-07-01" },
    { name: "Operating License", status: "Pending", issueDate: "-", expiryDate: "-" },
    { name: "Insurance", status: "Expired", issueDate: "2025-05-10", expiryDate: "2026-05-10" },
  ] as const;

  const documentCategories = [
    { name: "Investment Certificates", count: 1 },
    { name: "Licenses & Permits", count: 4 },
    { name: "Monitoring Reports", count: 2 },
    { name: "Environmental Documents", count: 3 },
    { name: "Site Visit Reports", count: 2 },
    { name: "Project Photos", count: 12 },
    { name: "Correspondence", count: 5 },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Compliance & Documents</h1>
          <p className="text-slate-500 mt-2">Manage your official documents and track regulatory compliance.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Export Report
          </Button>
          <Button>
            <Upload className="mr-2 h-4 w-4" /> Upload Document
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Column: Overall Score & Upcoming Expirations */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-slate-500" /> Overall Compliance
              </CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <div className="relative inline-flex items-center justify-center">
                <svg className="w-32 h-32 transform -rotate-90">
                  <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-slate-100 dark:text-slate-800" />
                  <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent"
                    strokeDasharray={351.858} strokeDashoffset={351.858 - (351.858 * complianceScore) / 100}
                    className="text-emerald-500 transition-all duration-1000 ease-in-out" />
                </svg>
                <div className="absolute flex flex-col items-center justify-center text-slate-900 dark:text-slate-100">
                  <span className="text-3xl font-bold">{complianceScore}%</span>
                  <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Score</span>
                </div>
              </div>
              <p className="text-sm font-medium text-emerald-600">Good Standing</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Clock className="h-5 w-5 text-slate-500" /> Upcoming Expirations
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-amber-50 dark:bg-amber-900/20 p-3 rounded-lg border border-amber-200 dark:border-amber-900">
                <div className="flex justify-between items-start mb-1">
                  <p className="text-sm font-medium text-amber-900 dark:text-amber-400">Environmental Permit</p>
                  <AlertCircle className="h-4 w-4 text-amber-500" />
                </div>
                <p className="text-xs text-amber-700 dark:text-amber-500 mt-1">Expires in 14 days</p>
                <Button size="sm" variant="outline" className="w-full mt-3 bg-white dark:bg-transparent border-amber-300 text-amber-700 hover:bg-amber-100" onClick={() => alert("Initiate Renewal")}>Renew</Button>
              </div>

              <div className="bg-red-50 dark:bg-red-900/20 p-3 rounded-lg border border-red-200 dark:border-red-900">
                <div className="flex justify-between items-start mb-1">
                  <p className="text-sm font-medium text-red-900 dark:text-red-400">Insurance</p>
                  <XCircle className="h-4 w-4 text-red-500" />
                </div>
                <p className="text-xs text-red-700 dark:text-red-500 mt-1">Expired 5 months ago</p>
                <Button size="sm" variant="outline" className="w-full mt-3 bg-white dark:bg-transparent border-red-300 text-red-700 hover:bg-red-100" onClick={() => alert("Initiate Renewal")}>Renew</Button>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-5 w-5 text-slate-500" /> Document Repository
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-1">
                {documentCategories.map((cat, idx) => (
                  <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-800 last:border-0 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded px-2 cursor-pointer transition-colors">
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{cat.name}</span>
                    <Badge variant="secondary">{cat.count}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Checklist & Timeline */}
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Checklist</CardTitle>
              <CardDescription>Status of mandatory compliance requirements.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                  <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-800 dark:text-slate-300">
                    <tr>
                      <th scope="col" className="px-4 py-3 rounded-l-lg">Requirement</th>
                      <th scope="col" className="px-4 py-3">Status</th>
                      <th scope="col" className="px-4 py-3">Issue Date</th>
                      <th scope="col" className="px-4 py-3">Expiry Date</th>
                      <th scope="col" className="px-4 py-3 rounded-r-lg text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {complianceItems.map((item, index) => (
                      <tr key={index} className="bg-white border-b dark:bg-slate-900 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50">
                        <td className="px-4 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                          {item.name}
                        </td>
                        <td className="px-4 py-4">
                          {getStatusBadge(item.status)}
                        </td>
                        <td className="px-4 py-4">{item.issueDate}</td>
                        <td className="px-4 py-4">{item.expiryDate}</td>
                        <td className="px-4 py-4 text-right flex justify-end gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600">
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-blue-600">
                            <Download className="h-4 w-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Compliance Timeline</CardTitle>
              <CardDescription>Recent compliance activity and upcoming schedules.</CardDescription>
            </CardHeader>
            <CardContent>
              <ActivityTimeline events={[
                { id: "1", title: "Document Uploaded: Environmental Report Q3", date: new Date().toISOString(), type: "system", status: "completed", description: "Uploaded successfully and pending review." },
                { id: "2", title: "Renewal Request: Environmental Permit", date: new Date(Date.now() - 2 * 86400000).toISOString(), type: "system", status: "pending", description: "Submitted renewal request for Environmental Permit." },
                { id: "3", title: "Q3 Monitoring Inspection", date: "2026-09-15T10:00:00Z", type: "monitoring", status: "completed", description: "Site inspection completed with minor observations." },
                { id: "4", title: "Tax Compliance Renewed", date: "2026-01-05T09:15:00Z", type: "milestone", status: "completed", description: "Annual tax clearance certificate uploaded." },
                { id: "5", title: "TIC Certificate Issued", date: "2024-06-15T14:30:00Z", type: "system", status: "completed", description: "Initial investment certificate granted." },
              ]} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
