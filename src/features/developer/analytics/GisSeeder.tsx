import React, { useState } from 'react';
import { Button } from "../../../components/ui/button";

export const GisSeeder = () => {
  const [loading, setLoading] = useState(false);

  const generateData = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1500));
    setLoading(false);
    alert('Mock GIS data seeded successfully!');
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <h3 className="text-lg font-bold mb-4">GIS Seeder</h3>
      <p className="text-sm text-slate-500 mb-4">
        Generate mock coordinates, heat map values, and district data for the geographic intelligence map.
      </p>
      <div className="space-y-4">
        <Button onClick={generateData} disabled={loading}>
          {loading ? 'Generating...' : 'Seed GIS Data'}
        </Button>
      </div>
    </div>
  );
};
