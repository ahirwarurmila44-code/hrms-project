import api from "../api/api";

const profileService = {
  updateProfile: async (data) => {
    const response = await api.put("/auth/profile", data);

    return response.data;
  },

  changePassword: async (data) => {
    const response = await api.put(
      "/auth/change-password",
      data
    );

    return response.data;
  },

  getActivity: async () => {
    const response = await api.get("/auth/activity");

    return response.data;
  },
};

export default profileService;