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
    const isPostJobsRequest =
      config.method === "post" && config.url?.endsWith("jobs"); //Add Bearer token only for jobs creation

    if (token && isPostJobsRequest) {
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

    if (status === 401 && currentPath !== "/sign-in") {
      Cookies.remove("authToken");
      window.location.href = "/sign-in"; // OR use router.push("/sign-in")
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
