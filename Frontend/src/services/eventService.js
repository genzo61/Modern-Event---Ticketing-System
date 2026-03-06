import api from "./api";

export const eventService = {
  getAllEvents: async () => {
    const response = await api.get("/events");
    return response.data;
  },
  getEventById: async (id) => {
    const response = await api.get(`/events/${id}`);
    return response.data;
  },
  createEvent: async (organizerId, eventData) => {
    const response = await api.post(`/events/${organizerId}`, eventData);
    return response.data;
  },
  updateEvent: async (id, eventData) => {
    const response = await api.put(`/events/${id}`, eventData);
    return response.data;
  },
  deleteEvent: async (id) => {
    await api.delete(`/events/${id}`);
  },
};

export const categoryService = {
  getAllCategories: async () => {
    const response = await api.get("/categories");
    return response.data;
  },
  getCategoryById: async (id) => {
    const response = await api.get(`/categories/${id}`);
    return response.data;
  },
  createCategory: async (categoryData) => {
    const response = await api.post("/categories", categoryData);
    return response.data;
  },
};
