import axios from "axios";

export const API_BASE_URL = "http://localhost:8080/api";

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true, // Quan trọng để gửi kèm cookie HttpOnly
    headers: {
        "Content-Type": "application/json"
    }
});

// Hàm hỗ trợ lấy cookie (export để fetch thủ công gửi Bearer giống axios)
export const getCookie = (name) => {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
};

api.interceptors.request.use(
  (config) => {
    // Đã bỏ localStorage, lấy từ Cookie (JWT)
    const token = getCookie('token'); 
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;