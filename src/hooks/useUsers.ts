import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { usersService } from "../services/users.service";

export const useUsers = (params?: { role?: string; search?: string }) => {
  return useQuery({
    queryKey: ["users", params],
    queryFn: () => usersService.getAll(params),
  });
};

export const useCitizensStats = () => {
  return useQuery({
    queryKey: ["citizens-stats"],
    queryFn: () => usersService.getCitizensStats(),
  });
};

export const useAgentsStats = () => {
  return useQuery({
    queryKey: ["agents-stats"],
    queryFn: () => usersService.getAgentsStats(),
  });
};

export const useUserDetails = (id: string) => {
  return useQuery({
    queryKey: ["users", id],
    queryFn: () => usersService.getById(id),
    enabled: !!id,
  });
};

export const useToggleUserStatus = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => usersService.toggleStatus(id),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["users", id] });
      queryClient.invalidateQueries({ queryKey: ["citizens-stats"] });
    },
  });
};

export const useCreateUser = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: any) => usersService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      queryClient.invalidateQueries({ queryKey: ["agents-stats"] });
      queryClient.invalidateQueries({ queryKey: ["citizens-stats"] });
    },
  });
};

