import api from "../lib/axios";

export const investmentProjectsService = {
  async getAll(params?: { search?: string; status?: string }) {
    const response = await api.get("/investment-projects", { params });
    return response.data;
  },

  async getStats() {
    const response = await api.get("/investment-projects/stats");
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/investment-projects/${id}`);
    return response.data;
  },

  async create(data: any) {
    const response = await api.post("/investment-projects", data);
    return response.data;
  },

  async update(id: string, data: any) {
    const response = await api.patch(`/investment-projects/${id}`, data);
    return response.data;
  },

  async remove(id: string) {
    const response = await api.delete(`/investment-projects/${id}`);
    return response.data;
  },
};

