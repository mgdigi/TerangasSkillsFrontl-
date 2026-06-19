import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { departmentsService } from "../services/departments.service";

// -------- Services (ex-Départements) --------
export const useServices = () => {
  return useQuery({
    queryKey: ["services"],
    queryFn: () => departmentsService.getAll(),
  });
};

export const useServiceDetails = (id: string) => {
  return useQuery({
    queryKey: ["services", id],
    queryFn: () => departmentsService.getById(id),
    enabled: !!id,
  });
};

export const useCreateService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: { name: string; description?: string }) =>
      departmentsService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });
};

export const useUpdateService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: { name?: string; description?: string } }) =>
      departmentsService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });
};

export const useDeleteService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => departmentsService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
    },
  });
};

export const useAssignAgentToService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ serviceId, agentId }: { serviceId: string; agentId: string }) =>
      departmentsService.assignAgent(serviceId, agentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};

export const useRemoveAgentFromService = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ serviceId, agentId }: { serviceId: string; agentId: string }) =>
      departmentsService.removeAgent(serviceId, agentId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["services"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};

// Keep backwards compat alias
export const useDepartments = useServices;

export const useRequestTypes = () => {
  return useQuery({
    queryKey: ["request-types"],
    queryFn: () => departmentsService.getRequestTypes(),
  });
};
