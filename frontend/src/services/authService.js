import api from "../api/api";

const authService = {
    /**
     * ========================================================
     * LOGIN
     * ========================================================
     */
    async login(credentials) {
        const response = await api.post(
            "/auth/login",
            credentials
        );

        return response.data.data;
    },

    /**
     * ========================================================
     * REGISTER
     * ========================================================
     */
    async register(data) {
        const response = await api.post(
            "/auth/register",
            data
        );

        return response.data.data;
    },

    /**
     * ========================================================
     * CURRENT AUTHENTICATED USER
     * ========================================================
     *
     * Used for:
     * - Application startup
     * - Page refresh
     * - Token validation
     */
    async me() {
        const response = await api.get(
            "/auth/me"
        );

        return response.data.data;
    },

    /**
     * ========================================================
     * DASHBOARD
     * ========================================================
     *
     * This is NOT used to check authentication.
     *
     * It is only for dashboard data.
     */
    async dashboard() {
        const response = await api.get(
            "/dashboard"
        );

        return response.data.data;
    },

    /**
     * ========================================================
     * PROFILE
     * ========================================================
     */
    async profile() {
        const response = await api.get(
            "/auth/profile"
        );

        return response.data.data;
    },

    /**
     * ========================================================
     * LOGOUT
     * ========================================================
     */
    async logout() {
        const response = await api.post(
            "/auth/logout"
        );

        return response.data;
    },
};

export default authService;