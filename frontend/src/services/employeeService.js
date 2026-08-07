import axios from "axios";
import api from "../api/api";

const employeeService = {

    // Get all employees
    getEmployees(params = {}) {
        return api.get("/employees", { params });
    },

    // Get employee
    getEmployee(id) {
        return api.get(`/employees/${id}`);
    },

    // Create employee

    async createEmployee(data) {

        await axios.get(
            "http://127.0.0.1:8000/sanctum/csrf-cookie",
            {
                withCredentials: true,
            }
        );

        const res = await api.post(
            "/employees",
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );

        return res;
    },

    // Update employee
    // updateEmployee(id, data) {
    //     return api.post(`/employees/${id}`, data, {
    //         headers: {
    //             "Content-Type": "multipart/form-data",
    //         },
    //     });
    // },

    async updateEmployee(id, data) {

        await axios.get(
            "http://127.0.0.1:8000/sanctum/csrf-cookie",
            {
                withCredentials: true,
            }
        );

        data.append("_method", "PUT");

        return api.post(
            `/employees/${id}`,
            data,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            }
        );

    },

    // Delete employee
    deleteEmployee(id) {
        return api.delete(`/employees/${id}`);
    },

    // Department Dropdown
    getDepartments() {
        return api.get("/departments/dropdown");
    },

    // Designation Dropdown
    getDesignations() {
        return api.get("/designations/dropdown");
    },

};

export default employeeService;