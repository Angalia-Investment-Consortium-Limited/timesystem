import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Database, Plus } from "lucide-react";

export const DatabaseSeeder = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Database Seeder</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Generate arbitrary quantities of mock data for stress testing.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Database className="w-5 h-5 mr-2 text-blue-500" />
              Bulk Generation
            </CardTitle>
            <CardDescription>Select collection and specify the number of records to create.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Target Collection</label>
              <select className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded p-2 text-sm">
                <option>Projects</option>
                <option>Investors</option>
                <option>Monitoring Records</option>
                <option>Notifications</option>
                <option>Audit Logs</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Quantity (1 - 1000)</label>
              <Input type="number" defaultValue={100} className="bg-slate-50 dark:bg-slate-950" />
            </div>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="w-4 h-4 mr-2" /> Seed Database
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
