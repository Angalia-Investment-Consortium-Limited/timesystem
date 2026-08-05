import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { SettingsProvider } from "./contexts/SettingsContext";
import { FeatureFlagsProvider } from "./contexts/FeatureFlagsContext";
import { NotificationProvider } from "./contexts/NotificationContext";
import { GlobalErrorBoundary } from "./components/layout/GlobalErrorBoundary";
import { DeveloperRoute } from "./components/layout/DeveloperRoute";
import { DeveloperLayout } from "./features/developer/DeveloperLayout";
import { DeveloperDashboard } from "./features/developer/DeveloperDashboard";
import { DemoControlCenter } from "./features/developer/DemoControlCenter";
import { DatasetGeneratorPage } from "./features/developer/DatasetGeneratorPage";
import { FeatureFlagsManager } from "./features/developer/FeatureFlagsManager";
import { SettingsManager } from "./features/developer/SettingsManager";
import { Simulators } from "./features/developer/Simulators";
import { ImportSandbox } from "./features/developer/ImportSandbox";
import { ComponentLibrary } from "./features/developer/ComponentLibrary";
import { ThemePlayground } from "./features/developer/ThemePlayground";
import { RouteInspector } from "./features/developer/RouteInspector";
import { SecurityPlayground } from "./features/developer/SecurityPlayground";
import { DatabaseExplorer } from "./features/developer/DatabaseExplorer";
import { DeveloperDocs } from "./features/developer/DeveloperDocs";
import { KeyboardShortcuts } from "./features/developer/KeyboardShortcuts";
import { ScenarioManager } from "./features/developer/ScenarioManager";
import { RepositoryInspector } from "./features/developer/RepositoryInspector";
import { ApiPlayground } from "./features/developer/ApiPlayground";
import { IntegrationSandbox } from "./features/developer/IntegrationSandbox";
import { PermissionSimulator } from "./features/developer/PermissionSimulator";
import { NotificationSimulator } from "./features/developer/NotificationSimulator";
import { AuditLogInspector } from "./features/developer/AuditLogInspector";
import { PerformanceMonitor } from "./features/developer/PerformanceMonitor";
import { SystemHealth as DevSystemHealth } from "./features/developer/SystemHealth";
import { OfflineSimulator } from "./features/developer/OfflineSimulator";
import { ProtectedRoute } from "./components/layout/ProtectedRoute";
import { InternalLayout } from "./components/layout/InternalLayout";
import { InvestorLayout } from "./components/layout/InvestorLayout";
import { LandingPage } from "./features/authentication/LandingPage";
import { LoginPage } from "./features/authentication/LoginPage";
import { MasterDataLayout } from "./features/master-data/MasterDataLayout";
import { MasterDataList } from "./features/master-data/MasterDataList";
import { InvestorDirectory } from "./features/investors/InvestorDirectory";
import { InvestorProfile } from "./features/investors/InvestorProfile";
import { ProjectDirectory } from "./features/projects/ProjectDirectory";
import { ProjectProfile } from "./features/projects/ProjectProfile";
import { ExcelImportWizard } from "./features/admin/ExcelImportWizard";
import { DatasetGenerator } from "./features/admin/DatasetGenerator";
import { UserManagement } from "./features/admin/UserManagement";
import { OrganizationStructure } from "./features/admin/OrganizationStructure";
import { AdminDashboard } from "./features/dashboard/AdminDashboard";
import { SettingsLayout } from "./features/settings/SettingsLayout";
import { GeneralSettings } from "./features/settings/pages/GeneralSettings";
import { OrganizationProfile } from "./features/settings/pages/OrganizationProfile";
import { RolePermissionMatrix } from "./features/settings/pages/RolePermissionMatrix";
import { SystemConfig } from "./features/settings/pages/SystemConfig";
import { FeatureManagement } from "./features/settings/pages/FeatureManagement";
import { IntegrationsDashboard } from "./features/settings/pages/IntegrationsDashboard";
import { AuditLogViewer } from "./features/settings/pages/AuditLogViewer";
import { ActivityFeed } from "./features/settings/pages/ActivityFeed";
import { SystemHealth } from "./features/settings/pages/SystemHealth";
import { UserProfile } from "./features/profile/UserProfile";
import { NotificationCenter } from "./features/notifications/NotificationCenter";
import { MonitoringWorkspace } from "./features/monitoring/MonitoringWorkspace";
import { RegionalIntelligence } from "./features/dashboard/RegionalIntelligence";
import { SectorIntelligence } from "./features/dashboard/SectorIntelligence";
import { DistrictIntelligence } from "./features/dashboard/DistrictIntelligence";
import { GeographicIntelligence } from "./features/dashboard/GeographicIntelligence";
import { InvestorIntelligence } from "./features/dashboard/InvestorIntelligence";
import { Benchmarking } from "./features/dashboard/Benchmarking";
import { NationalAnalyticsCenter } from "./features/dashboard/NationalAnalyticsCenter";
import { ExecutiveScorecards } from "./features/dashboard/ExecutiveScorecards";
import { DashboardBuilder } from "./features/dashboard/DashboardBuilder";
import { MonitoringReports } from "./features/reports/MonitoringReports";
import { MonitoringTools } from "./features/developer/monitoring/MonitoringTools";
import { AnalyticsSeeder } from "./features/developer/analytics/AnalyticsSeeder";
import { GisSeeder } from "./features/developer/analytics/GisSeeder";
import { Simulators as AnalyticsSimulators } from "./features/developer/analytics/Simulators";
import { PerformanceInspector } from "./features/developer/analytics/PerformanceInspector";
import { LineChart } from "./components/charts/LineChart";
import { BarChart } from "./components/charts/BarChart";

const InvestorDashboard = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Dashboard</h1>
      <p className="text-slate-500 mt-2">Overview of your registered projects and compliance status.</p>
    </div>
    
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-sm font-medium text-slate-500">Active Projects</h3>
        <p className="text-2xl font-bold text-secondary mt-2">2</p>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-sm font-medium text-slate-500">Pending Requirements</h3>
        <p className="text-2xl font-bold text-amber-500 mt-2">1</p>
      </div>
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h3 className="text-sm font-medium text-slate-500">Unread Messages</h3>
        <p className="text-2xl font-bold text-primary mt-2">3</p>
      </div>
    </div>
    
    <div className="grid gap-6 md:grid-cols-2 mt-6">
      <LineChart 
        title="Investment Progress (YTD)"
        xAxisData={['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun']}
        series={[{ name: 'Capital Injected', data: [1.2, 2.5, 3.8, 4.2, 5.0, 6.5], smooth: true }]}
      />
      <BarChart 
        title="Regional Benchmark"
        horizontal
        xAxisData={['Your Portfolio', 'Regional Avg']}
        series={[{ name: 'Realization %', data: [45, 32] }]}
      />
    </div>
  </div>
);

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();

function App() {
  return (
    <GlobalErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <SettingsProvider>
          <FeatureFlagsProvider>
            <NotificationProvider>
              <AuthProvider>
                <Router>
                  <KeyboardShortcuts />
          <Routes>
            <Route path="/" element={<LandingPage />} />
          <Route path="/login/internal" element={<LoginPage type="internal" />} />
          <Route path="/login/investor" element={<LoginPage type="investor" />} />

          {/* Protected Internal Routes */}
          <Route element={<ProtectedRoute allowedRoles={["admin"]} />}>
            <Route element={<InternalLayout />}>
              <Route path="/admin/dashboard" element={<AdminDashboard />} />
              <Route path="/admin/dashboard/national" element={<NationalAnalyticsCenter />} />
              <Route path="/admin/dashboard/executive" element={<ExecutiveScorecards />} />
              <Route path="/admin/dashboard/builder" element={<DashboardBuilder />} />
              <Route path="/admin/dashboard/geographic" element={<GeographicIntelligence />} />
              <Route path="/admin/dashboard/regional" element={<RegionalIntelligence />} />
              <Route path="/admin/dashboard/district" element={<DistrictIntelligence />} />
              <Route path="/admin/dashboard/sector" element={<SectorIntelligence />} />
              <Route path="/admin/dashboard/investor" element={<InvestorIntelligence />} />
              <Route path="/admin/dashboard/benchmark" element={<Benchmarking />} />
              <Route path="/admin/monitoring" element={<MonitoringWorkspace />} />
              <Route path="/admin/reports/monitoring" element={<MonitoringReports />} />
              <Route path="/admin/projects" element={<ProjectDirectory />} />
              <Route path="/admin/projects/:id" element={<ProjectProfile />} />
              <Route path="/admin/gis" element={<GeographicIntelligence />} />
              <Route path="/admin/investors" element={<InvestorDirectory />} />
              <Route path="/admin/investors/:id" element={<InvestorProfile />} />
              <Route path="/admin/users" element={<UserManagement />} />
              <Route path="/admin/organization" element={<OrganizationStructure />} />
              <Route path="/admin/import" element={<ExcelImportWizard />} />
              <Route path="/admin/generators" element={<DatasetGenerator />} />
              <Route path="/admin/settings" element={<SettingsLayout />}>
                <Route index element={<GeneralSettings />} />
                <Route path="organization" element={<OrganizationProfile />} />
                <Route path="permissions" element={<RolePermissionMatrix />} />
                <Route path="config" element={<SystemConfig />} />
                <Route path="features" element={<FeatureManagement />} />
                <Route path="integrations" element={<IntegrationsDashboard />} />
                <Route path="audit-logs" element={<AuditLogViewer />} />
                <Route path="activity" element={<ActivityFeed />} />
                <Route path="health" element={<SystemHealth />} />
              </Route>
              
              {/* Master Data Routes */}
              <Route path="/admin/master-data" element={<MasterDataLayout />}>
                <Route index element={<Navigate to="regions" replace />} />
                <Route path=":collection" element={<MasterDataList />} />
              </Route>
              
              <Route path="/admin/profile" element={<UserProfile />} />
              <Route path="/admin/notifications" element={<NotificationCenter />} />
            </Route>
          </Route>

          {/* Protected Investor Routes */}
          <Route element={<ProtectedRoute allowedRoles={["investor"]} />}>
            <Route element={<InvestorLayout />}>
              <Route path="/investor/dashboard" element={<InvestorDashboard />} />
              <Route path="/investor/projects" element={<ProjectDirectory />} />
              <Route path="/investor/projects/:id" element={<ProjectProfile />} />
              <Route path="/investor/compliance" element={<div className="p-8"><h1 className="text-2xl font-bold">Compliance & Docs Placeholder</h1></div>} />
              <Route path="/investor/messages" element={<div className="p-8"><h1 className="text-2xl font-bold">Messages Placeholder</h1></div>} />
              <Route path="/investor/profile" element={<div className="p-8"><h1 className="text-2xl font-bold">Company Profile Placeholder</h1></div>} />
            </Route>
          </Route>

          {/* Protected Developer Routes */}
          <Route path="/dev" element={<DeveloperRoute />}>
            <Route element={<DeveloperLayout />}>
              <Route index element={<DeveloperDashboard />} />
              <Route path="scenarios" element={<ScenarioManager />} />
              <Route path="explorer" element={<DatabaseExplorer />} />
              <Route path="repositories" element={<RepositoryInspector />} />
              <Route path="api" element={<ApiPlayground />} />
              <Route path="integrations" element={<IntegrationSandbox />} />
              <Route path="flags" element={<FeatureFlagsManager />} />
              <Route path="permissions" element={<PermissionSimulator />} />
              <Route path="notifications" element={<NotificationSimulator />} />
              <Route path="audit" element={<AuditLogInspector />} />
              <Route path="performance" element={<PerformanceMonitor />} />
              <Route path="health" element={<DevSystemHealth />} />
              <Route path="docs" element={<DeveloperDocs />} />
              <Route path="settings" element={<SettingsManager />} />
              <Route path="offline" element={<OfflineSimulator />} />
              <Route path="monitoring" element={<MonitoringTools />} />
              <Route path="analytics/seeder" element={<AnalyticsSeeder />} />
              <Route path="analytics/gis" element={<GisSeeder />} />
              <Route path="analytics/simulators" element={<AnalyticsSimulators />} />
              <Route path="analytics/inspector" element={<PerformanceInspector />} />
              <Route path="components" element={<ComponentLibrary />} />
              <Route path="theme" element={<ThemePlayground />} />
              <Route path="routes" element={<RouteInspector />} />
            </Route>
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </AuthProvider>
    </NotificationProvider>
  </FeatureFlagsProvider>
</SettingsProvider>
</QueryClientProvider>
</GlobalErrorBoundary>
);
}

export default App;
