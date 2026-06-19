import api from "../lib/axios";

export const complaintsService = {
  async getAll(params?: { search?: string; status?: string }) {
    const response = await api.get("/complaints", { params });
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/complaints/${id}`);
    return response.data;
  },

  async updateStatus(id: string, status: string) {
    const response = await api.patch(`/complaints/${id}/status`, { status });
    return response.data;
  },
};
