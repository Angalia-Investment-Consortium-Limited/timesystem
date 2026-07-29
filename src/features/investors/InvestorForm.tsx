import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Investor, InvestorSchema } from "../../types/investor";
import { useInvestors } from "../../hooks/useInvestors";
import { useMasterData } from "../../hooks/useMasterData";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface InvestorFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: Investor | null;
}

export const InvestorForm = ({ isOpen, onClose, initialData }: InvestorFormProps) => {
  const { create, update } = useInvestors();
  
  // Fetch required master data for lookups
  const { items: countries } = useMasterData("countries");
  const { items: sectors } = useMasterData("sectors");
  const { items: regions } = useMasterData("regions");
  const { items: statuses } = useMasterData("statuses");

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<any>({
    resolver: zodResolver(InvestorSchema.omit({ id: true, createdAt: true, updatedAt: true, isDeleted: true })),
    defaultValues: {
      investorName: "",
      companyName: "",
      registrationNumber: "",
      tin: "",
      countryId: "",
      countryName: "",
      sectorId: "",
      sectorName: "",
      regionId: "",
      regionName: "",
      status: "active",
      investmentValue: 0,
    },
  });

  // Watch IDs to populate names automatically
  const countryId = watch("countryId");
  const sectorId = watch("sectorId");
  const regionId = watch("regionId");

  useEffect(() => {
    if (countryId && countries) {
      const c = countries.find(x => x.id === countryId);
      if (c) setValue("countryName", c.name);
    }
  }, [countryId, countries, setValue]);

  useEffect(() => {
    if (sectorId && sectors) {
      const s = sectors.find(x => x.id === sectorId);
      if (s) setValue("sectorName", s.name);
    }
  }, [sectorId, sectors, setValue]);

  useEffect(() => {
    if (regionId && regions) {
      const r = regions.find(x => x.id === regionId);
      if (r) setValue("regionName", r.name);
    }
  }, [regionId, regions, setValue]);

  useEffect(() => {
    if (initialData) {
      reset({
        investorName: initialData.investorName,
        companyName: initialData.companyName,
        registrationNumber: initialData.registrationNumber || "",
        tin: initialData.tin || "",
        countryId: initialData.countryId,
        countryName: initialData.countryName || "",
        sectorId: initialData.sectorId,
        sectorName: initialData.sectorName || "",
        regionId: initialData.regionId,
        regionName: initialData.regionName || "",
        email: initialData.email || "",
        phone: initialData.phone || "",
        website: initialData.website || "",
        status: initialData.status,
        investmentValue: initialData.investmentValue || 0,
      });
    } else {
      reset({
        investorName: "",
        companyName: "",
        registrationNumber: "",
        tin: "",
        countryId: "",
        sectorId: "",
        regionId: "",
        status: "active",
        investmentValue: 0,
      });
    }
  }, [initialData, reset, isOpen]);

  const onSubmit = async (data: any) => {
    try {
      if (initialData?.id) {
        await update({ id: initialData.id, data });
      } else {
        await create({ ...data, investorSince: new Date().toISOString() });
      }
      onClose();
    } catch (error) {
      console.error("Failed to save:", error);
      alert("Failed to save investor.");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Investor" : "Register New Investor"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Investor Name</label>
              <Input {...register("investorName")} placeholder="Primary contact or group name" />
              {errors.investorName && <p className="text-sm text-red-500 mt-1">{errors.investorName.message as string}</p>}
            </div>
            <div>
              <label className="text-sm font-medium">Company Name</label>
              <Input {...register("companyName")} placeholder="Registered entity name" />
              {errors.companyName && <p className="text-sm text-red-500 mt-1">{errors.companyName.message as string}</p>}
            </div>
            
            <div>
              <label className="text-sm font-medium">Country</label>
              <select {...register("countryId")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option value="">Select Country...</option>
                {countries?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
              {errors.countryId && <p className="text-sm text-red-500 mt-1">{errors.countryId.message as string}</p>}
            </div>
            <div>
              <label className="text-sm font-medium">Sector</label>
              <select {...register("sectorId")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option value="">Select Sector...</option>
                {sectors?.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
              {errors.sectorId && <p className="text-sm text-red-500 mt-1">{errors.sectorId.message as string}</p>}
            </div>

            <div>
              <label className="text-sm font-medium">Region</label>
              <select {...register("regionId")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option value="">Select Region...</option>
                {regions?.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </select>
              {errors.regionId && <p className="text-sm text-red-500 mt-1">{errors.regionId.message as string}</p>}
            </div>
            
            <div>
              <label className="text-sm font-medium">Status</label>
              <select {...register("status")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
                {statuses?.map(s => <option key={s.id} value={s.code}>{s.name}</option>)}
              </select>
              {errors.status && <p className="text-sm text-red-500 mt-1">{errors.status.message as string}</p>}
            </div>

            <div>
              <label className="text-sm font-medium">Email</label>
              <Input {...register("email")} type="email" />
              {errors.email && <p className="text-sm text-red-500 mt-1">{errors.email.message as string}</p>}
            </div>
            <div>
              <label className="text-sm font-medium">Phone</label>
              <Input {...register("phone")} />
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
            <Button variant="outline" type="button" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Investor"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
