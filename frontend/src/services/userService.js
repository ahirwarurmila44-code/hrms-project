import api from "../api/api";

const userService = {
  getAll: async (params = {}) => {
    return api.get("/users", {
      params,
    });
  },

  getById: async (id) => {
    return api.get(`/users/${id}`);
  },

  create: async (data) => {
    return api.post("/users", data);
  },

  update: async (id, data) => {
    return api.put(`/users/${id}`, data);
  },

  delete: async (id) => {
    return api.delete(`/users/${id}`);
  },
};

export default userService;