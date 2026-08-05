import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Map, AlertCircle, Building2, Calendar } from "lucide-react";
import { MapChart } from "../../../components/charts/MapChart";
import { LineChart } from "../../../components/charts/LineChart";

export const RegionalWorkspace = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Regional Dashboard</h1>
        <p className="text-slate-500 mt-2">Zone monitoring and regional investment performance.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Region Projects</CardTitle>
            <Map className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">34</div>
            <p className="text-xs text-slate-500 mt-1">Across 4 districts</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Delayed Projects</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">3</div>
            <p className="text-xs text-red-600 mt-1">Requires follow-up</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">New Investors</CardTitle>
            <Building2 className="h-4 w-4 text-cyan-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">2</div>
            <p className="text-xs text-slate-500 mt-1">Registered this month</p>
          </CardContent>
        </Card>
        <Card className="border-slate-200">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-500">Planned Visits</CardTitle>
            <Calendar className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">6</div>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <MapChart title="Regional Hotspots" height={400} />
        <LineChart 
          title="Monitoring Trends"
          xAxisData={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']}
          series={[{ name: 'Visits', data: [12, 18, 15, 22, 28, 25] }]}
          height={400}
        />
      </div>
    </div>
  );
};
