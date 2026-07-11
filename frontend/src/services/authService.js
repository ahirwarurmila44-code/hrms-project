import api from "./api";

const getCsrfCookie = async () => {
    return await api.get("/sanctum/csrf-cookie");
};

const login = async (credentials) => {
    await getCsrfCookie();

    const response = await api.post("/login", credentials);

    return response.data;
};

const register = async (userData) => {
    await getCsrfCookie();

    const response = await api.post("/register", userData);

    return response.data;
};

const logout = async () => {
    const response = await api.post("/api/logout");

    return response.data;
};

const getUser = async () => {
    const response = await api.get("/api/user");

    return response.data;
};

const authService = {
    getCsrfCookie,
    login,
    register,
    logout,
    getUser,
};

export default authService;