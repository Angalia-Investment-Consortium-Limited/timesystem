import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useMasterData } from "../../hooks/useMasterData";
import { benchmarkEngine } from "../../services/analytics/benchmarkEngine";
import { Progress } from "@/components/ui/progress";

export const ExecutiveScorecards = () => {
  const [regionRanks, setRegionRanks] = useState<any[]>([]);
  const [sectorRanks, setSectorRanks] = useState<any[]>([]);
  
  useEffect(() => {
    const loadScorecards = async () => {
      const rr = await benchmarkEngine.getRegionRankings('realization');
      setRegionRanks(rr);
      
      const sr = await benchmarkEngine.getSectorRankings('employment');
      setSectorRanks(sr);
    };
    loadScorecards();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Executive Scorecards</h1>
        <p className="text-slate-500 mt-2">Rankings and performance evaluations based on KPI thresholds.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Top Performing Regions (Realization)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {regionRanks.slice(0, 5).map((r, i) => (
                <div key={r.regionId} className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${i === 0 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'}`}>
                    {r.rank}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium text-sm">{r.regionName}</span>
                      <span className="text-sm text-slate-500">{r.realizationPercentage.toFixed(1)}%</span>
                    </div>
                    <Progress value={r.realizationPercentage} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Sectors by Employment Generation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sectorRanks.slice(0, 5).map((s, i) => (
                <div key={s.sectorId} className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${i === 0 ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'}`}>
                    {s.rank}
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1">
                      <span className="font-medium text-sm">{s.sectorName}</span>
                      <span className="text-sm text-slate-500">{s.employment.toLocaleString()} jobs</span>
                    </div>
                    <Progress value={Math.min((s.employment / Math.max(...sectorRanks.map(x=>x.employment), 1)) * 100, 100)} className="h-2" />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
