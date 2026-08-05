import React from "react";
import { Link } from "react-router-dom";
import { 
  Building2, AlertCircle, MessageSquare, ShieldCheck, 
  Clock, FileText, ChevronRight, Activity, Bell, Download
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { LineChart } from "../../components/charts/LineChart";
import { BarChart } from "../../components/charts/BarChart";

export const InvestorDashboard = () => {
  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">Investor Dashboard</h1>
          <p className="text-slate-500 mt-2">Welcome back. Here is the latest overview of your investment portfolio.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" asChild>
            <Link to="/investor/downloads">
              <Download className="mr-2 h-4 w-4" /> Reports
            </Link>
          </Button>
          <Button asChild>
            <Link to="/investor/projects">
              View All Projects <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Active Projects</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">3</h3>
              </div>
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <Building2 className="h-5 w-5 text-blue-600" />
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-4 flex items-center gap-1">
              <span className="text-emerald-500 font-medium">+1</span> since last year
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Overall Health</p>
                <h3 className="text-3xl font-bold text-emerald-600">Good</h3>
              </div>
              <div className="p-2 bg-emerald-50 dark:bg-emerald-900/20 rounded-lg">
                <Activity className="h-5 w-5 text-emerald-600" />
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-4">Across all active projects</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Compliance</p>
                <h3 className="text-3xl font-bold text-amber-500">92%</h3>
              </div>
              <div className="p-2 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                <ShieldCheck className="h-5 w-5 text-amber-600" />
              </div>
            </div>
            <p className="text-xs text-amber-600 mt-4 flex items-center gap-1">
              <AlertCircle className="h-3 w-3" /> 1 Action Required
            </p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-slate-500 mb-1">Unread Messages</p>
                <h3 className="text-3xl font-bold text-slate-900 dark:text-white">4</h3>
              </div>
              <div className="p-2 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                <MessageSquare className="h-5 w-5 text-purple-600" />
              </div>
            </div>
            <p className="text-xs text-slate-500 mt-4">2 New Announcements</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Analytics Section - Takes 2 columns */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Investment Realization (YTD)</CardTitle>
              <CardDescription>Track your capital injected over the year across all projects.</CardDescription>
            </CardHeader>
            <CardContent>
              <LineChart 
                title=""
                xAxisData={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep']}
                series={[{ name: 'Capital Injected ($M)', data: [1.2, 2.5, 3.8, 4.2, 5.0, 6.5, 7.8, 8.5, 9.2], smooth: true }]}
              />
            </CardContent>
          </Card>
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Regional Benchmark</CardTitle>
              </CardHeader>
              <CardContent>
                <BarChart 
                  title=""
                  horizontal
                  xAxisData={['Your Portfolio', 'Regional Avg']}
                  series={[{ name: 'Realization %', data: [75, 42] }]}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Assigned Officers</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm">
                      JD
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Jane Doe</p>
                      <p className="text-xs text-slate-500">Monitoring Officer</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon"><MessageSquare className="h-4 w-4" /></Button>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 font-bold text-sm">
                      RM
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Robert Mwangi</p>
                      <p className="text-xs text-slate-500">Sector Officer</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon"><MessageSquare className="h-4 w-4" /></Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Sidebar - Actionable Items */}
        <div className="space-y-6">
          {/* Action Required */}
          <Card className="border-amber-200 bg-amber-50/50 dark:border-amber-900 dark:bg-amber-950/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-amber-500" /> Action Required
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="bg-white dark:bg-slate-900 p-3 rounded-lg border border-amber-100 dark:border-amber-900 shadow-sm">
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-100">Environmental Permit Renewal</p>
                    <Badge variant="outline" className="text-amber-600 border-amber-200">Due in 14 days</Badge>
                  </div>
                  <p className="text-xs text-slate-500 mb-3">Project: Mwanza Agro-Processing Plant</p>
                  <Button size="sm" className="w-full" variant="outline">Start Renewal</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Notices */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Bell className="h-5 w-5 text-slate-500" /> Latest Notices
                </CardTitle>
                <Link to="/investor/messages" className="text-xs text-blue-600 hover:underline">View All</Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="group cursor-pointer">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">New Tax Incentives Circular</p>
                    <span className="text-xs text-slate-400">Today</span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">The Ministry has released an updated circular regarding corporate tax incentives for the manufacturing sector.</p>
                </div>
                <div className="group cursor-pointer pt-3 border-t border-slate-100">
                  <div className="flex justify-between items-start mb-1">
                    <p className="text-sm font-medium text-slate-900 group-hover:text-blue-600 transition-colors">Scheduled System Maintenance</p>
                    <span className="text-xs text-slate-400">Yesterday</span>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2">The portal will be offline for maintenance on Saturday from 2:00 AM to 4:00 AM EAT.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Monitoring */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <FileText className="h-5 w-5 text-slate-500" /> Recent Monitoring
                </CardTitle>
                <Link to="/investor/compliance" className="text-xs text-blue-600 hover:underline">View Log</Link>
              </div>
            </CardHeader>
            <CardContent>
               <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-slate-100 rounded-md shrink-0">
                    <Clock className="h-4 w-4 text-slate-500" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Q3 Site Visit Report Published</p>
                    <p className="text-xs text-slate-500">Mwanza Agro-Processing Plant</p>
                    <p className="text-xs text-slate-400 mt-1">Oct 15, 2026</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
