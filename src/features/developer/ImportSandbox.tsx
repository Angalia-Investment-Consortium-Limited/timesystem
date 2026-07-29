import { useState } from "react";
import { Upload, FileDown, Eye, ShieldCheck, Play, RotateCcw, History } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const ImportSandbox = () => {
  const [activeTab, setActiveTab] = useState<"import" | "templates" | "history">("import");

  const templates = [
    "Investors.xlsx", "Projects.xlsx", "Regions.xlsx", 
    "Monitoring.xlsx", "Communications.xlsx", "Documents.xlsx"
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Import Sandbox</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">Safely test and validate data imports before touching production data.</p>
      </div>

      <div className="flex gap-4 border-b border-slate-200 dark:border-slate-800 pb-2">
        <Button 
          variant={activeTab === "import" ? "default" : "ghost"} 
          className={activeTab === "import" ? "bg-cyan-200 dark:bg-cyan-900 text-cyan-900 dark:text-cyan-100 hover:bg-cyan-800" : "text-slate-400 dark:text-slate-500 dark:text-slate-400"}
          onClick={() => setActiveTab("import")}
        >
          <Upload className="w-4 h-4 mr-2" /> Import Tool
        </Button>
        <Button 
          variant={activeTab === "templates" ? "default" : "ghost"} 
          className={activeTab === "templates" ? "bg-cyan-200 dark:bg-cyan-900 text-cyan-900 dark:text-cyan-100 hover:bg-cyan-800" : "text-slate-400 dark:text-slate-500 dark:text-slate-400"}
          onClick={() => setActiveTab("templates")}
        >
          <FileDown className="w-4 h-4 mr-2" /> Seed Templates
        </Button>
        <Button 
          variant={activeTab === "history" ? "default" : "ghost"} 
          className={activeTab === "history" ? "bg-cyan-200 dark:bg-cyan-900 text-cyan-900 dark:text-cyan-100 hover:bg-cyan-800" : "text-slate-400 dark:text-slate-500 dark:text-slate-400"}
          onClick={() => setActiveTab("history")}
        >
          <History className="w-4 h-4 mr-2" /> History
        </Button>
      </div>

      {activeTab === "import" && (
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-slate-300">File Upload</CardTitle>
              <CardDescription>Select a CSV or Excel file to begin.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-lg p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-100 dark:bg-slate-800/50 transition-colors">
                <Upload className="w-10 h-10 text-cyan-500 mb-4" />
                <p className="text-sm font-medium text-slate-800 dark:text-slate-300 mb-1">Click to upload or drag and drop</p>
                <p className="text-xs text-slate-400 dark:text-slate-500">.xlsx, .xls, .csv up to 10MB</p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <CardHeader>
              <CardTitle className="text-slate-800 dark:text-slate-300">Sandbox Controls</CardTitle>
              <CardDescription>Test your import without permanent changes.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800" disabled>
                <Eye className="w-4 h-4 mr-2 text-blue-400" /> Preview Data
              </Button>
              <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800" disabled>
                <ShieldCheck className="w-4 h-4 mr-2 text-green-400" /> Run Validation
              </Button>
              <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800" disabled>
                <Play className="w-4 h-4 mr-2 text-yellow-400" /> Dry Run (No DB Save)
              </Button>
              <Button variant="outline" className="w-full justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800" disabled>
                <RotateCcw className="w-4 h-4 mr-2 text-red-400" /> Rollback Last Import
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {activeTab === "templates" && (
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300">Download Templates</CardTitle>
            <CardDescription>Use these exact structures for successful imports.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3 md:grid-cols-3">
              {templates.map(file => (
                <Button key={file} variant="outline" className="justify-start border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-700">
                  <FileDown className="w-4 h-4 mr-2 text-cyan-600 dark:text-cyan-400" />
                  {file}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "history" && (
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardContent className="p-8 text-center text-slate-400 dark:text-slate-500">
            <History className="w-8 h-8 mx-auto mb-3 opacity-50" />
            <p>No imports in history for the current sandbox session.</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
