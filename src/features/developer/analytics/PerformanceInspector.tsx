import React from 'react';

export const PerformanceInspector = () => {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <h3 className="text-lg font-bold mb-4">Performance Inspector</h3>
      <p className="text-sm text-slate-500 mb-4">
        Debug panel for KPI Calculations and GIS Layer Performance.
      </p>
      <div className="space-y-2 font-mono text-sm">
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span>National Overview Calculation</span>
          <span className="text-green-500 font-bold">12ms</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span>Sector Ranking Aggregation</span>
          <span className="text-green-500 font-bold">18ms</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span>GIS Map Render</span>
          <span className="text-amber-500 font-bold">45ms</span>
        </div>
        <div className="p-3 bg-slate-50 rounded-lg flex justify-between">
          <span>Forecast Engine</span>
          <span className="text-green-500 font-bold">8ms</span>
        </div>
      </div>
    </div>
  );
};
