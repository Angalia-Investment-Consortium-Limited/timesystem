import React, { useState, useEffect } from 'react';
import { analyticsEngine, AnalyticsFilters } from "../../services/analytics/analyticsEngine";
import { LineChart } from "../../components/charts/LineChart";
import { BarChart } from "../../components/charts/BarChart";
import { PieChart } from "../../components/charts/PieChart";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useMasterData } from "../../hooks/useMasterData";
import { MapChart } from "../../components/charts/MapChart";

export const NationalAnalyticsCenter = () => {
  const [filters, setFilters] = useState<AnalyticsFilters>({});
  const { items: regions } = useMasterData('regions');
  const { items: sectors } = useMasterData('sectors');
  
  const [overview, setOverview] = useState<any>(null);
  const [regionPerformance, setRegionPerformance] = useState<any[]>([]);
  const [sectorPerformance, setSectorPerformance] = useState<any[]>([]);
  const [trends, setTrends] = useState<any[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const ov = await analyticsEngine.getNationalOverview(filters);
      setOverview(ov);
      
      const rp = await analyticsEngine.getPerformanceByRegion(filters);
      setRegionPerformance(rp);
      
      const sp = await analyticsEngine.getPerformanceBySector(filters);
      setSectorPerformance(sp);
      
      const tr = await analyticsEngine.getHistoricalTrends('monthly', filters);
      setTrends(tr);
    };
    loadData();
  }, [filters]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">National Analytics Center</h1>
        <p className="text-slate-500 mt-2">Advanced filtering and visualization of investment data.</p>
      </div>

      <div className="flex flex-wrap gap-4 p-4 bg-white rounded-xl border border-slate-200">
        <Select onValueChange={(val: string) => setFilters((f: any) => ({ ...f, regionId: val === 'all' ? undefined : val }))}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Regions" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Regions</SelectItem>
            {regions?.map((r: any) => <SelectItem key={r.id} value={r.id!}>{r.name}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select onValueChange={(val: string) => setFilters((f: any) => ({ ...f, sectorId: val === 'all' ? undefined : val }))}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Sectors" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sectors</SelectItem>
            {sectors?.map((s: any) => <SelectItem key={s.id} value={s.id!}>{s.name}</SelectItem>)}
          </SelectContent>
        </Select>
        
        <Select onValueChange={(val: string) => setFilters((f: any) => ({ ...f, year: val === 'all' ? undefined : parseInt(val) }))}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Years" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Years</SelectItem>
            <SelectItem value="2026">2026</SelectItem>
            <SelectItem value="2025">2025</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {overview && (
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Total Projects</CardTitle></CardHeader>
            <CardContent><div className="text-2xl font-bold">{overview.projectCount}</div></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Realization %</CardTitle></CardHeader>
            <CardContent><div className="text-2xl font-bold text-emerald-600">{overview.realizationPercentage.toFixed(1)}%</div></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Jobs Created</CardTitle></CardHeader>
            <CardContent><div className="text-2xl font-bold text-blue-600">{overview.totalEmployment}</div></CardContent>
          </Card>
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-medium">Delayed Projects</CardTitle></CardHeader>
            <CardContent><div className="text-2xl font-bold text-red-600">{overview.delayedProjectsCount}</div></CardContent>
          </Card>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="col-span-2">
          <LineChart 
            title="Investment Realization Trends" 
            xAxisData={trends.map(t => t.period)} 
            series={[
              { name: 'Capital Invested', data: trends.map(t => t.capitalInvested), smooth: true, areaStyle: true }
            ]} 
          />
        </div>
        <div>
          <PieChart 
            title="Sector Distribution" 
            donut 
            data={sectorPerformance.map(sp => ({ name: sp.sectorName, value: sp.projectCount }))} 
          />
        </div>
      </div>
      
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <BarChart 
            title="Regional Performance (Realization)" 
            horizontal 
            xAxisData={regionPerformance.map(rp => rp.regionName)}
            series={[
              { name: 'Realization', data: regionPerformance.map(rp => rp.realization) }
            ]}
          />
        </div>
        <div>
          <MapChart 
            title="Investment Heat Map" 
            data={regionPerformance.map(rp => ({ name: rp.regionName, value: rp.projectCount }))} 
          />
        </div>
      </div>
    </div>
  );
};
