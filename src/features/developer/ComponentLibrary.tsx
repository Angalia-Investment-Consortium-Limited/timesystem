import { Layers, Box, AlignLeft, MessageSquare, MenuSquare, PieChart, Table, LayoutList, Bell, LayoutDashboard } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";

export const ComponentLibrary = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Component Library</h1>
        <p className="text-slate-500 dark:text-slate-400 mt-2">Browse and test shared UI components and design patterns.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Buttons */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Box className="w-5 h-5 mr-2 text-blue-500" />
              Buttons
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
            <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-slate-800">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
          </CardContent>
        </Card>

        {/* Inputs */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <AlignLeft className="w-5 h-5 mr-2 text-green-500" />
              Inputs & Forms
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Input placeholder="Standard Input..." className="bg-slate-50 dark:bg-slate-950" />
              <Input placeholder="Disabled" disabled className="bg-slate-50 dark:bg-slate-950 opacity-50" />
            </div>
            <div className="flex items-center justify-between pt-2">
              <span className="text-sm font-medium">Toggle Switch</span>
              <Switch checked={true} onCheckedChange={() => {}} />
            </div>
          </CardContent>
        </Card>

        {/* Overlays */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <MessageSquare className="w-5 h-5 mr-2 text-purple-500" />
              Dialogs & Drawers
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-slate-500">Click to preview overlay components.</p>
            <div className="flex gap-2">
              <Button variant="outline">Open Modal</Button>
              <Button variant="outline">Open Drawer</Button>
              <Button variant="outline">Open Popover</Button>
            </div>
          </CardContent>
        </Card>

        {/* Data Display */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <PieChart className="w-5 h-5 mr-2 text-yellow-500" />
              Charts & Widgets
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-24 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded flex items-center justify-center">
               <span className="text-sm text-slate-400">Chart Placeholder (Recharts)</span>
            </div>
            <div className="flex gap-2">
               <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 dark:bg-blue-900 dark:text-blue-200">Metric Widget</Badge>
               <Badge className="bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900 dark:text-green-200">Progress Widget</Badge>
            </div>
          </CardContent>
        </Card>

        {/* Tables */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Table className="w-5 h-5 mr-2 text-cyan-500" />
              Tables & Data Grids
            </CardTitle>
          </CardHeader>
          <CardContent>
             <div className="border border-slate-200 dark:border-slate-800 rounded-md overflow-hidden">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 dark:bg-slate-800">
                    <tr><th className="p-3">ID</th><th className="p-3">Name</th><th className="p-3">Status</th></tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-slate-200 dark:border-slate-800"><td className="p-3">1</td><td className="p-3">Project A</td><td className="p-3"><Badge>Active</Badge></td></tr>
                    <tr className="border-t border-slate-200 dark:border-slate-800"><td className="p-3">2</td><td className="p-3">Project B</td><td className="p-3"><Badge variant="outline">Pending</Badge></td></tr>
                  </tbody>
                </table>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
