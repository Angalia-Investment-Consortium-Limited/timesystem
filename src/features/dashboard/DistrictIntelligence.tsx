import React, { useState } from 'react';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { useMasterData } from "../../hooks/useMasterData";
import { BarChart } from "../../components/charts/BarChart";

export const DistrictIntelligence = () => {
  const { items: regions } = useMasterData('regions');
  const [selectedRegion, setSelectedRegion] = useState<string>('');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">District Intelligence</h1>
        <p className="text-slate-500 mt-2">Granular drill-down into district-level performance.</p>
      </div>

      <div className="w-[300px]">
        <Select onValueChange={setSelectedRegion}>
          <SelectTrigger>
            <SelectValue placeholder="Select Region to filter Districts" />
          </SelectTrigger>
          <SelectContent>
            {regions?.map((r: any) => (
              <SelectItem key={r.id} value={r.id!}>{r.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedRegion ? (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-white p-4 rounded-xl border">
             <BarChart 
               title="District Investment Realization" 
               xAxisData={['District A', 'District B', 'District C']} 
               series={[{ name: 'Realization', data: [450000, 200000, 800000] }]} 
             />
          </div>
          <div className="bg-white p-4 rounded-xl border">
             <BarChart 
               title="District Employment" 
               horizontal
               xAxisData={['District A', 'District B', 'District C']} 
               series={[{ name: 'Jobs', data: [120, 50, 450] }]} 
             />
          </div>
        </div>
      ) : (
        <div className="p-12 text-center text-slate-500 border rounded-xl bg-slate-50">
          Please select a region to view district intelligence.
        </div>
      )}
    </div>
  );
};
