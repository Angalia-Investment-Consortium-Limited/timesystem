import { Paintbrush, Type, LayoutTemplate } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const ThemePlayground = () => {
  const colors = [
    { name: "Primary", bg: "bg-blue-600", text: "text-white" },
    { name: "Secondary", bg: "bg-slate-600", text: "text-white" },
    { name: "Success", bg: "bg-green-600", text: "text-white" },
    { name: "Warning", bg: "bg-amber-500", text: "text-slate-900" },
    { name: "Destructive", bg: "bg-red-600", text: "text-white" },
    { name: "Cyan (Dev)", bg: "bg-cyan-600", text: "text-white" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Theme Playground</h1>
        <p className="text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">Test typography, colors, spacing, and design tokens.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Paintbrush className="w-5 h-5 mr-2 text-pink-400" />
              Color Palette
            </CardTitle>
            <CardDescription>Core application colors.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {colors.map(c => (
                <div key={c.name} className="space-y-1">
                  <div className={`h-16 rounded-md ${c.bg} flex items-center justify-center font-medium ${c.text} shadow-sm`}>
                    Aa
                  </div>
                  <p className="text-xs font-medium text-slate-400 dark:text-slate-500 dark:text-slate-400 text-center">{c.name}</p>
                </div>
              ))}
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-3">
              <h4 className="text-sm font-medium text-slate-800 dark:text-slate-300">Grayscale / Slate</h4>
              <div className="flex rounded-md overflow-hidden h-8">
                <div className="flex-1 bg-slate-50"></div>
                <div className="flex-1 bg-slate-100"></div>
                <div className="flex-1 bg-slate-200"></div>
                <div className="flex-1 bg-slate-300"></div>
                <div className="flex-1 bg-slate-400"></div>
                <div className="flex-1 bg-slate-500"></div>
                <div className="flex-1 bg-slate-600"></div>
                <div className="flex-1 bg-slate-700"></div>
                <div className="flex-1 bg-slate-100 dark:bg-slate-800"></div>
                <div className="flex-1 bg-white dark:bg-slate-900"></div>
                <div className="flex-1 bg-slate-50 dark:bg-slate-950"></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Type className="w-5 h-5 mr-2 text-emerald-400" />
              Typography
            </CardTitle>
            <CardDescription>Font families and text scales.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-slate-200">
            <div>
              <h1 className="text-4xl font-extrabold tracking-tight">Heading 1</h1>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-mono">text-4xl font-extrabold tracking-tight</p>
            </div>
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Heading 2</h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-mono">text-3xl font-semibold tracking-tight</p>
            </div>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">Heading 3</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-mono">text-2xl font-semibold tracking-tight</p>
            </div>
            <div>
              <h4 className="text-xl font-semibold tracking-tight">Heading 4</h4>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-mono">text-xl font-semibold tracking-tight</p>
            </div>
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
              <p className="leading-7 [&:not(:first-child)]:mt-6">
                This is standard body text. It uses <code className="relative rounded bg-slate-100 dark:bg-slate-800 px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold">leading-7</code> for readability.
              </p>
              <p className="text-sm text-slate-400 dark:text-slate-500 dark:text-slate-400 mt-2">
                This is small, muted text often used for descriptions.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <LayoutTemplate className="w-5 h-5 mr-2 text-orange-400" />
              Shadows & Radii
            </CardTitle>
            <CardDescription>Depth and border-radius tokens.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="h-24 bg-slate-100 dark:bg-slate-800 rounded-sm flex flex-col items-center justify-center text-sm text-slate-800 dark:text-slate-300 shadow-sm border border-slate-300 dark:border-slate-700">
                <span>Shadow SM</span>
                <span className="text-xs text-slate-400 dark:text-slate-500">rounded-sm</span>
              </div>
              <div className="h-24 bg-slate-100 dark:bg-slate-800 rounded flex flex-col items-center justify-center text-sm text-slate-800 dark:text-slate-300 shadow border border-slate-300 dark:border-slate-700">
                <span>Shadow Base</span>
                <span className="text-xs text-slate-400 dark:text-slate-500">rounded</span>
              </div>
              <div className="h-24 bg-slate-100 dark:bg-slate-800 rounded-md flex flex-col items-center justify-center text-sm text-slate-800 dark:text-slate-300 shadow-md border border-slate-300 dark:border-slate-700">
                <span>Shadow MD</span>
                <span className="text-xs text-slate-400 dark:text-slate-500">rounded-md</span>
              </div>
              <div className="h-24 bg-slate-100 dark:bg-slate-800 rounded-lg flex flex-col items-center justify-center text-sm text-slate-800 dark:text-slate-300 shadow-lg border border-slate-300 dark:border-slate-700">
                <span>Shadow LG</span>
                <span className="text-xs text-slate-400 dark:text-slate-500">rounded-lg</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
