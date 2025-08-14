import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import axiosInstance from "@/lib/axiosInstance";

interface UserPayload {
  email: string;
}
interface ResponseType {
  status: number;
  message: string;
}
export const useForgotPassword = () => {
  const mutation = useMutation<ResponseType, Error, UserPayload>({
    mutationFn: async (payload) => {
      const response = await axiosInstance.post(
        `/auth/forgot-password`,
        payload
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success(
        "A verification email has been sent to your email address!"
      );
    },
    onError: () => {
      toast.error("Something went wrong");
    },
  });

  return mutation;
};
