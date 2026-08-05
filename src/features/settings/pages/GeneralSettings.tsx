import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { 
  GeneralSettingsSchema,
  AppearanceSettingsSchema
} from "../../../types/enterprise";

export const GeneralSettings = () => {
  const [activeTab, setActiveTab] = useState("general");
  const [isSavingSys, setIsSavingSys] = useState(false);
  const [isSavingApp, setIsSavingApp] = useState(false);

  const tabs = [
    { id: "general", label: "General" },
    { id: "appearance", label: "Appearance" },
    { id: "notifications", label: "Notifications" },
    { id: "security", label: "Security" }
  ];

  const { register: regGeneral, handleSubmit: handleGeneralSubmit, formState: { errors: errGeneral } } = useForm<any>({
    resolver: zodResolver(GeneralSettingsSchema),
    defaultValues: {
      systemName: "TIME System",
      organizationName: "Angalia Investment Consortium Limited",
      defaultLanguage: "en",
      timeZone: "UTC+3",
      currency: "TZS",
      dateFormat: "DD/MM/YYYY",
      numberFormat: "en-US",
      fiscalYear: "July-June",
      country: "Tanzania"
    }
  });

  const { register: regAppearance, handleSubmit: handleAppearanceSubmit } = useForm<any>({
    resolver: zodResolver(AppearanceSettingsSchema),
    defaultValues: {
      theme: "light",
      accentColor: "#0f172a",
      sidebarStyle: "expanded",
      density: "comfortable",
      landingPage: "/admin/dashboard"
    }
  });


  const onSubmitGeneral = async () => {
    setIsSavingSys(true);
    setTimeout(() => {
      setIsSavingSys(false);
      alert("Settings saved successfully!");
    }, 500);
  };

  const onSubmitAppearance = async () => {
    setIsSavingApp(true);
    setTimeout(() => {
      setIsSavingApp(false);
      alert("Appearance saved successfully!");
    }, 500);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Settings Center</h1>
        <p className="text-slate-500 mt-2">Manage the platform's core behavior and presentation.</p>
      </div>

      <div className="flex space-x-1 border-b border-slate-200">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors ${
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="pt-4">
        {activeTab === "general" && (
          <form onSubmit={handleGeneralSubmit(onSubmitGeneral)}>
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Configure the basic identity of the system.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">System Name</label>
                    <Input {...regGeneral("systemName")} />
                    {errGeneral.systemName && <p className="text-sm text-red-500">{String(errGeneral.systemName.message)}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="supportEmail">Support Email</label>
                    <Input id="supportEmail" type="email" placeholder="support@tiseza.go.tz" {...regGeneral("supportEmail")} />
                    {errGeneral.supportEmail && <p className="text-sm text-red-500">{String(errGeneral.supportEmail.message)}</p>}
                  </div>
                  <div>
                    <label className="text-sm font-medium">Time Zone</label>
                    <select {...regGeneral("timeZone")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="UTC+3">East Africa Time (UTC+3)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Currency</label>
                    <select {...regGeneral("currency")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="TZS">Tanzanian Shilling (TZS)</option>
                      <option value="USD">US Dollar (USD)</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end pt-4">
                  <Button type="submit" disabled={isSavingSys}>{isSavingSys ? "Saving..." : "Save Changes"}</Button>
                </div>
              </CardContent>
            </Card>
          </form>
        )}

        {activeTab === "appearance" && (
          <form onSubmit={handleAppearanceSubmit(onSubmitAppearance)}>
            <Card>
              <CardHeader>
                <CardTitle>Appearance Settings</CardTitle>
                <CardDescription>Customize the look and feel of the platform.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Theme</label>
                    <select {...regAppearance("theme")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="system">System Default</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Sidebar Style</label>
                    <select {...regAppearance("sidebarStyle")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="expanded">Expanded</option>
                      <option value="collapsed">Collapsed</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Density</label>
                    <select {...regAppearance("density")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm">
                      <option value="comfortable">Comfortable</option>
                      <option value="compact">Compact</option>
                    </select>
                  </div>
                </div>
                <div className="flex justify-end pt-4">
                  <Button type="submit" disabled={isSavingApp}>{isSavingApp ? "Saving..." : "Save Changes"}</Button>
                </div>
              </CardContent>
            </Card>
          </form>
        )}

        {activeTab === "notifications" && (
          <Card>
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>Configure how alerts and emails are dispatched.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-500">Notification preferences will be implemented in a future update.</p>
            </CardContent>
          </Card>
        )}

        {activeTab === "security" && (
          <Card>
            <CardHeader>
              <CardTitle>Security Settings</CardTitle>
              <CardDescription>Manage password policies and session limits.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-slate-500">Security configurations will be implemented in a future update.</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};
