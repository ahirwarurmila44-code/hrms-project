import axios from "axios";

const api = axios.create({
<<<<<<< HEAD
    baseURL: "http://127.0.0.1:8000/api",
    withCredentials: true,
    withXSRFToken: true,      // IMPORTANT for Axios 1.6+
    xsrfCookieName: "XSRF-TOKEN",
    xsrfHeaderName: "X-XSRF-TOKEN",
=======
    baseURL:
        import.meta.env.VITE_API_URL ||
        "http://127.0.0.1:8000/api",

>>>>>>> origin/main
    headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
    },
});

api.interceptors.request.use(
    (config) => {

        const token =
            localStorage.getItem("hrms_token");

        if (token) {
            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    }
);

api.interceptors.response.use(
    (response) => response,

    (error) => {

        if (
            error.response?.status === 401
        ) {

            localStorage.removeItem(
                "hrms_token"
            );

            localStorage.removeItem(
                "hrms_user"
            );
        }

        return Promise.reject(error);
    }
);

export default api;