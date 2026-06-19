import api from "../lib/axios";

export const missingDocumentsService = {
  async getAll(params?: { search?: string; status?: string }) {
    const response = await api.get("/missing-documents", { params });
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/missing-documents/${id}`);
    return response.data;
  },

  async updateStatus(id: string, status: string) {
    const response = await api.patch(`/missing-documents/${id}/status`, { status });
    return response.data;
  },
};
