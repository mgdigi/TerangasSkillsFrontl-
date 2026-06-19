import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { investmentProjectsService } from "../services/investment-projects.service";

export const useInvestmentProjects = (params?: { search?: string; status?: string }) => {
  return useQuery({
    queryKey: ["investment-projects", params],
    queryFn: () => investmentProjectsService.getAll(params),
  });
};

export const useInvestmentProjectsStats = () => {
  return useQuery({
    queryKey: ["investment-projects-stats"],
    queryFn: () => investmentProjectsService.getStats(),
  });
};

export const useInvestmentProjectDetails = (id: string) => {
  return useQuery({
    queryKey: ["investment-projects", id],
    queryFn: () => investmentProjectsService.getById(id),
    enabled: !!id,
  });
};

export const useCreateInvestmentProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => investmentProjectsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["investment-projects"] });
      queryClient.invalidateQueries({ queryKey: ["investment-projects-stats"] });
    },
  });
};

export const useUpdateInvestmentProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => investmentProjectsService.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["investment-projects"] });
      queryClient.invalidateQueries({ queryKey: ["investment-projects", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["investment-projects-stats"] });
    },
  });
};

export const useDeleteInvestmentProject = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => investmentProjectsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["investment-projects"] });
      queryClient.invalidateQueries({ queryKey: ["investment-projects-stats"] });
    },
  });
};

