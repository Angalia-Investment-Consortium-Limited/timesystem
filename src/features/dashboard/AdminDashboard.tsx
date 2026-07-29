import { useMemo } from "react";
import { useInvestors } from "../../hooks/useInvestors";
import { useProjects } from "../../hooks/useProjects";
import { useMasterData } from "../../hooks/useMasterData";
import { Activity, Building2, FolderKanban, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export const AdminDashboard = () => {
  const { investors, isLoading: loadingInvestors } = useInvestors();
  const { projects, isLoading: loadingProjects } = useProjects();
  const { items: sectors } = useMasterData("sectors");

  const totalInvestors = investors?.length || 0;
  const totalProjects = projects?.length || 0;
  
  const totalCommitment = useMemo(() => {
    if (!projects) return 0;
    return projects.reduce((acc, p) => acc + (p.investmentCommitment || 0), 0);
  }, [projects]);

  const activeProjectsCount = useMemo(() => {
    if (!projects) return 0;
    return projects.filter(p => p.status === "active").length;
  }, [projects]);

  const recentInvestors = useMemo(() => {
    if (!investors) return [];
    return [...investors].sort((a, b) => {
      const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(a.createdAt || 0);
      const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(b.createdAt || 0);
      return dateB.getTime() - dateA.getTime();
    }).slice(0, 5);
  }, [investors]);

  if (loadingInvestors || loadingProjects) {
    return <div className="p-8 text-center text-slate-500">Loading dashboard data...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-2">Overview of TISEZA investments and performance metrics.</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Investors</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInvestors}</div>
            <p className="text-xs text-muted-foreground">Registered companies</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Projects</CardTitle>
            <FolderKanban className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalProjects}</div>
            <p className="text-xs text-muted-foreground">{activeProjectsCount} currently active</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Investment Vol.</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(totalCommitment)}
            </div>
            <p className="text-xs text-muted-foreground">Committed across all projects</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Recent Activity</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">Updates in last 7 days</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4">
          <CardHeader>
            <CardTitle>Recent Investors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentInvestors.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">No investors found.</p>
              ) : (
                recentInvestors.map(investor => (
                  <div key={investor.id} className="flex items-center">
                    <div className="ml-4 space-y-1">
                      <p className="text-sm font-medium leading-none">{investor.companyName}</p>
                      <p className="text-sm text-muted-foreground">
                        {investor.countryName} • {investor.sectorName}
                      </p>
                    </div>
                    <div className="ml-auto font-medium">
                      {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", notation: "compact" }).format(investor.investmentValue)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
        <Card className="col-span-3">
          <CardHeader>
            <CardTitle>Projects by Sector</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {sectors?.slice(0, 5).map(sector => {
                const count = projects?.filter(p => p.sectorId === sector.id).length || 0;
                const percentage = totalProjects > 0 ? (count / totalProjects) * 100 : 0;
                
                return (
                  <div key={sector.id} className="flex items-center">
                    <div className="w-[120px] text-sm text-muted-foreground truncate" title={sector.name}>
                      {sector.name}
                    </div>
                    <div className="ml-4 flex-1">
                      <Progress value={percentage} />
                    </div>
                    <div className="ml-4 w-8 text-right text-sm font-medium">{count}</div>
                  </div>
                );
              })}
              {(!sectors || sectors.length === 0) && (
                <p className="text-sm text-muted-foreground text-center py-4">No sector data available.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
