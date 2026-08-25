import api from "../api/api";
const authService = {
      login: async (credentials) => {
    const response = await api.post("/auth/login", credentials);

    return response.data;
  },

    async register(data) {
        const response = await api.post(
            "/auth/register",
            data
        );

        return response.data.data;
    },

    async me() {
        const response = await api.get(
            "/auth/me"
        );

        return response.data.data;
    },

    async profile() {
        const response = await api.get(
            "/auth/me"
        );

        return response.data.data;
    },

    async dashboard() {
        const response = await api.get(
            "/dashboard"
        );

        return response.data.data;
    },

    async logout() {
        const response = await api.post(
            "/auth/logout"
        );

        return response.data;
    },
};

export default authService;