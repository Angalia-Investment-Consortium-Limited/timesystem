import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Integration } from "../../../types/enterprise";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link2, RefreshCw, AlertCircle, Settings2 } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export const IntegrationsDashboard = () => {
  const [integrations] = useState<Integration[]>([
    {
      id: "int_1",
      name: "Tanzania Revenue Authority (TRA)",
      provider: "Government API",
      status: "active",
      config: { endpoint: "https://api.tra.go.tz/v1" },
      lastSync: Date.now() - 1000 * 60 * 15,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDeleted: false
    },
    {
      id: "int_2",
      name: "BRELA Business Registration",
      provider: "Government API",
      status: "error",
      config: { endpoint: "https://ors.brela.go.tz/api" },
      lastSync: Date.now() - 1000 * 60 * 60 * 24,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDeleted: false
    },
    {
      id: "int_3",
      name: "SendGrid Email Service",
      provider: "Twilio",
      status: "active",
      config: { apiKey: "SG.xxxx..." },
      lastSync: Date.now() - 1000 * 60 * 2,
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDeleted: false
    },
    {
      id: "int_4",
      name: "NIDA Identity Verification",
      provider: "Government API",
      status: "inactive",
      config: {},
      createdAt: Date.now(),
      updatedAt: Date.now(),
      isDeleted: false
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-100 text-green-800";
      case "inactive": return "bg-slate-100 text-slate-800";
      case "error": return "bg-red-100 text-red-800";
      default: return "bg-slate-100 text-slate-800";
    }
  };

  return (
    <div className="max-w-6xl space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Integrations</h1>
          <p className="text-slate-500 mt-2">Manage connections to external systems, government APIs, and third-party services.</p>
        </div>
        <Button>
          <Link2 className="w-4 h-4 mr-2" /> Connect New Service
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {integrations.map((integration) => (
          <Card key={integration.id} className="flex flex-col">
            <CardHeader className="pb-4">
              <div className="flex justify-between items-start">
                <div className="p-2 bg-slate-100 rounded-lg">
                  <Link2 className="w-6 h-6 text-slate-600" />
                </div>
                <Badge className={getStatusColor(integration.status)}>
                  {integration.status}
                </Badge>
              </div>
              <div className="mt-4">
                <CardTitle className="text-lg">{integration.name}</CardTitle>
                <CardDescription className="mt-1">{integration.provider}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-1">
              {integration.status === 'error' && (
                <div className="flex items-start gap-2 p-3 bg-red-50 text-red-700 rounded-md text-sm mb-4">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>Authentication failed during last sync attempt. API key may be expired.</p>
                </div>
              )}
              
              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Last Sync:</span>
                  <span className="font-medium text-slate-900">
                    {integration.lastSync ? formatDistanceToNow(integration.lastSync, { addSuffix: true }) : 'Never'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Configured Keys:</span>
                  <span className="font-medium text-slate-900">{Object.keys(integration.config).length} items</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="pt-4 border-t border-slate-100 flex gap-2">
              <Button variant="outline" className="flex-1" disabled={integration.status === 'inactive'}>
                <RefreshCw className="w-4 h-4 mr-2" /> Sync Now
              </Button>
              <Button variant="ghost" size="icon">
                <Settings2 className="w-4 h-4 text-slate-500" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};
