import { useState } from "react";
import { Route, Search, Shield, Globe, Terminal, Lock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const MOCK_ROUTES = [
  { path: "/", component: "LandingPage", type: "public", layout: "None", description: "Public marketing landing page." },
  { path: "/login/internal", component: "LoginPage", type: "public", layout: "AuthLayout", description: "Login for administrators and officers." },
  { path: "/login/investor", component: "LoginPage", type: "public", layout: "AuthLayout", description: "Login for investors." },
  { path: "/admin/dashboard", component: "Dashboard", type: "protected", layout: "InternalLayout", description: "Main overview for internal users." },
  { path: "/admin/investors", component: "InvestorDirectory", type: "protected", layout: "InternalLayout", description: "Manage all investors." },
  { path: "/admin/projects", component: "ProjectDirectory", type: "protected", layout: "InternalLayout", description: "Manage all projects." },
  { path: "/admin/master-data/*", component: "MasterDataModule", type: "protected", layout: "InternalLayout", description: "Manage Regions and Sectors." },
  { path: "/investor/dashboard", component: "InvestorDashboard", type: "protected", layout: "InvestorLayout", description: "Overview for a specific investor." },
  { path: "/investor/projects", component: "InvestorProjects", type: "protected", layout: "InvestorLayout", description: "Projects belonging to the investor." },
  { path: "/dev/*", component: "DeveloperConsole", type: "dev_only", layout: "DeveloperLayout", description: "Hidden developer tools." },
  { path: "*", component: "NotFoundPage", type: "public", layout: "None", description: "404 Error page." },
];

export const RouteInspector = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState<string>("all");

  const filteredRoutes = MOCK_ROUTES.filter(route => {
    const matchesSearch = 
      route.path.toLowerCase().includes(searchTerm.toLowerCase()) || 
      route.component.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === "all" || route.type === filterType;

    return matchesSearch && matchesType;
  });

  const getBadgeIcon = (type: string) => {
    switch(type) {
      case "public": return <Globe className="w-3 h-3 mr-1" />;
      case "protected": return <Lock className="w-3 h-3 mr-1" />;
      case "dev_only": return <Terminal className="w-3 h-3 mr-1" />;
      default: return <Shield className="w-3 h-3 mr-1" />;
    }
  };

  const getBadgeColor = (type: string) => {
    switch(type) {
      case "public": return "text-green-400 bg-green-950/30 border-green-900";
      case "protected": return "text-purple-400 bg-purple-950/30 border-purple-900";
      case "dev_only": return "text-cyan-600 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-950/30 border-cyan-900";
      default: return "text-slate-400 dark:text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700";
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Route Inspector</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">Discover all application routes, layouts, and access requirements.</p>
      </div>

      <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
        <CardHeader>
          <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
            <Route className="w-5 h-5 mr-2 text-cyan-600 dark:text-cyan-400" />
            Application Routes
          </CardTitle>
          <CardDescription>A complete map of your React Router configuration.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
              <Input 
                type="text"
                placeholder="Search by path or component..."
                className="pl-9 bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-200"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className={`border-slate-300 dark:border-slate-700 ${filterType === 'all' ? 'bg-slate-700 text-white' : 'bg-slate-100 dark:bg-slate-800'}`}
                onClick={() => setFilterType('all')}
              >
                All
              </Button>
              <Button 
                variant="outline" 
                className={`border-slate-300 dark:border-slate-700 ${filterType === 'public' ? 'bg-green-900/50 text-green-400' : 'bg-slate-100 dark:bg-slate-800'}`}
                onClick={() => setFilterType('public')}
              >
                Public
              </Button>
              <Button 
                variant="outline" 
                className={`border-slate-300 dark:border-slate-700 ${filterType === 'protected' ? 'bg-purple-900/50 text-purple-400' : 'bg-slate-100 dark:bg-slate-800'}`}
                onClick={() => setFilterType('protected')}
              >
                Protected
              </Button>
              <Button 
                variant="outline" 
                className={`border-slate-300 dark:border-slate-700 ${filterType === 'dev_only' ? 'bg-cyan-200 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-400' : 'bg-slate-100 dark:bg-slate-800'}`}
                onClick={() => setFilterType('dev_only')}
              >
                Dev Only
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-md border border-slate-200 dark:border-slate-800">
            <table className="w-full text-left text-sm text-slate-800 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 dark:text-slate-400 text-xs uppercase font-semibold">
                <tr>
                  <th className="px-4 py-3">Path</th>
                  <th className="px-4 py-3">Component</th>
                  <th className="px-4 py-3">Layout</th>
                  <th className="px-4 py-3">Access</th>
                  <th className="px-4 py-3">Description</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {filteredRoutes.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-400 dark:text-slate-500">
                      No routes found matching your criteria.
                    </td>
                  </tr>
                ) : (
                  filteredRoutes.map((route, idx) => (
                    <tr key={idx} className="hover:bg-slate-100 dark:bg-slate-800/50 transition-colors">
                      <td className="px-4 py-4 font-mono text-cyan-700 dark:text-cyan-300 font-medium">{route.path}</td>
                      <td className="px-4 py-4 font-mono text-xs">{route.component}</td>
                      <td className="px-4 py-4 text-slate-400 dark:text-slate-500 dark:text-slate-400">{route.layout}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center px-2 py-1 rounded text-xs border ${getBadgeColor(route.type)}`}>
                          {getBadgeIcon(route.type)}
                          <span className="capitalize">{route.type.replace('_', ' ')}</span>
                        </span>
                      </td>
                      <td className="px-4 py-4 text-slate-400 dark:text-slate-500 dark:text-slate-400 text-xs">{route.description}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
