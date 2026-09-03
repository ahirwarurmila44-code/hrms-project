import api from "../api/api";

const dashboardService = {
  superAdmin: () => {
    return api.get("/dashboard/super-admin");
  },
};

export default dashboardService;
