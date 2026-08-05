import React from 'react';
import { BarChart } from "../../components/charts/BarChart";
import { useInvestors } from "../../hooks/useInvestors";

export const InvestorIntelligence = () => {
  const { investors, isLoading } = useInvestors();

  if (isLoading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Investor Intelligence</h1>
        <p className="text-slate-500 mt-2">Track performance, rankings, and trends of top investors.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="bg-white p-4 rounded-xl border">
           <BarChart 
             title="Top 5 Investors by Capital Realized" 
             horizontal
             xAxisData={investors?.slice(0, 5).map((i: any) => i.companyName) || []} 
             series={[{ name: 'Capital', data: [12000000, 8500000, 6200000, 4100000, 3900000] }]} // Mock data
           />
        </div>
        <div className="bg-white p-4 rounded-xl border">
           <BarChart 
             title="Top 5 Investors by Employment" 
             xAxisData={investors?.slice(0, 5).map((i: any) => i.companyName) || []} 
             series={[{ name: 'Jobs', data: [1500, 800, 450, 300, 250] }]} // Mock data
           />
        </div>
      </div>
    </div>
  );
};
