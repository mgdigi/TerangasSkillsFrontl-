import api from "../lib/axios";

export const departmentsService = {
  async getAll() {
    const response = await api.get("/departments");
    return response.data;
  },

  async getById(id: string) {
    const response = await api.get(`/departments/${id}`);
    return response.data;
  },

  async create(data: { name: string; description?: string }) {
    const response = await api.post("/departments", data);
    return response.data;
  },

  async update(id: string, data: { name?: string; description?: string }) {
    const response = await api.patch(`/departments/${id}`, data);
    return response.data;
  },

  async remove(id: string) {
    const response = await api.delete(`/departments/${id}`);
    return response.data;
  },

  async assignAgent(serviceId: string, agentId: string) {
    const response = await api.post(`/departments/${serviceId}/agents/${agentId}`);
    return response.data;
  },

  async removeAgent(serviceId: string, agentId: string) {
    const response = await api.delete(`/departments/${serviceId}/agents/${agentId}`);
    return response.data;
  },

  async getRequestTypes() {
    const response = await api.get("/departments/request-types/all");
    return response.data;
  },
};

