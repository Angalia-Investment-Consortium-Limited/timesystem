import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { format } from "date-fns";
import { 
  Building2, MapPin, Phone, Mail, Globe, Calendar, 
  Briefcase, Activity, FileText, MessageSquare, Award, BarChart3, ArrowLeft 
} from "lucide-react";

import { useInvestor } from "../../hooks/useInvestors";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const InvestorProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: investor, isLoading, error } = useInvestor(id);
  const [activeTab, setActiveTab] = useState("overview");

  if (isLoading) return <div className="p-8 text-center text-slate-500">Loading profile...</div>;
  if (error || !investor) return <div className="p-8 text-center text-red-500">Investor not found.</div>;

  const tabs = [
    { id: "overview", label: "Overview", icon: Building2 },
    { id: "projects", label: "Projects", icon: Briefcase },
    { id: "timeline", label: "Timeline", icon: Activity },
    { id: "documents", label: "Documents", icon: FileText },
    { id: "communications", label: "Communications", icon: MessageSquare },
    { id: "certificates", label: "Certificates", icon: Award },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={() => navigate("/admin/investors")}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{investor.investorName}</h1>
          <p className="text-slate-500 mt-1 flex items-center gap-2">
            <Building2 className="h-4 w-4" /> {investor.companyName}
            <span className="mx-2">•</span>
            <Badge variant={investor.status === "active" ? "default" : "secondary"}>{investor.status}</Badge>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Company Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {investor.registrationNumber && (
                <div>
                  <p className="text-sm font-medium text-slate-500">Registration Number</p>
                  <p className="text-sm font-medium text-slate-900">{investor.registrationNumber}</p>
                </div>
              )}
              {investor.tin && (
                <div>
                  <p className="text-sm font-medium text-slate-500">TIN</p>
                  <p className="text-sm font-medium text-slate-900">{investor.tin}</p>
                </div>
              )}
              <div>
                <p className="text-sm font-medium text-slate-500">Sector</p>
                <p className="text-sm font-medium text-slate-900">{investor.sectorName || "-"}</p>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-slate-900">{investor.countryName}</p>
                  <p className="text-xs text-slate-500">{investor.regionName}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact & Meta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {investor.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-slate-400" />
                  <p className="text-sm text-slate-900">{investor.phone}</p>
                </div>
              )}
              {investor.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-slate-400" />
                  <p className="text-sm text-slate-900">{investor.email}</p>
                </div>
              )}
              {investor.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-slate-400" />
                  <a href={investor.website} target="_blank" rel="noreferrer" className="text-sm text-primary hover:underline">
                    {investor.website.replace(/^https?:\/\//, '')}
                  </a>
                </div>
              )}
              
              <div className="pt-4 border-t border-slate-100">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-sm font-medium text-slate-500">Total Investment</p>
                  <p className="text-sm font-bold text-slate-900">
                    {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(investor.investmentValue)}
                  </p>
                </div>
                {investor.investorSince && (
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Calendar className="h-3 w-3" />
                    Investor since {format(new Date(investor.investorSince), "MMM yyyy")}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
            <div className="border-b border-slate-200 flex overflow-x-auto">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                      activeTab === tab.id
                        ? "border-primary text-primary bg-primary/5"
                        : "border-transparent text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <div className="p-6 flex-1 bg-slate-50/50">
              {activeTab === "overview" && (
                <div className="text-center py-12 text-slate-500">
                  <Building2 className="h-12 w-12 mx-auto mb-4 opacity-20" />
                  <p>Overview dashboard for {investor.companyName} will appear here.</p>
                </div>
              )}
              {activeTab !== "overview" && (
                <div className="text-center py-12 text-slate-500">
                  <p>{tabs.find(t => t.id === activeTab)?.label} module is under construction.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
