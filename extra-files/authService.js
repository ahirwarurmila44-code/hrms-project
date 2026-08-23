import api from "../api/api";

const authService = {
    /**
     * Login
     */
    async login(credentials) {
        const response = await api.post(
            "/auth/login",
            credentials
        );

        return response.data.data;
    },

    /**
     * Register
     */
    async register(data) {
        const response = await api.post(
            "/auth/register",
            data
        );

        return response.data.data;
    },

    /**
     * Get authenticated user
     */
    async me() {
        const response = await api.get(
            "/auth/me"
        );

        return response.data.data;
    },

    /**
     * Get user profile
     *
     * Currently using the authenticated-user endpoint.
     */
    async profile() {
        const response = await api.get(
            "/auth/me"
        );

        return response.data.data;
    },

    /**
     * Dashboard
     */
    async dashboard() {
        const response = await api.get(
            "/dashboard"
        );

        return response.data.data;
    },

    /**
     * Logout
     */
    async logout() {
        const response = await api.post(
            "/auth/logout"
        );

        return response.data;
    },
};

export default authService;