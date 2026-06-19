import api from "../lib/axios";

export const usersService = {
  async getAll(params?: { role?: string; search?: string }) {
    const response = await api.get("/users", { params });
    return response.data;
  },

  async getCitizensStats() {
    const response = await api.get("/users/citizens/stats");
    return response.data;
  },

  async getAgentsStats() {
    const response = await api.get("/users/agents/stats");
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/users/${id}`);
    return response.data;
  },

  async create(data: any) {
    const response = await api.post("/users", data);
    return response.data;
  },

  async toggleStatus(id: string) {
    const response = await api.patch(`/users/${id}/toggle-status`);
    return response.data;
  },
};

