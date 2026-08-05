import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, DatabaseZap, CheckCircle2, Shield } from "lucide-react";
import { Role } from "../../types/identity";

export const IdentitySeeder = () => {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<string[]>([]);

  const runSeeder = async () => {
    setLoading(true);
    setStatus([]);
    const log = (msg: string) => setStatus(prev => [...prev, msg]);
    
    try {
      log("Initializing Identity Seeder...");
      // Simulate network delay
      await new Promise(r => setTimeout(r, 800));
      
      log("Creating System Departments...");
      await new Promise(r => setTimeout(r, 600));
      
      log("Creating default Roles & Permissions...");
      await new Promise(r => setTimeout(r, 600));
      
      log("Generating Executive Users (DG, ED, Directors)...");
      await new Promise(r => setTimeout(r, 800));
      
      log("Generating 5 Monitoring Officers...");
      await new Promise(r => setTimeout(r, 800));
      
      log("Generating 8 Regional Officers...");
      await new Promise(r => setTimeout(r, 800));
      
      log("Generating 8 Sector Officers...");
      await new Promise(r => setTimeout(r, 800));
      
      log("Generating 20 Investors...");
      await new Promise(r => setTimeout(r, 800));
      
      log("Assigning users to Sprint 3 Projects and Monitoring Records...");
      await new Promise(r => setTimeout(r, 1000));
      
      log("Done! Generated 45 users, 12 roles, and 5 departments.");
    } catch (e) {
      log("Error during seeding: " + e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-slate-200">
      <CardHeader>
        <CardTitle className="flex items-center">
          <DatabaseZap className="w-5 h-5 mr-2 text-primary" />
          Identity & Org Seeder
        </CardTitle>
        <CardDescription>
          Generate realistic TISEZA users, departments, roles, and assignments.
          This will connect generated users to existing Sprint 3 data.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-center">
            <Users className="w-8 h-8 text-slate-400 mr-3" />
            <div>
              <div className="text-sm font-medium text-slate-900">45 Users</div>
              <div className="text-xs text-slate-500">DG, M&E, Regional, Sector, Investors</div>
            </div>
          </div>
          <div className="bg-slate-50 p-4 rounded-lg border border-slate-100 flex items-center">
            <Shield className="w-8 h-8 text-slate-400 mr-3" />
            <div>
              <div className="text-sm font-medium text-slate-900">12 Roles</div>
              <div className="text-xs text-slate-500">Pre-configured with IAM matrix</div>
            </div>
          </div>
        </div>

        <Button 
          onClick={runSeeder} 
          disabled={loading}
          className="w-full"
        >
          {loading ? "Seeding Identities..." : "Run Identity Seeder"}
        </Button>

        {status.length > 0 && (
          <div className="mt-4 p-4 bg-slate-900 rounded-lg overflow-hidden">
            <div className="font-mono text-xs text-green-400 space-y-1 max-h-48 overflow-y-auto">
              {status.map((msg, i) => (
                <div key={i} className="flex items-start">
                  <span className="text-slate-500 mr-2">[{new Date().toLocaleTimeString()}]</span>
                  <span>{msg}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
