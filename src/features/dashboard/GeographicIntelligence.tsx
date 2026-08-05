import React, { useState, useEffect } from 'react';
import { MapChart } from "../../components/charts/MapChart";
import { analyticsEngine } from "../../services/analytics/analyticsEngine";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export const GeographicIntelligence = () => {
  const [regionPerformance, setRegionPerformance] = useState<any[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const rp = await analyticsEngine.getPerformanceByRegion();
      setRegionPerformance(rp);
    };
    loadData();
  }, []);

  const handleRegionClick = (regionName: string) => {
    setSelectedRegion(regionName);
  };

  const selectedData = selectedRegion 
    ? regionPerformance.find(rp => rp.regionName === selectedRegion) 
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Geographic Intelligence</h1>
        <p className="text-slate-500 mt-2">Interactive GIS mapping of investments.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <MapChart 
            title="Tanzania Regional Distribution"
            data={regionPerformance.map(rp => ({ name: rp.regionName, value: rp.projectCount }))}
            onRegionClick={handleRegionClick}
          />
        </div>
        
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Regional Focus</CardTitle>
            </CardHeader>
            <CardContent>
              {selectedRegion ? (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-800">{selectedRegion}</h3>
                  {selectedData ? (
                    <div className="space-y-2">
                      <div className="flex justify-between border-b pb-1">
                        <span className="text-slate-500">Active Projects</span>
                        <span className="font-bold">{selectedData.projectCount}</span>
                      </div>
                      <div className="flex justify-between border-b pb-1">
                        <span className="text-slate-500">Total Commitment</span>
                        <span className="font-bold text-blue-600">
                          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(selectedData.commitment)}
                        </span>
                      </div>
                      <div className="flex justify-between border-b pb-1">
                        <span className="text-slate-500">Realization</span>
                        <span className="font-bold text-emerald-600">
                          {selectedData.realizationPercentage.toFixed(1)}%
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">Employment</span>
                        <span className="font-bold">{selectedData.employment}</span>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500">No data available for this region.</p>
                  )}
                </div>
              ) : (
                <div className="h-32 flex items-center justify-center text-slate-400 text-sm text-center">
                  Select a region on the map to view detailed intelligence.
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
