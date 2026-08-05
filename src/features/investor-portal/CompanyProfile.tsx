import React from "react";
import { Link } from "react-router-dom";
import { 
  Building2, MapPin, Phone, Mail, Globe, 
  FileText, Download, Printer, Users, CheckCircle2, Info
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ActivityTimeline } from "../../components/shared/ActivityTimeline";

export const CompanyProfile = () => {
  const companyData = {
    name: "Tanzania Agro-Processing Ltd",
    tradingName: "TanAgro",
    registrationNumber: "REG-2023-8942",
    tin: "109-834-291",
    certificateNumber: "TIC-2024-0012",
    investorId: "INV-8924",
    countryOfOrigin: "Tanzania",
    companyType: "Limited Liability Company",
    investmentCategory: "Domestic",
  };

  const contactData = {
    primaryContact: "John Doe",
    secondaryContact: "Jane Smith",
    email: "contact@tanagro.co.tz",
    phone: "+255 754 123 456",
    website: "www.tanagro.co.tz",
  };

  const addressData = {
    country: "Tanzania",
    region: "Dar es Salaam",
    district: "Ilala",
    physical: "Plot 45, Nyerere Road, Industrial Area",
    postal: "P.O. Box 1234, Dar es Salaam",
  };

  const summaryData = {
    projects: 3,
    activeProjects: 2,
    completedProjects: 1,
    totalCommitted: "$12.5M",
    totalRealized: "$8.2M",
    employmentCreated: 145,
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-8">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Company Profile</h1>
          <p className="text-slate-500 mt-2">Official registry information for your organization.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={() => window.print()}>
            <Printer className="mr-2 h-4 w-4" /> Print
          </Button>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" /> Download PDF
          </Button>
          <Button asChild>
            <Link to="/investor/projects">View Projects</Link>
          </Button>
        </div>
      </div>

      <div className="bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 p-4 rounded-lg flex items-start gap-3 border border-blue-100 dark:border-blue-800">
        <Info className="h-5 w-5 shrink-0 mt-0.5" />
        <div className="text-sm">
          <p className="font-medium">Read-Only View</p>
          <p>Profile updates will be available in a future release. To request changes to official registration details, please contact your Assigned Officer.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Building2 className="h-5 w-5 text-slate-500" /> Company Information
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Registered Name</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{companyData.name}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Trading Name</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{companyData.tradingName}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Registration Number</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{companyData.registrationNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">TIN</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{companyData.tin}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">TIC Certificate Number</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{companyData.certificateNumber}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Investor ID</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{companyData.investorId}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Company Type</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{companyData.companyType}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Investment Category</p>
                  <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">{companyData.investmentCategory}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <Phone className="h-5 w-5 text-slate-500" /> Contact Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Primary Contact</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{contactData.primaryContact}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Secondary Contact</p>
                  <p className="font-medium text-slate-900 dark:text-slate-100">{contactData.secondaryContact}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-2 mb-2">
                    <Mail className="h-4 w-4 text-slate-400" />
                    <span className="text-sm">{contactData.email}</span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className="h-4 w-4 text-slate-400" />
                    <span className="text-sm">{contactData.phone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-slate-400" />
                    <span className="text-sm text-blue-600 hover:underline cursor-pointer">{contactData.website}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-slate-500" /> Address Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-slate-500 mb-1">Physical Address</p>
                  <p className="font-medium text-sm text-slate-900 dark:text-slate-100">{addressData.physical}</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{addressData.district}, {addressData.region}</p>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{addressData.country}</p>
                </div>
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-sm text-slate-500 mb-1">Postal Address</p>
                  <p className="font-medium text-sm text-slate-900 dark:text-slate-100">{addressData.postal}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-slate-500" /> Company Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ActivityTimeline events={[
                { id: "1", title: "Latest Update: Q3 Report Submitted", date: "2026-10-15T10:00:00Z", type: "monitoring", status: "completed", description: "Mwanza Agro-Processing Plant Q3 report accepted." },
                { id: "2", title: "Monitoring Phase Initiated", date: "2025-01-10T08:00:00Z", type: "system", status: "completed", description: "Project transitioned to operation and monitoring phase." },
                { id: "3", title: "Project Registration", date: "2024-11-20T14:30:00Z", type: "milestone", status: "completed", description: "First project registered with TISEZA." },
                { id: "4", title: "TIC Certificate Issued", date: "2024-06-15T09:15:00Z", type: "system", status: "completed", description: "Official investment certificate awarded." },
                { id: "5", title: "Company Registration", date: "2023-08-10T11:00:00Z", type: "system", status: "completed", description: "Company successfully incorporated." },
              ]} />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Investment Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-sm text-slate-500">Total Projects</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{summaryData.projects}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-sm text-slate-500">Active</span>
                <span className="font-bold text-emerald-600">{summaryData.activeProjects}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-sm text-slate-500">Completed</span>
                <span className="font-bold text-blue-600">{summaryData.completedProjects}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-sm text-slate-500">Committed Capital</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{summaryData.totalCommitted}</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-sm text-slate-500">Realized Capital</span>
                <span className="font-bold text-slate-900 dark:text-slate-100">{summaryData.totalRealized}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Jobs Created</span>
                <span className="font-bold text-purple-600">{summaryData.employmentCreated}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Users className="h-5 w-5 text-slate-500" /> Assigned Officers
              </CardTitle>
              <CardDescription>Your dedicated support team at TISEZA.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-blue-600 mb-1 uppercase tracking-wider">Investment Officer</p>
                <p className="font-medium text-sm text-slate-900 dark:text-slate-100">Sarah Connor</p>
                <p className="text-xs text-slate-500 mt-1">sarah.connor@tiseza.go.tz</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-emerald-600 mb-1 uppercase tracking-wider">Monitoring Officer</p>
                <p className="font-medium text-sm text-slate-900 dark:text-slate-100">Jane Doe</p>
                <p className="text-xs text-slate-500 mt-1">jane.doe@tiseza.go.tz</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-purple-600 mb-1 uppercase tracking-wider">Sector Officer</p>
                <p className="font-medium text-sm text-slate-900 dark:text-slate-100">Robert Mwangi</p>
                <p className="text-xs text-slate-500 mt-1">robert.mwangi@tiseza.go.tz</p>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-amber-600 mb-1 uppercase tracking-wider">Regional Officer</p>
                <p className="font-medium text-sm text-slate-900 dark:text-slate-100">Michael Omondi</p>
                <p className="text-xs text-slate-500 mt-1">michael.o@tiseza.go.tz</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-slate-500" /> Compliance Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-sm text-slate-500">Overall Score</span>
                <span className="font-bold text-emerald-600">92%</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-sm text-slate-500">Status</span>
                <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-emerald-200">Good Standing</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-slate-500">Expiring Soon</span>
                <span className="font-bold text-amber-600">1</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Mail className="h-5 w-5 text-slate-500" /> Recent Communications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-start">
                <div className="text-sm">
                  <p className="font-medium text-slate-900 dark:text-slate-100">Tax Incentives Circular</p>
                  <p className="text-xs text-slate-500">Today, 10:30 AM</p>
                </div>
                <Badge variant="outline" className="text-[10px]">Unread</Badge>
              </div>
              <div className="flex justify-between items-start">
                <div className="text-sm">
                  <p className="font-medium text-slate-900 dark:text-slate-100">Site Visit Confirmation</p>
                  <p className="text-xs text-slate-500">Oct 12, 2026</p>
                </div>
                <Badge variant="outline" className="bg-slate-100 text-[10px]">Read</Badge>
              </div>
              <Button variant="link" className="w-full h-auto p-0 text-sm mt-2" asChild>
                <Link to="/investor/messages">View all messages</Link>
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="h-5 w-5 text-slate-500" /> Official Documents
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/investor/downloads">
                    <FileText className="mr-2 h-4 w-4 text-blue-500" /> Investment Certificate
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/investor/downloads">
                    <FileText className="mr-2 h-4 w-4 text-emerald-500" /> Business Registration
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/investor/downloads">
                    <FileText className="mr-2 h-4 w-4 text-amber-500" /> Operating License
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/investor/downloads">
                    <FileText className="mr-2 h-4 w-4 text-purple-500" /> Investment Agreement
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
