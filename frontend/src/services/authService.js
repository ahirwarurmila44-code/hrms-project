import axios from "axios";
import api from "../api/api";

const authService = {
    async login(credentials) {
        // CSRF cookie is NOT under /api
        await axios.get(
            "http://127.0.0.1:8000/sanctum/csrf-cookie",
            { withCredentials: true }
        );

        const response = await api.post("/auth/login", credentials);

        return response.data.data;
    },

    async register(data) {
        await axios.get(
            "http://127.0.0.1:8000/sanctum/csrf-cookie",
            { withCredentials: true }
        );

        const response = await api.post("/auth/register", data);

        return response.data.data;
    },

    async dashboard() {
        const response = await api.get("/auth/dashboard");
        return response.data.data;
    },

    async profile() {
        const response = await api.get("/auth/profile");
        return response.data.data;
    },

    async logout() {
        return api.post("/auth/logout");
    },
};

export default authService;