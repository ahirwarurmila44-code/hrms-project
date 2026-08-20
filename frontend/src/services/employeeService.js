import axios from "axios";

const API = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    withCredentials: true,
});

await API.get("/sanctum/csrf-cookie");

await API.post("/login", {
    email,
    password,
});

const response = await API.get("/api/user");
console.log(response.data);

export const getEmployees = (params) =>
    API.get("/employees", { params });

export const getEmployee = (id) =>
    API.get(`/employees/${id}`);

export const createEmployee = (data) =>
    API.post("/employees", data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

export const updateEmployee = (id, data) =>
    API.post(`/employees/${id}?_method=PUT`, data, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

export const deleteEmployee = (id) =>
    API.delete(`/employees/${id}`);