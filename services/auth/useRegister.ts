import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { getErrorMessage, getMessage } from "@/lib/utils";
import axiosInstance from "@/lib/axiosInstance";

interface RegisterPayload {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}
interface ResponseType {
  // Response HTTP status (e.g., 200)
  status: number; // API's custom status
  message: string;
  token: string;
}
export const useRegister = () => {
  const mutation = useMutation<ResponseType, Error, RegisterPayload>({
    mutationFn: async (payload) => {
      const response = await axiosInstance.post(`/auth/register`, payload);
      if (![200, 201].includes(response.status) || response.data.status !== 1) {
        throw new Error(
          ![200, 201].includes(response.status)
            ? getErrorMessage(response)
            : getMessage(response.data)
        );
      }
      return response.data;
    },
    onSuccess: (data) => {
      toast.success("Registered Successfully!");
    },
    onError: () => {
      toast.error("Failed to register");
    },
  });

  return mutation;
};
