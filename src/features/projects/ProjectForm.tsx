import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Project, ProjectSchema } from "../../types/project";
import { useProjects } from "../../hooks/useProjects";
import { useMasterData } from "../../hooks/useMasterData";
import { useInvestors } from "../../hooks/useInvestors";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ProjectFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: Project | null;
}

export const ProjectForm = ({ isOpen, onClose, initialData }: ProjectFormProps) => {
  const { create, update } = useProjects();
  
  // Fetch required master data for lookups
  const { investors } = useInvestors();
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
    resolver: zodResolver(ProjectSchema.omit({ id: true, createdAt: true, updatedAt: true, isDeleted: true })),
    defaultValues: {
      projectName: "",
      projectCode: "",
      investorId: "",
      investorName: "",
      sectorId: "",
      sectorName: "",
      regionId: "",
      regionName: "",
      investmentCommitment: 0,
      completionPercentage: 0,
      status: "active",
    },
  });

  const investorId = watch("investorId");
  const sectorId = watch("sectorId");
  const regionId = watch("regionId");
  const currentStatusId = watch("currentStatusId");

  useEffect(() => {
    if (investorId && investors) {
      const i = investors.find(x => x.id === investorId);
      if (i) setValue("investorName", i.investorName);
    }
  }, [investorId, investors, setValue]);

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
    if (currentStatusId && statuses) {
      const s = statuses.find(x => x.id === currentStatusId);
      if (s) setValue("currentStatusName", s.name);
    }
  }, [currentStatusId, statuses, setValue]);

  useEffect(() => {
    if (initialData) {
      reset({
        projectName: initialData.projectName,
        projectCode: initialData.projectCode,
        investorId: initialData.investorId,
        investorName: initialData.investorName || "",
        sectorId: initialData.sectorId,
        sectorName: initialData.sectorName || "",
        regionId: initialData.regionId,
        regionName: initialData.regionName || "",
        investmentCommitment: initialData.investmentCommitment || 0,
        completionPercentage: initialData.completionPercentage || 0,
        currentStatusId: initialData.currentStatusId || "",
        currentStatusName: initialData.currentStatusName || "",
        status: initialData.status,
      });
    } else {
      reset({
        projectName: "",
        projectCode: "",
        investorId: "",
        sectorId: "",
        regionId: "",
        investmentCommitment: 0,
        completionPercentage: 0,
        currentStatusId: "",
        status: "active",
      });
    }
  }, [initialData, reset, isOpen]);

  const onSubmit = async (data: any) => {
    try {
      if (initialData?.id) {
        await update({ id: initialData.id, data });
      } else {
        await create(data);
      }
      onClose();
    } catch (error) {
      console.error("Failed to save:", error);
      alert("Failed to save project.");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Project" : "Add New Project"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium">Project Name</label>
              <Input {...register("projectName")} placeholder="Enter project name" />
              {errors.projectName && <p className="text-sm text-red-500 mt-1">{errors.projectName.message as string}</p>}
            </div>
            <div>
              <label className="text-sm font-medium">Project Code</label>
              <Input {...register("projectCode")} placeholder="e.g., PRJ-2024-001" />
              {errors.projectCode && <p className="text-sm text-red-500 mt-1">{errors.projectCode.message as string}</p>}
            </div>
            
            <div className="md:col-span-2">
              <label className="text-sm font-medium">Investor</label>
              <select {...register("investorId")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option value="">Select Investor...</option>
                {investors?.map(i => <option key={i.id} value={i.id}>{i.investorName} ({i.companyName})</option>)}
              </select>
              {errors.investorId && <p className="text-sm text-red-500 mt-1">{errors.investorId.message as string}</p>}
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
              <label className="text-sm font-medium">Investment Commitment (USD)</label>
              <Input {...register("investmentCommitment", { valueAsNumber: true })} type="number" min="0" />
            </div>

            <div>
              <label className="text-sm font-medium">Completion Percentage (%)</label>
              <Input {...register("completionPercentage", { valueAsNumber: true })} type="number" min="0" max="100" />
            </div>

            <div>
              <label className="text-sm font-medium">Current Status</label>
              <select {...register("currentStatusId")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option value="">Select Status...</option>
                {statuses?.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
            
            <div>
              <label className="text-sm font-medium">Record Status</label>
              <select {...register("status")} className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-4 border-t border-slate-100">
            <Button variant="outline" type="button" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save Project"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
