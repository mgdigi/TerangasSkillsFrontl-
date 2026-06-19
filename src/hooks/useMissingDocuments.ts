import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { missingDocumentsService } from "../services/missing-documents.service";

export const useMissingDocuments = (params?: { search?: string; status?: string }) => {
  return useQuery({
    queryKey: ["missing-documents", params],
    queryFn: () => missingDocumentsService.getAll(params),
  });
};

export const useMissingDocumentDetails = (id: string) => {
  return useQuery({
    queryKey: ["missing-documents", id],
    queryFn: () => missingDocumentsService.getById(id),
    enabled: !!id,
  });
};

export const useUpdateMissingDocumentStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: string }) => missingDocumentsService.updateStatus(id, status),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["missing-documents"] });
      queryClient.invalidateQueries({ queryKey: ["missing-documents", variables.id] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    },
  });
};
