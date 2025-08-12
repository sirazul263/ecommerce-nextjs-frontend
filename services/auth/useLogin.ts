import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { getErrorMessage, getMessage } from "@/lib/utils";
import Cookies from "js-cookie";
import axiosInstance from "@/lib/axiosInstance";

interface LoginPayload {
  email: string;
  password: string;
}
interface ResponseType {
  // Response HTTP status (e.g., 200)
  status: number; // API's custom status
  message: string;
  token: string;
}
export const useLogin = () => {
  const mutation = useMutation<ResponseType, Error, LoginPayload>({
    mutationFn: async (payload) => {
      const response = await axiosInstance.post(`auth/login`, payload);
      if (response.status !== 200 || response.data.status !== 1) {
        throw new Error(
          response.status !== 200
            ? getErrorMessage(response)
            : getMessage(response.data)
        );
      }
      return response.data;
    },
    onSuccess: (data) => {
      Cookies.set("authToken", data.token, {
        expires: 365, // Expires in 7 days
        secure: process.env.NODE_ENV === "production", // Only use secure cookies in production
        sameSite: "strict", // Prevent CSRF attacks
      });

      toast.success("Logged In Successfully!");
      window.location.href = "/";
    },
    onError: () => {
      toast.error("Failed to login");
    },
  });

  return mutation;
};
