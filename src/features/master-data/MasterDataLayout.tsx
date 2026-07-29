import { Outlet, NavLink, useLocation } from "react-router-dom";
import { MasterDataCollection } from "../../services/repositories/masterDataRepository";

const masterDataTabs: { name: string; path: MasterDataCollection }[] = [
  { name: "Regions", path: "regions" },
  { name: "Districts", path: "districts" },
  { name: "Sectors", path: "sectors" },
  { name: "Investment Types", path: "investmentTypes" },
  { name: "Project Statuses", path: "statuses" },
  { name: "Countries", path: "countries" },
  { name: "Currencies", path: "currencies" },
  { name: "Investment Stages", path: "investmentStages" },
  { name: "Project Categories", path: "projectCategories" },
  { name: "Risk Levels", path: "riskLevels" },
  { name: "Priority Levels", path: "priorityLevels" },
];

export const MasterDataLayout = () => {
  const location = useLocation();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Master Data Management</h1>
        <p className="text-slate-500 mt-2">Manage the foundational data used across the TIME System.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <aside className="w-full md:w-64 flex-shrink-0">
          <nav className="flex space-x-2 md:flex-col md:space-x-0 md:space-y-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {masterDataTabs.map((tab) => {
              const isActive = location.pathname.includes(`/admin/master-data/${tab.path}`);
              return (
                <NavLink
                  key={tab.path}
                  to={`/admin/master-data/${tab.path}`}
                  className={`px-3 py-2 text-sm font-medium rounded-md whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {tab.name}
                </NavLink>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 bg-white p-6 rounded-xl border border-slate-200 shadow-sm min-h-[500px]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
