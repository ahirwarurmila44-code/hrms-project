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
    createEmployee(data) {
        return api.post("/employees", data, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
    },

    // Update employee
    updateEmployee(id, data) {
        return api.post(`/employees/${id}`, data, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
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