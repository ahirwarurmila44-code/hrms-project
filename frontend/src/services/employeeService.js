import axios from "axios";

import api from "../api/api";

const employeeService = {
    // Get all employees
    // getEmployees(params = {}) {
    //     return api.get("/employees", { params });
    // },

    getEmployees(params = {}) {
        return api.get("/employees", { params })
            .then((response) => {
                console.log("Full Response:", response);
                return response;
            });
    },

    // Get one employee
    getEmployee(id) {
        return api.get(`/employees/${id}`);
    },

    // Create employee
    createEmployee(data) {
        return api.post("/employees", data);
    },

    // Update employee
    updateEmployee(id, data) {
        return api.put(`/employees/${id}`, data);
    },

    // Delete employee
    deleteEmployee(id) {
        return api.delete(`/employees/${id}`);
    },
};

export default employeeService;
