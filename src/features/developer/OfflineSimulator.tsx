import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Wifi, WifiOff, RefreshCw, ServerOff, Database, CheckCircle, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const OfflineSimulator = () => {
  const [simulatedOffline, setSimulatedOffline] = useState(false);
  const [queueCount, setQueueCount] = useState(0);
  const [conflicts, setConflicts] = useState(0);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Offline Simulator</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Test application behavior during network drops and sync conflicts.</p>
        </div>
        <div className="flex items-center space-x-2 bg-slate-100 dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
          <span className="text-sm font-medium">Network Status:</span>
          {simulatedOffline ? (
             <Badge variant="destructive" className="flex items-center"><WifiOff className="w-3 h-3 mr-1"/> Offline</Badge>
          ) : (
             <Badge className="bg-green-500 hover:bg-green-600 flex items-center"><Wifi className="w-3 h-3 mr-1"/> Online</Badge>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <ServerOff className="w-5 h-5 mr-2 text-slate-500" />
              Connection Controls
            </CardTitle>
            <CardDescription>Force network drops to test caching.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <Button 
                variant={simulatedOffline ? "default" : "destructive"} 
                className="w-full"
                onClick={() => setSimulatedOffline(!simulatedOffline)}
              >
                {simulatedOffline ? (
                  <><Wifi className="w-4 h-4 mr-2" /> Reconnect to Network</>
                ) : (
                  <><WifiOff className="w-4 h-4 mr-2" /> Force Disconnect</>
                )}
             </Button>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Database className="w-5 h-5 mr-2 text-cyan-500" />
              Mutation Queue
            </CardTitle>
            <CardDescription>Manage pending local writes.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center justify-between p-3 border border-slate-200 dark:border-slate-800 rounded-lg mb-4">
                <span className="font-medium text-slate-700 dark:text-slate-300">Pending Records:</span>
                <span className="text-2xl font-bold text-cyan-600 dark:text-cyan-400">{queueCount}</span>
             </div>
             
             <div className="grid grid-cols-2 gap-2">
               <Button variant="outline" className="border-slate-300 dark:border-slate-700" onClick={() => setQueueCount(c => c + 1)}>
                  Queue +1 Write
               </Button>
               <Button variant="outline" className="border-slate-300 dark:border-slate-700" onClick={() => setQueueCount(0)}>
                  Flush Queue
               </Button>
               <Button className="col-span-2 bg-cyan-600 hover:bg-cyan-700 text-white" disabled={queueCount === 0 || simulatedOffline} onClick={() => {
                 setTimeout(() => setQueueCount(0), 1000);
               }}>
                  <RefreshCw className="w-4 h-4 mr-2" /> Replay Sync to Server
               </Button>
             </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <AlertTriangle className="w-5 h-5 mr-2 text-yellow-500" />
              Conflict Resolution
            </CardTitle>
            <CardDescription>Simulate version conflicts during sync replays.</CardDescription>
          </CardHeader>
          <CardContent>
             <div className="flex items-center justify-between p-4 border border-slate-200 dark:border-slate-800 rounded-lg mb-4">
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-200">Active Conflicts</h4>
                  <p className="text-sm text-slate-500">Records modified on server while offline.</p>
                </div>
                <span className="text-3xl font-bold text-yellow-500">{conflicts}</span>
             </div>

             <div className="flex space-x-2">
                <Button variant="outline" className="border-slate-300 dark:border-slate-700" onClick={() => setConflicts(c => c + 1)}>
                  Inject Sync Conflict
                </Button>
                <Button variant="outline" className="border-slate-300 dark:border-slate-700 text-green-600 hover:text-green-700" disabled={conflicts === 0} onClick={() => setConflicts(c => Math.max(0, c - 1))}>
                  <CheckCircle className="w-4 h-4 mr-2" /> Auto-Resolve Latest
                </Button>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
