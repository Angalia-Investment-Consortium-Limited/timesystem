import React, { useState, useEffect } from 'react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useMasterData } from "../../hooks/useMasterData";
import { benchmarkEngine } from "../../services/analytics/benchmarkEngine";
import { BarChart } from "../../components/charts/BarChart";

export const Benchmarking = () => {
  const { items: regions } = useMasterData('regions');
  const [regionA, setRegionA] = useState<string>('');
  const [regionB, setRegionB] = useState<string>('');
  const [comparison, setComparison] = useState<any>(null);

  useEffect(() => {
    const compare = async () => {
      if (regionA && regionB) {
        const aName = regions?.find((r: any) => r.id === regionA)?.name || 'Region A';
        const bName = regions?.find((r: any) => r.id === regionB)?.name || 'Region B';
        const comp = await benchmarkEngine.compare({ regionId: regionA }, { regionId: regionB }, aName, bName);
        setComparison(comp);
      }
    };
    compare();
  }, [regionA, regionB, regions]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Benchmarking</h1>
        <p className="text-slate-500 mt-2">Side-by-side performance comparisons.</p>
      </div>

      <div className="flex gap-4 p-4 bg-white rounded-xl border items-center">
        <Select onValueChange={setRegionA}>
          <SelectTrigger className="w-[200px]"><SelectValue placeholder="Select First Region" /></SelectTrigger>
          <SelectContent>
            {regions?.map((r: any) => <SelectItem key={r.id} value={r.id!}>{r.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <span className="font-bold text-slate-400">VS</span>
        <Select onValueChange={setRegionB}>
          <SelectTrigger className="w-[200px]"><SelectValue placeholder="Select Second Region" /></SelectTrigger>
          <SelectContent>
            {regions?.map((r: any) => <SelectItem key={r.id} value={r.id!}>{r.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>


      {comparison ? (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white p-4 rounded-xl border">
            <BarChart 
              title="Investment Commitment Comparison"
              xAxisData={[comparison.entityA.label, comparison.entityB.label]}
              series={[
                { name: 'Commitment', data: [comparison.entityA.totalCommitment, comparison.entityB.totalCommitment] }
              ]}
            />
          </div>
          <div className="bg-white p-4 rounded-xl border">
            <BarChart 
              title="Realization % Comparison"
              xAxisData={[comparison.entityA.label, comparison.entityB.label]}
              series={[
                { name: 'Realization %', data: [comparison.entityA.realizationPercentage, comparison.entityB.realizationPercentage] }
              ]}
            />
          </div>
          <div className="bg-white p-4 rounded-xl border md:col-span-2">
            <BarChart 
              title="Employment Generated"
              horizontal
              xAxisData={[comparison.entityA.label, comparison.entityB.label]}
              series={[
                { name: 'Jobs', data: [comparison.entityA.totalEmployment, comparison.entityB.totalEmployment] }
              ]}
            />
          </div>
        </div>
      ) : (
        <div className="p-12 text-center text-slate-500 border rounded-xl bg-slate-50">
          Select two entities above to generate a side-by-side benchmark report.
        </div>
      )}
    </div>
  );
};
