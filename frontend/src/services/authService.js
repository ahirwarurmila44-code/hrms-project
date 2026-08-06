import axios from "axios";
import api from "../api/api";

const authService = {
    async login(credentials) {
        // CSRF cookie is NOT under /api
        await axios.get(
            "http://127.0.0.1:8000/sanctum/csrf-cookie",
            { withCredentials: true }
        );

        const response = await api.post("/login", credentials);
        return response.data.data;
    },

    async register(data) {
        await axios.get(
            "http://127.0.0.1:8000/sanctum/csrf-cookie",
            { withCredentials: true }
        );

        const response = await api.post("/register", data);

        return response.data.data;
    },

    async dashboard() {
        const response = await api.get("/dashboard");
        return response.data.data;
    },

    async profile() {
        const response = await api.get("/profile");
        return response.data.data;
    },

    async logout() {
        return api.post("/logout");
    },
};

export default authService;