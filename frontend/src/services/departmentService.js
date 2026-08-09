import api from "../api/api";

const departmentService = {

    /**
     * Get departments
     */
    getDepartments(params = {}) {

        return api.get(
            "/departments",
            {
                params,
            }
        );

    },

    /**
     * Get single department
     */
    getDepartment(id) {

        return api.get(
            `/departments/${id}`
        );

    },

    /**
     * Create department
     */
    createDepartment(data) {

        return api.post(
            "/departments",
            data
        );

    },

    /**
     * Update department
     */
    updateDepartment(id, data) {

        return api.put(
            `/departments/${id}`,
            data
        );

    },

    toggleStatus(id) {
        return api.patch(
            `/departments/${id}/status`
        );
    },

    /**
     * Delete department
     */
    deleteDepartment(id) {

        return api.delete(
            `/departments/${id}`
        );

    },

    getDepartmentDropdown() {
    return api.get("/departments/dropdown");
},

};

export default departmentService;