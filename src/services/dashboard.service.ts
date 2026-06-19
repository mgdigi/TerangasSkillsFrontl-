import api from "../lib/axios";

export const dashboardService = {
  async getStatistics() {
    const response = await api.get("/dashboard/statistics");
    return response.data;
  },

  async getAnalytics() {
    const response = await api.get("/dashboard/analytics");
    return response.data;
  },
};
