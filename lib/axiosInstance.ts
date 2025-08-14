import axios from "axios";
import Cookies from "js-cookie";

const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  timeout: 60000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Add a request interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    const token = Cookies.get("authToken");
    const currentPath = window.location.pathname;
    const addToken = currentPath.includes("/profile");
    if (token && addToken) {
      config.headers.Authorization = `Bearer ${token}`;
    } else {
      delete config.headers.Authorization; // explicitly remove it if set
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add a response interceptor
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;
    const currentPath = window.location.pathname;

    if (
      status === 401 &&
      !["/login", "/register", "/profile/change-password"].includes(currentPath)
    ) {
      Cookies.remove("authToken");
      Cookies.remove("authUser");
      window.location.href = "/login"; // OR use router.push("/login")
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
