import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { investorRepo } from "../services/repositories/investorRepository";
import { Investor } from "../types/investor";

export const useInvestors = () => {
  const queryClient = useQueryClient();
  const queryKey = ["investors"];

  const { data: investors, isLoading, error } = useQuery({
    queryKey,
    queryFn: () => investorRepo.getAll(),
  });

  const createMutation = useMutation({
    mutationFn: (data: Omit<Investor, "id">) => investorRepo.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Investor> }) =>
      investorRepo.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => investorRepo.softDelete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return {
    investors,
    isLoading,
    error,
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    remove: deleteMutation.mutateAsync,
  };
};

export const useInvestor = (id: string | undefined) => {
  return useQuery({
    queryKey: ["investor", id],
    queryFn: () => (id ? investorRepo.getById(id) : null),
    enabled: !!id,
  });
};
