import api from "./api";

const authService = {

    // ========================================================
    // Login
    // ========================================================

    async login(credentials) {
        const response =
            await api.post(
                "/auth/login",
                credentials
            );

        return response.data.data;
    },


    // ========================================================
    // Register
    // ========================================================

    async register(data) {
        const response =
            await api.post(
                "/auth/register",
                data
            );

        return response.data.data;
    },


    // ========================================================
    // Current User
    // ========================================================

    async dashboard() {
        const response = await api.get("/auth/dashboard");
        return response.data.data;
    },

    // ========================================================
    // Profile
    // ========================================================

    async profile() {
        const response =
            await api.get(
                "/auth/profile"
            );

        return response.data.data;
    },


    // ========================================================
    // Logout
    // ========================================================

    async logout() {
        const response =
            await api.post(
                "/auth/logout"
            );

        return response.data;
    },

};

export default authService;