import axios from "axios";

const api = axios.create({
  withCredentials: true,
  baseURL: `${import.meta.env.VITE_API_URL}/api`,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
  },
});

// interceptor
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("accessToken");
  const clientId = localStorage.getItem("clientId");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  if (clientId) {
    config.headers["x-client-id"] = clientId;
  }

  return config;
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
