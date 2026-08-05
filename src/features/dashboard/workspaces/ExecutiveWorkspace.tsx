import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, TrendingUp, Users, Activity, FileText } from "lucide-react";

export const ExecutiveWorkspace = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">National Executive Dashboard</h1>
        <p className="text-slate-500 mt-2">High-level strategic overview of TISEZA operations and KPIs.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Total Investments</CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">$4.2B</div>
            <p className="text-xs text-green-500 font-medium mt-1">+12% from last quarter</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Active Projects</CardTitle>
            <Activity className="h-4 w-4 text-cyan-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">142</div>
            <p className="text-xs text-slate-500 mt-1">Across 8 sectors</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Registered Investors</CardTitle>
            <Users className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">89</div>
            <p className="text-xs text-green-500 font-medium mt-1">+3 this week</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Strategic Reports</CardTitle>
            <FileText className="h-4 w-4 text-amber-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">12</div>
            <p className="text-xs text-amber-600 font-medium mt-1">2 require review</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-primary" />
              Investment by Sector
            </CardTitle>
          </CardHeader>
          <CardContent className="h-64 flex items-center justify-center bg-slate-50 border-t border-slate-100">
            <span className="text-slate-400">Chart Placeholder</span>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="w-5 h-5 mr-2 text-cyan-600" />
              Recent Executive Alerts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-start border-b border-slate-100 pb-3">
              <div>
                <p className="text-sm font-medium text-slate-900">Project Alpha requires intervention</p>
                <p className="text-xs text-slate-500">Delayed by 3 months. Risk level upgraded to High.</p>
              </div>
              <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full font-medium">Critical</span>
            </div>
            <div className="flex justify-between items-start pb-3">
              <div>
                <p className="text-sm font-medium text-slate-900">Q3 Performance Report Ready</p>
                <p className="text-xs text-slate-500">Drafted by M&E Directorate for review.</p>
              </div>
              <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-medium">Info</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
