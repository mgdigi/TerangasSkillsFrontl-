import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { complaintsService } from "../services/complaints.service";

export const useComplaints = (params?: { search?: string; status?: string }) => {
  return useQuery({
    queryKey: ["complaints", params],
    queryFn: () => complaintsService.getAll(params),
  });
};

export const useComplaintDetails = (id: string) => {
  return useQuery({
    queryKey: ["complaints", id],
    queryFn: () => complaintsService.getById(id),
    enabled: !!id,
  });
};

export const useUpdateComplaintStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => complaintsService.updateStatus(id, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["complaints"] });
      queryClient.invalidateQueries({ queryKey: ["complaints", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
};
