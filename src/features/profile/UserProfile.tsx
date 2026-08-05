import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { useAuth } from "../../contexts/AuthContext";
import { Camera, Mail, Phone, Briefcase, Key } from "lucide-react";

export const UserProfile = () => {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);

  const { register, handleSubmit } = useForm({
    defaultValues: {
      displayName: (user as any)?.displayName || "Admin User",
      email: user?.email || "admin@tiseza.go.tz",
      phoneNumber: "+255 700 000 000",
      department: "Monitoring & Evaluation",
      position: "M&E Officer"
    }
  });

  const onSubmit = async () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Profile updated successfully!");
    }, 500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">My Profile</h1>
        <p className="text-slate-500 mt-2">Manage your personal information, security, and preferences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Avatar & Quick Info */}
        <div className="space-y-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex flex-col items-center">
                <div className="relative mb-4 group cursor-pointer">
                  <div className="h-32 w-32 rounded-full bg-primary/10 flex items-center justify-center text-primary text-4xl font-bold border-4 border-white shadow-lg overflow-hidden">
                    {(user as any)?.displayName ? (user as any).displayName.charAt(0).toUpperCase() : "A"}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Camera className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                  <h2 className="text-xl font-semibold text-slate-900">{(user as any)?.displayName || "Admin User"}</h2>
                <p className="text-sm text-slate-500">M&E Officer</p>
                <div className="mt-4 flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">
                    Active
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-medium">
                    Internal Portal
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold text-slate-500 uppercase">Security</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start text-slate-600">
                <Key className="w-4 h-4 mr-2" /> Change Password
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Form */}
        <div className="md:col-span-2 space-y-6">
          <form onSubmit={handleSubmit(onSubmit)}>
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
                <CardDescription>Update your contact details and job position.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input {...register("displayName")} />
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input {...register("email")} className="pl-9" disabled />
                    </div>
                    <p className="text-xs text-slate-500 mt-1">Email cannot be changed.</p>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Phone Number</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input {...register("phoneNumber")} className="pl-9" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Department</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <Input {...register("department")} className="pl-9" />
                    </div>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Position</label>
                    <Input {...register("position")} />
                  </div>
                </div>

                <div className="flex justify-end pt-6">
                  <Button type="submit" disabled={isSaving}>{isSaving ? "Saving..." : "Save Changes"}</Button>
                </div>
              </CardContent>
            </Card>
          </form>
        </div>
      </div>
    </div>
  );
};
