import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import axiosInstance from "@/lib/axiosInstance";
import { useLogout } from "./useLogout";

interface UserPayload {
  currentPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}
interface ResponseType {
  // Response HTTP status (e.g., 200)
  status: number; // Your API's custom status
  message: string;
}
export const useChangePassword = () => {
  const { mutate: logout } = useLogout();
  const mutation = useMutation<ResponseType, Error, UserPayload>({
    mutationFn: async (payload) => {
      const response = await axiosInstance.post(
        `/auth/change-password`,
        payload
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("Password Changed Successfully!");
      logout();
    },
    onError: () => {
      toast.error("Failed to change password");
    },
  });

  return mutation;
};
