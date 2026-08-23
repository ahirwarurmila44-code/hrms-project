import axios from "axios";
import api from "../api/api";

const authService = {
<<<<<<< HEAD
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
=======
    /**
     * Login
     */
    async login(credentials) {
        const response = await api.post(
            "/auth/login",
            credentials
        );
>>>>>>> origin/main

        return response.data.data;
    },

<<<<<<< HEAD
    async dashboard() {
        const response = await api.get("/dashboard");
=======
    /**
     * Register
     */
    async register(data) {
        const response = await api.post(
            "/auth/register",
            data
        );

>>>>>>> origin/main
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
<<<<<<< HEAD
        const response = await api.get("/profile");
=======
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

>>>>>>> origin/main
        return response.data.data;
    },

    async logout() {
<<<<<<< HEAD
        return api.post("/logout");
=======
        const response = await api.post(
            "/auth/logout"
        );

        return response.data;
>>>>>>> origin/main
    },
};

export default authService;