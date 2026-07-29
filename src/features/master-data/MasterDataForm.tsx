import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { MasterData, MasterDataSchema } from "../../types/masterData";
import { useMasterData } from "../../hooks/useMasterData";
import { MasterDataCollection } from "../../services/repositories/masterDataRepository";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface MasterDataFormProps {
  isOpen: boolean;
  onClose: () => void;
  initialData: MasterData | null;
  collection: MasterDataCollection;
}

export const MasterDataForm = ({ isOpen, onClose, initialData, collection }: MasterDataFormProps) => {
  const { create, update } = useMasterData(collection);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<any>({
    resolver: zodResolver(MasterDataSchema.omit({ id: true, createdAt: true, updatedAt: true, isDeleted: true })),
    defaultValues: {
      name: "",
      code: "",
      description: "",
      status: "active",
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        name: initialData.name,
        code: initialData.code,
        description: initialData.description || "",
        status: initialData.status,
      });
    } else {
      reset({
        name: "",
        code: "",
        description: "",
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
      alert("Failed to save master data.");
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit" : "Create"} {collection}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="text-sm font-medium">Code</label>
            <Input {...register("code")} placeholder="e.g., REG_01" />
            {errors.code && (
              <p className="text-sm text-red-500 mt-1">{errors.code.message as string}</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium">Name</label>
            <Input {...register("name")} placeholder="e.g., Dar es Salaam" />
            {errors.name && (
              <p className="text-sm text-red-500 mt-1">{errors.name.message as string}</p>
            )}
          </div>
          <div>
            <label className="text-sm font-medium">Description</label>
            <Input {...register("description")} placeholder="Optional description" />
          </div>
          <div>
            <label className="text-sm font-medium">Status</label>
            <select
              {...register("status")}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
            {errors.status && (
              <p className="text-sm text-red-500 mt-1">{errors.status.message as string}</p>
            )}
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button variant="outline" type="button" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Saving..." : "Save"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
