import axios from "axios";
import { API_URL } from "../constants/end-points";

const api = axios.create({
  // withCredentials: true,
  baseURL: API_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error.code === "ERR_NETWORK") {
      alert("Please try again!");
    }
    return Promise.reject(error);
  },
);

export default api;
