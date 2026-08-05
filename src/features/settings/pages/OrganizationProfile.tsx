import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { OrganizationSchema } from "../../../types/enterprise";
import { Building2 } from "lucide-react";

export const OrganizationProfile = () => {
  const [isSaving, setIsSaving] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(OrganizationSchema),
    defaultValues: {
      name: "Angalia Investment Consortium Limited",
      physicalAddress: "123 Business Avenue, Block A",
      postalAddress: "P.O. Box 4567, Dar es Salaam",
      email: "info@aicl.co.tz",
      phone: "+255 123 456 789",
      website: "https://aicl.co.tz",
      tin: "123-456-789",
      registrationNumber: "REG-2023-987"
    }
  });

  const onSubmit = async () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      alert("Organization profile saved successfully!");
    }, 500);
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Organization Profile</h1>
        <p className="text-slate-500 mt-2">Manage your institution's contact details and brand identity.</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Brand Identity</CardTitle>
            <CardDescription>The logo and official name of the organization.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-6">
              <div className="h-24 w-24 rounded-lg bg-slate-100 border-2 border-dashed border-slate-300 flex items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors">
                <div className="text-center">
                  <Building2 className="h-8 w-8 text-slate-400 mx-auto mb-1" />
                  <span className="text-[10px] text-slate-500 font-medium">Upload Logo</span>
                </div>
              </div>
              <div className="flex-1 space-y-2">
                <label className="text-sm font-medium">Organization Name <span className="text-red-500">*</span></label>
                <Input {...register("name")} placeholder="Enter organization name" />
                {errors.name && <p className="text-sm text-red-500">{String(errors.name.message)}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>Public-facing contact details and physical locations.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">Email Address</label>
                <Input {...register("email")} type="email" placeholder="e.g., info@organization.com" />
                {errors.email && <p className="text-sm text-red-500">{String(errors.email.message)}</p>}
              </div>
              <div>
                <label className="text-sm font-medium">Phone Number</label>
                <Input {...register("phone")} placeholder="+255..." />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium">Physical Address</label>
                <Input {...register("physicalAddress")} placeholder="Street, Building, Floor" />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium">Postal Address</label>
                <Input {...register("postalAddress")} placeholder="P.O. Box..." />
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-medium">Website</label>
                <Input {...register("website")} placeholder="https://..." />
                {errors.website && <p className="text-sm text-red-500">{String(errors.website.message)}</p>}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Legal & Registration</CardTitle>
            <CardDescription>Tax Identification and official registration numbers.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium">TIN Number</label>
                <Input {...register("tin")} />
              </div>
              <div>
                <label className="text-sm font-medium">Registration Number</label>
                <Input {...register("registrationNumber")} />
              </div>
            </div>
            
            <div className="flex justify-end pt-6">
              <Button type="submit" disabled={isSaving}>{isSaving ? "Saving..." : "Save Profile"}</Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
};
