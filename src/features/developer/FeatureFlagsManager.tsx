import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const MOCK_FLAGS = [
  { name: "advancedAnalytics", module: "Dashboard", version: "v1.3.0", dependencies: "None", status: "Enabled" },
  { name: "offlineMode", module: "Core", version: "v1.2.0", dependencies: "ServiceWorker", status: "Beta" },
  { name: "gepgIntegration", module: "Payments", version: "v1.4.0", dependencies: "TEIW", status: "Experimental" },
  { name: "legacyImporter", module: "Data", version: "v1.0.0", dependencies: "None", status: "Deprecated" },
  { name: "aiRiskScoring", module: "Risk", version: "v2.0.0", dependencies: "VertexAI", status: "Disabled" }
];

export const FeatureFlagsManager = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Feature Flags</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Manage rollout of features and experimental modules.</p>
        </div>
        <Button variant="outline" className="border-slate-300 dark:border-slate-700">
          Reset Flags
        </Button>
      </div>
      
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Feature Name</th>
              <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Module</th>
              <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Version</th>
              <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Dependencies</th>
              <th className="px-4 py-3 font-medium text-slate-700 dark:text-slate-300">Status</th>
              <th className="px-4 py-3 text-right font-medium text-slate-700 dark:text-slate-300">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
            {MOCK_FLAGS.map((flag, idx) => (
              <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-slate-100">{flag.name}</td>
                <td className="px-4 py-3 text-slate-500">{flag.module}</td>
                <td className="px-4 py-3 text-slate-500">{flag.version}</td>
                <td className="px-4 py-3 text-slate-500">{flag.dependencies}</td>
                <td className="px-4 py-3">
                  <Badge variant="outline" className={`
                    ${flag.status === 'Enabled' ? 'border-green-500 text-green-500 bg-green-50 dark:bg-green-950' : ''}
                    ${flag.status === 'Beta' ? 'border-blue-500 text-blue-500 bg-blue-50 dark:bg-blue-950' : ''}
                    ${flag.status === 'Experimental' ? 'border-purple-500 text-purple-500 bg-purple-50 dark:bg-purple-950' : ''}
                    ${flag.status === 'Disabled' ? 'border-slate-500 text-slate-500 bg-slate-50 dark:bg-slate-900' : ''}
                    ${flag.status === 'Deprecated' ? 'border-red-500 text-red-500 bg-red-50 dark:bg-red-950' : ''}
                  `}>
                    {flag.status}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-right">
                  <select className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 rounded px-2 py-1 text-sm">
                    <option>Enable</option>
                    <option>Disable</option>
                    <option>Beta</option>
                    <option>Experimental</option>
                    <option>Deprecated</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
