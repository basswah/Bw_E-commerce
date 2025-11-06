import axios from "axios";
import toast from "react-hot-toast";
import { useAuthStore } from "../store/Store";

export const api = axios.create({
  baseURL: "http://localhost:5001",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (res) => res,
  (error) => {
    const stateus = error.response ? error.response.status : null;
    if (stateus === 401) {
      useAuthStore.getState().logout();
      toast.error("Session expired — please log in again.");
      window.location.href = "/login";
    } else {
      const msg =
        error.response?.data?.message || error.message || "An error occurred";
      toast.error(msg);
    }
    return Promise.reject(error);
  }
);
