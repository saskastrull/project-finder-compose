// Creates a reusable Axios instance for all API calls
// Automatically prefixes requests with the backend base URL
import axios, { type InternalAxiosRequestConfig } from "axios";

const api = axios.create({
  baseURL: "http://localhost:6767",
});

// Request interceptor:
// Runs before every outgoing request
// Adds JWT token to Authorization header if available
// Skips adding token for the login endpoint
api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = localStorage.getItem("token");

  if (token && config.url && !config.url.includes("/api/auth/login")) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;