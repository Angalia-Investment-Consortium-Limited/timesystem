import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings2, Monitor, RotateCcw, Download, Building, Shield, Link2, GitMerge } from "lucide-react";
import { useSettings } from "../../hooks";

export const SettingsManager = () => {
  const { settings, resetSettings } = useSettings();

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(settings, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href",     dataStr);
    downloadAnchorNode.setAttribute("download", "system_config_export.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">System Configuration Viewer</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">View, edit, and export global application settings.</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline" onClick={handleExport} className="border-slate-300 dark:border-slate-700">
            <Download className="w-4 h-4 mr-2" />
            Export Config
          </Button>
          <Button variant="outline" onClick={resetSettings} className="border-slate-300 dark:border-slate-700">
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset Defaults
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Settings2 className="w-5 h-5 mr-2 text-blue-500" />
              General Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-1 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 text-sm">System Name</span>
              <span className="font-medium">TIME System Platform</span>
            </div>
            <div className="flex flex-col space-y-1 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 text-sm">Timezone</span>
              <span className="font-medium">Africa/Dar_es_Salaam (UTC+3)</span>
            </div>
            <div className="flex flex-col space-y-1 pb-2">
              <span className="text-slate-500 text-sm">Support Email</span>
              <span className="font-medium">support@aicl.co.tz</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Building className="w-5 h-5 mr-2 text-purple-500" />
              Organization
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-1 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 text-sm">Company Name</span>
              <span className="font-medium">Angalia Investment Consortium Limited</span>
            </div>
            <div className="flex flex-col space-y-1 pb-2">
              <span className="text-slate-500 text-sm">Tax ID (TIN)</span>
              <span className="font-medium">123-456-789</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Shield className="w-5 h-5 mr-2 text-red-500" />
              Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-1 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 text-sm">MFA Requirement</span>
              <span className="font-medium">Administrators Only</span>
            </div>
            <div className="flex flex-col space-y-1 pb-2">
              <span className="text-slate-500 text-sm">Session Timeout</span>
              <span className="font-medium">30 Minutes</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Link2 className="w-5 h-5 mr-2 text-yellow-500" />
              Integrations
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col space-y-1 border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500 text-sm">TEIW Sync</span>
              <span className="font-medium text-green-500">Enabled</span>
            </div>
            <div className="flex flex-col space-y-1 pb-2">
              <span className="text-slate-500 text-sm">GEPG Payment Gateway</span>
              <span className="font-medium text-slate-400">Not Configured</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <GitMerge className="w-5 h-5 mr-2 text-cyan-500" />
              Workflow
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
              <span className="text-slate-500">Require Dual Approval for High Risk Projects</span>
              <span className="font-bold text-green-500">YES</span>
            </div>
            <div className="flex items-center justify-between pb-2">
              <span className="text-slate-500">Auto-assign Monitoring Officers by Region</span>
              <span className="font-bold text-green-500">YES</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
