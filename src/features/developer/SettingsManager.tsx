import { useSettings } from "../../contexts/SettingsContext";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings2, Monitor, Moon, Sun, RotateCcw } from "lucide-react";
import { Switch } from "@/components/ui/switch";

export const SettingsManager = () => {
  const { settings, updateSettings, resetSettings } = useSettings();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-cyan-600 dark:text-cyan-400">Settings Manager</h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">Test global application settings and preferences.</p>
        </div>
        <Button variant="outline" onClick={resetSettings} className="border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-white">
          <RotateCcw className="w-4 h-4 mr-2" />
          Reset Defaults
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Monitor className="w-5 h-5 mr-2 text-blue-500" />
              Appearance
            </CardTitle>
            <CardDescription>Customize the application theme.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-800">
              <div>
                <p className="font-medium text-slate-800 dark:text-slate-200">Theme Preference</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">Select light or dark mode.</p>
              </div>
              <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-md border border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => updateSettings({ theme: 'light' })}
                  className={`p-2 rounded flex items-center ${settings.theme === 'light' ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >
                  <Sun className="w-4 h-4" />
                </button>
                <button
                  onClick={() => updateSettings({ theme: 'dark' })}
                  className={`p-2 rounded flex items-center ${settings.theme === 'dark' ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >
                  <Moon className="w-4 h-4" />
                </button>
                <button
                  onClick={() => updateSettings({ theme: 'system' })}
                  className={`p-2 rounded flex items-center ${settings.theme === 'system' ? 'bg-white dark:bg-slate-800 shadow-sm text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
                >
                  <Monitor className="w-4 h-4" />
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Settings2 className="w-5 h-5 mr-2 text-purple-500" />
              Localization
            </CardTitle>
            <CardDescription>Language and regional formatting.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-800 dark:text-slate-300">Language</label>
                <select 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded p-2 text-sm text-slate-800 dark:text-slate-200"
                  value={settings.language}
                  onChange={(e) => updateSettings({ language: e.target.value })}
                >
                  <option value="en-US">English (US)</option>
                  <option value="sw-TZ">Swahili (TZ)</option>
                  <option value="fr-FR">French</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium text-slate-800 dark:text-slate-300">Region</label>
                <select 
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded p-2 text-sm text-slate-800 dark:text-slate-200"
                  value={settings.region}
                  onChange={(e) => updateSettings({ region: e.target.value })}
                >
                  <option value="TZ">Tanzania</option>
                  <option value="KE">Kenya</option>
                  <option value="UG">Uganda</option>
                </select>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 md:col-span-2">
          <CardHeader>
            <CardTitle className="text-slate-800 dark:text-slate-300 flex items-center">
              <Monitor className="w-5 h-5 mr-2 text-green-500" />
              Notification Preferences
            </CardTitle>
            <CardDescription>Manage how the system alerts users.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-200">Email Notifications</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Receive alerts via email.</p>
                </div>
                <Switch 
                  checked={settings.notificationPreferences.email} 
                  onCheckedChange={(checked: boolean) => updateSettings({ 
                    notificationPreferences: { ...settings.notificationPreferences, email: checked } 
                  })} 
                />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-200">Push Notifications</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Receive alerts on your device.</p>
                </div>
                <Switch 
                  checked={settings.notificationPreferences.push} 
                  onCheckedChange={(checked: boolean) => updateSettings({ 
                    notificationPreferences: { ...settings.notificationPreferences, push: checked } 
                  })} 
                />
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg border border-slate-200 dark:border-slate-800">
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-200">In-App Notifications</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Receive alerts while using the app.</p>
                </div>
                <Switch 
                  checked={settings.notificationPreferences.inApp} 
                  onCheckedChange={(checked: boolean) => updateSettings({ 
                    notificationPreferences: { ...settings.notificationPreferences, inApp: checked } 
                  })} 
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
