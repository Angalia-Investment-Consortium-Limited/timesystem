import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getMasterDataRepo, MasterDataCollection } from "../services/repositories/masterDataRepository";
import { MasterData } from "../types/masterData";

export const useMasterData = (collectionName: MasterDataCollection) => {
  const queryClient = useQueryClient();
  const repo = getMasterDataRepo(collectionName);
  const queryKey = [collectionName];

  const { data: items, isLoading, error } = useQuery({
    queryKey,
    queryFn: () => repo.getAll(),
  });

  const createMutation = useMutation({
    mutationFn: (data: Omit<MasterData, "id">) => repo.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<MasterData> }) =>
      repo.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => repo.softDelete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return {
    items,
    isLoading,
    error,
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    remove: deleteMutation.mutateAsync,
  };
};
