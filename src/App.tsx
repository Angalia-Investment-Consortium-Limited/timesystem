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

import { AdminDashboard } from "./features/dashboard/AdminDashboard";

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
              <Route path="/admin/projects" element={<ProjectDirectory />} />
              <Route path="/admin/projects/:id" element={<ProjectProfile />} />
              <Route path="/admin/gis" element={<div className="p-8"><h1 className="text-2xl font-bold">GIS Mapping Placeholder</h1></div>} />
              <Route path="/admin/investors" element={<InvestorDirectory />} />
              <Route path="/admin/investors/:id" element={<InvestorProfile />} />
              <Route path="/admin/import" element={<ExcelImportWizard />} />
              <Route path="/admin/generators" element={<DatasetGenerator />} />
              <Route path="/admin/settings" element={<div className="p-8"><h1 className="text-2xl font-bold">Settings Placeholder</h1></div>} />
              
              {/* Master Data Routes */}
              <Route path="/admin/master-data" element={<MasterDataLayout />}>
                <Route index element={<Navigate to="regions" replace />} />
                <Route path=":collection" element={<MasterDataList />} />
              </Route>
            </Route>
          </Route>

          {/* Protected Investor Routes */}
          <Route element={<ProtectedRoute allowedRoles={["investor"]} />}>
            <Route element={<InvestorLayout />}>
              <Route path="/investor/dashboard" element={<InvestorDashboard />} />
              <Route path="/investor/projects" element={<div className="p-8"><h1 className="text-2xl font-bold">My Projects Placeholder</h1></div>} />
              <Route path="/investor/compliance" element={<div className="p-8"><h1 className="text-2xl font-bold">Compliance & Docs Placeholder</h1></div>} />
              <Route path="/investor/messages" element={<div className="p-8"><h1 className="text-2xl font-bold">Messages Placeholder</h1></div>} />
              <Route path="/investor/profile" element={<div className="p-8"><h1 className="text-2xl font-bold">Company Profile Placeholder</h1></div>} />
            </Route>
          </Route>

          {/* Protected Developer Routes */}
          <Route path="/dev" element={<DeveloperRoute />}>
            <Route element={<DeveloperLayout />}>
              <Route index element={<DeveloperDashboard />} />
              <Route path="demo" element={<DemoControlCenter />} />
              <Route path="generators" element={<DatasetGeneratorPage />} />
              <Route path="flags" element={<FeatureFlagsManager />} />
              <Route path="settings" element={<SettingsManager />} />
              <Route path="simulators" element={<Simulators />} />
              <Route path="import" element={<ImportSandbox />} />
              <Route path="components" element={<ComponentLibrary />} />
              <Route path="theme" element={<ThemePlayground />} />
              <Route path="routes" element={<RouteInspector />} />
              <Route path="security" element={<SecurityPlayground />} />
              <Route path="explorer" element={<DatabaseExplorer />} />
              <Route path="docs" element={<DeveloperDocs />} />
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
