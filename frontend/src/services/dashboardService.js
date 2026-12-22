import api from "../api/api";

const dashboardService = {
<<<<<<< Updated upstream
  superAdmin: () => {
    return api.get("/dashboard/super-admin");
  },
};

export default dashboardService;
=======
    getDashboard: async () => {
        const response = await api.get("/dashboard");

        return response.data;
    },
};

export default dashboardService;
>>>>>>> Stashed changes
