import api from "../api/api";

const dashboardService = {
  superAdmin: () => {
    return api.get("/dashboard/super-admin");
  },

  getDashboard: async () => {
    const response = await api.get("/dashboard");
    return response.data;
  },
};

export default dashboardService;
