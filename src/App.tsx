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
import { PortalHealthDashboard } from "./features/developer/PortalHealthDashboard";
import { InvestorPortalSeeder } from "./features/developer/InvestorPortalSeeder";
import { Sprint5Seeders } from "./features/developer/Sprint5Seeders";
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
import { ReportingCenter } from "./features/reports/ReportingCenter";
import { CommunicationCenter } from "./features/communications/CommunicationCenter";
import { EnterpriseDocumentManager } from "./features/documents/EnterpriseDocumentManager";
import { ComplianceCenter } from "./features/compliance/ComplianceCenter";
import { MonitoringTools } from "./features/developer/monitoring/MonitoringTools";
import { AnalyticsSeeder } from "./features/developer/analytics/AnalyticsSeeder";
import { GisSeeder } from "./features/developer/analytics/GisSeeder";
import { Simulators as AnalyticsSimulators } from "./features/developer/analytics/Simulators";
import { PerformanceInspector } from "./features/developer/analytics/PerformanceInspector";
import { InvestorDashboard } from "./features/investor-portal/InvestorDashboard";
import { CompanyProfile } from "./features/investor-portal/CompanyProfile";
import { ComplianceDashboard } from "./features/investor-portal/ComplianceDashboard";
import { MessageCenter } from "./features/investor-portal/MessageCenter";
import { InvestorProjectProfile } from "./features/investor-portal/InvestorProjectProfile";
import { DownloadCenter } from "./features/investor-portal/DownloadCenter";
import { NotificationCenter as InvestorNotificationCenter } from "./features/investor-portal/NotificationCenter";
import { InvestorSearch } from "./features/investor-portal/InvestorSearch";
import { InvestorServiceRequests } from "./features/investor-portal/InvestorServiceRequests";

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
              <Route path="/admin/reports" element={<ReportingCenter />} />
              <Route path="/admin/projects" element={<ProjectDirectory />} />
              <Route path="/admin/projects/:id" element={<ProjectProfile />} />
              <Route path="/admin/communications" element={<CommunicationCenter />} />
              <Route path="/admin/documents" element={<EnterpriseDocumentManager />} />
              <Route path="/admin/compliance" element={<ComplianceCenter />} />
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
              <Route path="/investor/projects/:id" element={<InvestorProjectProfile />} />
              <Route path="/investor/compliance" element={<ComplianceDashboard />} />
              <Route path="/investor/messages" element={<MessageCenter />} />
              <Route path="/investor/service-requests" element={<InvestorServiceRequests />} />
              <Route path="/investor/profile" element={<CompanyProfile />} />
              <Route path="/investor/downloads" element={<DownloadCenter />} />
              <Route path="/investor/notifications" element={<InvestorNotificationCenter />} />
              <Route path="/investor/search" element={<InvestorSearch />} />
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
              <Route path="portal-health" element={<PortalHealthDashboard />} />
              <Route path="investor-seeder" element={<InvestorPortalSeeder />} />
              <Route path="sprint5-seeders" element={<Sprint5Seeders />} />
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
