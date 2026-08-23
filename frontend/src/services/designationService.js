import api from "../api/api";

const designationService = {

    /**
     * Get designations
     */
    getDesignations(params = {}) {
        return api.get("/designations", {
            params,
        });
    },

    /**
     * Get single designation
     */
    getDesignation(id) {
        return api.get(`/designations/${id}`);
    },

    /**
     * Create designation
     */
    createDesignation(data) {
        return api.post("/designations", data);
    },

    /**
     * Update designation
     */
    updateDesignation(id, data) {
        return api.put(`/designations/${id}`, data);
    },

    /**
     * Toggle status
     */
    toggleStatus(id) {
        return api.patch(`/designations/${id}/status`);
    },

    /**
     * Delete designation
     */
    deleteDesignation(id) {
        return api.delete(`/designations/${id}`);
    },

};

export default designationService;