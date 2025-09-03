import axios from "axios";
import { API_URL } from "../constants/end-points";

const api = axios.create({
  // withCredentials: true,
  baseURL: API_URL,
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
    "x-client-id": "admin",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJjZjJhNjQ3YS1kMTVlLTQxYjQtOTkyNS05YTlmMTc4NjY1MTMiLCJlbWFpbCI6InZhbmJAZ21haWwuY29tIiwicm9sZSI6IkFETUlOIiwiaWF0IjoxNzU2NDUxMjE1LCJleHAiOjIxNzU2NDUxMjE1fQ.PhHlmDcuVHWTdBy_1ffHmhpbJIf8_4T0Yhd-m8SlNog",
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
