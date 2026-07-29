import { useFeatureFlags, FeatureFlags } from "../../contexts/FeatureFlagsContext";
import { Switch } from "@/components/ui/switch";

export const FeatureFlagsManager = () => {
  const { flags, setFlag, resetFlags } = useFeatureFlags();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">Feature Flags</h1>
          <p>Toggle features on and off for testing. Persists locally.</p>
        </div>
        <button onClick={resetFlags} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded hover:bg-slate-700">
          Reset Flags
        </button>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(flags).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg">
            <span className="capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
            <Switch checked={value} onCheckedChange={(c: boolean) => setFlag(key as keyof FeatureFlags, c)} />
          </div>
        ))}
      </div>
    </div>
  );
};
