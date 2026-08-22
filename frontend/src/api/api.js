import axios from "axios";

const api = axios.create({
    baseURL:
        import.meta.env.VITE_API_URL ||
        "http://127.0.0.1:8000/api",

    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
});

/**
 * ============================================================
 * REQUEST INTERCEPTOR
 * ============================================================
 */
api.interceptors.request.use(
    (config) => {
        const token =
            localStorage.getItem("hrms_token");

        if (token) {
            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * ============================================================
 * RESPONSE INTERCEPTOR
 * ============================================================
 */
api.interceptors.response.use(
    (response) => response,

    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("hrms_token");
            localStorage.removeItem("hrms_user");
        }

        return Promise.reject(error);
    }
);

export default api;