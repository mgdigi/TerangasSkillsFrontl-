import api from "../lib/axios";

export const requestsService = {
  async getAll(params?: { departmentId?: string; search?: string; status?: string }) {
    const response = await api.get("/administrative-requests", { params });
    return response.data;
  },

  async getStats(departmentId?: string) {
    const response = await api.get("/administrative-requests/stats", { params: { departmentId } });
    return response.data;
  },

  async getAssignedToMe() {
    const response = await api.get("/administrative-requests/assigned-to-me");
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/administrative-requests/${id}`);
    return response.data;
  },

  async updateStatus(id: string, status: string) {
    const response = await api.patch(`/administrative-requests/${id}/status`, { status });
    return response.data;
  },

  async assignAgent(id: string, agentId: string) {
    const response = await api.patch(`/administrative-requests/${id}/assign`, { agentId });
    return response.data;
  },
};
