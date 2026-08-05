import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link, Zap, Globe, AlertTriangle, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const INTEGRATIONS = [
  { id: "teiw", name: "TEIW Gateway", status: "Connected", latency: "45ms", icon: Globe, color: "text-blue-500" },
  { id: "gepg", name: "GEPG Payment", status: "Timeout", latency: ">5000ms", icon: Zap, color: "text-yellow-500" },
  { id: "erp", name: "Internal ERP", status: "Connected", latency: "12ms", icon: ShieldCheck, color: "text-green-500" },
  { id: "sms", name: "SMS Gateway", status: "Error", latency: "N/A", icon: AlertTriangle, color: "text-red-500" },
];

export const IntegrationSandbox = () => {
  const [selectedService, setSelectedService] = useState(INTEGRATIONS[0]);
  const [responseState, setResponseState] = useState<'Success' | 'Timeout' | 'Error'>('Success');

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Integration Sandbox</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Simulate external service endpoints with mock responses, timeouts, and errors.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1 space-y-4">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
                <Link className="w-5 h-5 mr-2 text-cyan-500" />
                Services
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {INTEGRATIONS.map((service) => (
                  <div 
                    key={service.id} 
                    onClick={() => setSelectedService(service)}
                    className={`p-3 border rounded-lg cursor-pointer flex justify-between items-center transition-colors ${selectedService.id === service.id ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-950/30' : 'border-slate-200 dark:border-slate-800 hover:border-cyan-200'}`}
                  >
                    <div className="flex items-center">
                      <service.icon className={`w-4 h-4 mr-2 ${service.color}`} />
                      <span className={`font-medium ${selectedService.id === service.id ? 'text-cyan-700 dark:text-cyan-400' : 'text-slate-700 dark:text-slate-300'}`}>{service.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-4">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center justify-between">
                <div className="flex items-center">
                  <selectedService.icon className={`w-5 h-5 mr-2 ${selectedService.color}`} />
                  {selectedService.name} Configuration
                </div>
                <Badge variant="outline" className="font-mono">{selectedService.latency}</Badge>
              </CardTitle>
              <CardDescription>Configure how this service responds in the development environment.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-medium text-slate-800 dark:text-slate-200 mb-3">Mock Response Behavior</h4>
                <div className="flex space-x-2">
                  <Button 
                    variant={responseState === 'Success' ? 'default' : 'outline'}
                    className={responseState === 'Success' ? 'bg-green-600 hover:bg-green-700' : 'border-slate-300 dark:border-slate-700'}
                    onClick={() => setResponseState('Success')}
                  >
                    Always Succeed (200 OK)
                  </Button>
                  <Button 
                    variant={responseState === 'Timeout' ? 'default' : 'outline'}
                    className={responseState === 'Timeout' ? 'bg-yellow-600 hover:bg-yellow-700' : 'border-slate-300 dark:border-slate-700'}
                    onClick={() => setResponseState('Timeout')}
                  >
                    Simulate Timeout (504)
                  </Button>
                  <Button 
                    variant={responseState === 'Error' ? 'default' : 'outline'}
                    className={responseState === 'Error' ? 'bg-red-600 hover:bg-red-700' : 'border-slate-300 dark:border-slate-700'}
                    onClick={() => setResponseState('Error')}
                  >
                    Simulate Error (500)
                  </Button>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-slate-800 dark:text-slate-200 mb-2">Test Request</h4>
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 rounded-lg flex justify-between items-center">
                   <code className="text-sm text-slate-600 dark:text-slate-400 font-mono">POST /api/v1/integrations/{selectedService.id}/sync</code>
                   <Button className="bg-cyan-600 hover:bg-cyan-700 text-white">Send Ping</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
