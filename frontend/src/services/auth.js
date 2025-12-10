// frontend/src/services/auth.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/auth", // adjust backend URL
});

// Attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) req.headers.Authorization = `Bearer ${token}`;
  return req;
});

export const authAPI = {
  login: (data) => API.post("/login", data),
  register: (data) => API.post("/register", data),
  getMe: () => API.get("/me"),
};
