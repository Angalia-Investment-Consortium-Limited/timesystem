import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { projectRepo } from "../services/repositories/projectRepository";
import { Project } from "../types/project";

export const useProjects = () => {
  const queryClient = useQueryClient();
  const queryKey = ["projects"];

  const { data: projects, isLoading, error } = useQuery({
    queryKey,
    queryFn: () => projectRepo.getAll(),
  });

  const createMutation = useMutation({
    mutationFn: (data: Omit<Project, "id">) => projectRepo.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Project> }) =>
      projectRepo.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => projectRepo.softDelete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
    },
  });

  return {
    projects,
    isLoading,
    error,
    create: createMutation.mutateAsync,
    update: updateMutation.mutateAsync,
    remove: deleteMutation.mutateAsync,
  };
};

export const useProject = (id: string | undefined) => {
  return useQuery({
    queryKey: ["project", id],
    queryFn: () => (id ? projectRepo.getById(id) : null),
    enabled: !!id,
  });
};
