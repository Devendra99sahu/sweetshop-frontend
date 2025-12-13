import axios from "axios";

const api = axios.create({
  baseURL: "https://sweetshop-backend-6mgs.onrender.com/", // ✅ CORRECT
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

export default api;
