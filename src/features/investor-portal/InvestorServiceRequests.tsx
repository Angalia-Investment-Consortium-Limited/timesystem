import { useState } from "react";
import { 
  Plus, Search, Filter, Clock, CheckCircle2, 
  XCircle, FileText, ChevronRight, FileUp, AlertCircle 
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

type ServiceRequest = {
  id: string;
  type: string;
  status: "Pending" | "In Review" | "Approved" | "Rejected" | "Additional Info Required";
  submittedDate: string;
  lastUpdated: string;
  ticketNumber: string;
};

export const InvestorServiceRequests = () => {
  const [activeTab, setActiveTab] = useState("all");

  const requests: ServiceRequest[] = [
    {
      id: "1",
      ticketNumber: "SR-2026-0891",
      type: "Extension of Implementation Period",
      status: "In Review",
      submittedDate: "2026-10-10",
      lastUpdated: "2026-10-15"
    },
    {
      id: "2",
      ticketNumber: "SR-2026-0754",
      type: "Duty Remission Application",
      status: "Additional Info Required",
      submittedDate: "2026-09-28",
      lastUpdated: "2026-10-05"
    },
    {
      id: "3",
      ticketNumber: "SR-2026-0412",
      type: "Change of Shareholding",
      status: "Approved",
      submittedDate: "2026-05-12",
      lastUpdated: "2026-06-01"
    },
    {
      id: "4",
      ticketNumber: "SR-2025-1102",
      type: "Additional Land Request",
      status: "Rejected",
      submittedDate: "2025-11-05",
      lastUpdated: "2025-12-10"
    }
  ];

  const getStatusBadge = (status: ServiceRequest["status"]) => {
    switch (status) {
      case "Approved": return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200"><CheckCircle2 className="w-3 h-3 mr-1"/> Approved</Badge>;
      case "Rejected": return <Badge className="bg-red-100 text-red-800 border-red-200"><XCircle className="w-3 h-3 mr-1"/> Rejected</Badge>;
      case "In Review": return <Badge className="bg-blue-100 text-blue-800 border-blue-200"><Clock className="w-3 h-3 mr-1"/> In Review</Badge>;
      case "Additional Info Required": return <Badge className="bg-amber-100 text-amber-800 border-amber-200"><AlertCircle className="w-3 h-3 mr-1"/> Action Required</Badge>;
      default: return <Badge variant="outline"><Clock className="w-3 h-3 mr-1"/> Pending</Badge>;
    }
  };

  const filteredRequests = activeTab === "all" ? requests : requests.filter(r => {
    if (activeTab === "active") return r.status === "Pending" || r.status === "In Review" || r.status === "Additional Info Required";
    if (activeTab === "completed") return r.status === "Approved" || r.status === "Rejected";
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Service Requests</h1>
          <p className="text-slate-500 mt-2">Submit and track requests for post-registration services.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button onClick={() => alert("Open new request modal")}>
            <Plus className="mr-2 h-4 w-4" /> New Request
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Active Requests</p>
              <p className="text-2xl font-bold">2</p>
            </div>
            <div className="h-10 w-10 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
              <Clock className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Action Required</p>
              <p className="text-2xl font-bold text-amber-600">1</p>
            </div>
            <div className="h-10 w-10 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center">
              <AlertCircle className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Completed (YTD)</p>
              <p className="text-2xl font-bold">1</p>
            </div>
            <div className="h-10 w-10 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <div className="p-4 border-b flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex gap-2">
            <Button variant={activeTab === "all" ? "default" : "outline"} size="sm" onClick={() => setActiveTab("all")}>All Requests</Button>
            <Button variant={activeTab === "active" ? "default" : "outline"} size="sm" onClick={() => setActiveTab("active")}>Active</Button>
            <Button variant={activeTab === "completed" ? "default" : "outline"} size="sm" onClick={() => setActiveTab("completed")}>Completed</Button>
          </div>
          <div className="flex gap-2">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-500" />
              <Input type="search" placeholder="Search ticket..." className="pl-9 h-9" />
            </div>
            <Button variant="outline" size="sm" className="h-9 px-3">
              <Filter className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <CardContent className="p-0">
          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredRequests.map((req) => (
              <div key={req.id} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer group">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-slate-500">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-slate-900 dark:text-slate-100">{req.ticketNumber}</span>
                        {getStatusBadge(req.status)}
                      </div>
                      <h3 className="text-sm font-medium text-slate-700 dark:text-slate-300">{req.type}</h3>
                      <div className="flex items-center gap-4 mt-2 text-xs text-slate-500">
                        <span>Submitted: {req.submittedDate}</span>
                        <span>Last Updated: {req.lastUpdated}</span>
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            {filteredRequests.length === 0 && (
              <div className="p-8 text-center text-slate-500">
                No requests found.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
