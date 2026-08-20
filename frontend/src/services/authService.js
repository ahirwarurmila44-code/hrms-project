import api from "../api/api";

const authService = {

    async login(credentials) {
        // Get CSRF Cookie
        await api.get("/sanctum/csrf-cookie");

        const response = await api.post("/api/auth/login", credentials);

        return response.data.data;
    },

    /**
     * Register User
     */
    async register(data) {
        try {
            await api.get("/sanctum/csrf-cookie");

            const response = await api.post("/api/auth/register", data);

            return response.data.data;
        } catch (error) {
            console.log("Register Error:", error.response);

            throw error;
        }
    },

    /**
     *  Current Logged in User
     */
    
    async dashboard() {
        const response =  await api.get("/api/auth/dashboard");

        return response.data.data;
    },

    async profile() {
        const response =  await api.get("/api/auth/profile");

        return response.data.data;
    },

    /**
     * Logout
     */
    async logout() {
        return api.post("/api/auth/logout");
    },
};

export default authService;
