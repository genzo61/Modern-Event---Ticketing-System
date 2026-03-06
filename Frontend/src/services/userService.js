import api from "./api";

const userService = {
  register: async (userData) => {
    const response = await api.post("/users/register", userData);
    return response.data;
  },
  login: async (loginData) => {
    const response = await api.post("/users/login", loginData);
    return response.data;
  },
};

export default userService;
