import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { getErrorMessage, getMessage } from "@/lib/utils";
import axiosInstance from "@/lib/axiosInstance";
interface ResetPasswordPayload {
  email: string;
  token: string;
  newPassword: string;
  newPasswordConfirmation: string;
}
interface ResponseType {
  status: number;
  message: string;
}
export const useResetPassword = () => {
  const mutation = useMutation<ResponseType, Error, ResetPasswordPayload>({
    mutationFn: async (payload) => {
      const response = await axiosInstance.post(
        `/auth/reset-password`,
        payload
      );
      if (response.status !== 200 || response.data.status !== 1) {
        throw new Error(
          response.status !== 200
            ? getErrorMessage(response)
            : getMessage(response.data)
        );
      }
      return response.data;
    },
    onSuccess: () => {
      toast.success("Password has been reset successfully!");
    },
    onError: () => {
      toast.error("Failed to reset password");
    },
  });

  return mutation;
};
