import axios from "axios";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

if (import.meta.env.PROD && !configuredApiUrl) {
  throw new Error("VITE_API_URL wajib dikonfigurasi pada production.");
}

const api = axios.create({
  baseURL:
    configuredApiUrl ||
    (import.meta.env.DEV ? "http://localhost:5000/api" : undefined),
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const accessToken = window.sessionStorage.getItem("marchel_access_token");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
  }

  return config;
});

export default api;
