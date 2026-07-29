import { Layers, Box, AlignLeft } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export const ComponentLibrary = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Component Library</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">Browse and test shared UI components.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Box className="w-5 h-5 mr-2 text-blue-400" />
              Buttons
            </CardTitle>
            <CardDescription>Standard interactive elements.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-4">
              <Button variant="default">Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline" className="border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-300 hover:text-white hover:bg-slate-700">Outline</Button>
              <Button variant="ghost" className="text-slate-800 dark:text-slate-300 hover:text-white hover:bg-slate-100 dark:bg-slate-800">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
            </div>
            <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              <Button size="sm">Small</Button>
              <Button size="default">Default</Button>
              <Button size="lg">Large</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <AlignLeft className="w-5 h-5 mr-2 text-green-400" />
              Inputs & Forms
            </CardTitle>
            <CardDescription>Form controls and fields.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm text-slate-800 dark:text-slate-300 font-medium">Standard Input</label>
              <Input placeholder="Enter something..." className="bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-200" />
            </div>
            <div className="space-y-2">
              <label className="text-sm text-slate-800 dark:text-slate-300 font-medium">Disabled Input</label>
              <Input placeholder="Disabled" disabled className="bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500 opacity-50" />
            </div>
            <div className="flex items-center justify-between pt-2">
              <label className="text-sm text-slate-800 dark:text-slate-300 font-medium">Toggle Switch</label>
              <Switch checked={true} onCheckedChange={() => {}} />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Layers className="w-5 h-5 mr-2 text-purple-400" />
              Cards & Containers
            </CardTitle>
            <CardDescription>Layout containers for content.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800">
                <CardHeader>
                  <CardTitle className="text-slate-800 dark:text-slate-300">Basic Card</CardTitle>
                  <CardDescription>A simple card layout.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-400 dark:text-slate-500 dark:text-slate-400">Content goes here. Cards are used to group related information together in a digestible format.</p>
                </CardContent>
              </Card>
              <Card className="bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700">
                <CardHeader>
                  <CardTitle className="text-white">Highlighted Card</CardTitle>
                  <CardDescription className="text-slate-400 dark:text-slate-500 dark:text-slate-400">A card with a lighter background.</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-800 dark:text-slate-300">Useful for emphasizing specific information within a larger layout.</p>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
