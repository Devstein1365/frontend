import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach token if present (simple helper — will be used by auth flow later)
api.interceptors.request.use((config) => {
  try {
    const token = localStorage.getItem("weaPath_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  } catch (e) {}
  return config;
});

export default api;
