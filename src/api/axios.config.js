import axios from "axios";

const AxiosInstance = axios.create({
  baseURL: "https://assignment-11-server-one-opal.vercel.app/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Add token per request
AxiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

AxiosInstance.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export {AxiosInstance}