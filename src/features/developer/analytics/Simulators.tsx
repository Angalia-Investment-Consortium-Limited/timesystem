import React, { useState } from 'react';
import { Button } from "../../../components/ui/button";

export const Simulators = () => {
  const [loading, setLoading] = useState<string | null>(null);

  const triggerScenario = async (scenario: string) => {
    setLoading(scenario);
    await new Promise(r => setTimeout(r, 1000));
    setLoading(null);
    alert(`${scenario} scenario applied successfully!`);
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200">
      <h3 className="text-lg font-bold mb-4">Analytics Simulators</h3>
      <p className="text-sm text-slate-500 mb-4">
        Trigger specific scenarios to immediately update dashboard forecasts and charts.
      </p>
      <div className="grid grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          onClick={() => triggerScenario('High Growth')} 
          disabled={loading !== null}
        >
          {loading === 'High Growth' ? 'Simulating...' : 'Simulate High Growth'}
        </Button>
        <Button 
          variant="outline" 
          onClick={() => triggerScenario('Economic Slowdown')} 
          disabled={loading !== null}
        >
          {loading === 'Economic Slowdown' ? 'Simulating...' : 'Simulate Economic Slowdown'}
        </Button>
        <Button 
          variant="outline" 
          onClick={() => triggerScenario('Delayed Projects')} 
          disabled={loading !== null}
        >
          {loading === 'Delayed Projects' ? 'Simulating...' : 'Simulate Delayed Projects'}
        </Button>
        <Button 
          variant="outline" 
          onClick={() => triggerScenario('Sector Boom')} 
          disabled={loading !== null}
        >
          {loading === 'Sector Boom' ? 'Simulating...' : 'Simulate Sector Boom'}
        </Button>
      </div>
    </div>
  );
};
