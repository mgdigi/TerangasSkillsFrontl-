import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { requestsService } from "../services/requests.service";

export const useRequests = (params?: { departmentId?: string; search?: string; status?: string }) => {
  return useQuery({
    queryKey: ["requests", params],
    queryFn: () => requestsService.getAll(params),
  });
};

export const useRequestsStats = (departmentId?: string) => {
  return useQuery({
    queryKey: ["requests-stats", departmentId],
    queryFn: () => requestsService.getStats(departmentId),
  });
};

export const useAssignedRequests = () => {
  return useQuery({
    queryKey: ["assigned-requests"],
    queryFn: () => requestsService.getAssignedToMe(),
  });
};

export const useRequestDetails = (id: string) => {
  return useQuery({
    queryKey: ["requests", id],
    queryFn: () => requestsService.getById(id),
    enabled: !!id,
  });
};

export const useUpdateRequestStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => requestsService.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["requests"] });
      queryClient.invalidateQueries({ queryKey: ["requests-stats"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
};

export const useAssignRequest = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, agentId }: { id: string; agentId: string }) => requestsService.assignAgent(id, agentId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["requests"] });
      queryClient.invalidateQueries({ queryKey: ["requests", variables.id] });
    },
  });
};
