import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FeatureFlag } from "../../../types/enterprise";
import { Switch } from "@/components/ui/switch";
import { Power, PowerOff, ShieldAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const FeatureManagement = () => {
  const [features, setFeatures] = useState<FeatureFlag[]>([
    {
      id: "ff_1",
      key: "enable_advanced_gis",
      name: "Advanced GIS Mapping",
      description: "Enable satellite overlays and custom boundary drawing in the GIS module.",
      isEnabled: true,
      environments: ["production", "staging", "development"],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDeleted: false
    },
    {
      id: "ff_2",
      key: "enable_investor_portal_v2",
      name: "Investor Portal V2",
      description: "Roll out the new React-based investor portal with real-time chat support.",
      isEnabled: false,
      environments: ["staging", "development"],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDeleted: false
    },
    {
      id: "ff_3",
      key: "enable_ai_insights",
      name: "AI Investment Insights",
      description: "Use machine learning to predict project success rates and highlight risks.",
      isEnabled: true,
      environments: ["development"],
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDeleted: false
    }
  ]);

  const toggleFeature = (id: string) => {
    setFeatures(features.map(f => f.id === id ? { ...f, isEnabled: !f.isEnabled } : f));
  };

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Feature Management</h1>
        <p className="text-slate-500 mt-2">Safely toggle experimental features and control rollouts across environments.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Card key={feature.id} className={`transition-colors ${feature.isEnabled ? 'border-primary/50 bg-primary/5' : 'bg-slate-50/50 opacity-80'}`}>
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    {feature.isEnabled ? <Power className="w-4 h-4 text-primary" /> : <PowerOff className="w-4 h-4 text-slate-400" />}
                    {feature.name}
                  </CardTitle>
                  <p className="text-xs font-mono text-slate-400">{feature.key}</p>
                </div>
                <Switch 
                  checked={feature.isEnabled} 
                  onCheckedChange={() => toggleFeature(feature.id)} 
                />
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600 mb-4 h-10 line-clamp-2">
                {feature.description}
              </p>
              
              <div className="space-y-3">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wider">Active Environments</div>
                <div className="flex flex-wrap gap-1.5">
                  {["production", "staging", "development"].map(env => (
                    <Badge 
                      key={env} 
                      variant="outline" 
                      className={`text-xs ${feature.environments.includes(env) ? (
                        env === 'production' ? 'bg-red-50 text-red-700 border-red-200' :
                        env === 'staging' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                        'bg-green-50 text-green-700 border-green-200'
                      ) : 'bg-slate-50 text-slate-300 border-slate-200'}`}
                    >
                      {env}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3">
        <ShieldAlert className="w-5 h-5 text-yellow-600 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-semibold text-yellow-800">Use Caution in Production</h4>
          <p className="text-sm text-yellow-700 mt-1">
            Enabling unstable features in the production environment may cause data corruption or unexpected behavior for users. Always test thoroughly in staging first.
          </p>
        </div>
      </div>
    </div>
  );
};
