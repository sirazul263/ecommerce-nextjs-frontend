import axiosInstance from "@/lib/axiosInstance";
import { useAuthStore } from "@/store/useAuthStore";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import Error from "next/error";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const useLogout = () => {
  const router = useRouter();
  const queryClient = useQueryClient();
  const mutation = useMutation<ResponseType, Error>({
    mutationFn: async () => {
      const response = await axiosInstance.post("/auth/logout");
      if (response.status !== 200) {
        throw new Error({ message: "Failed to logout", statusCode: 500 });
      }
      const { clearAuth } = useAuthStore.getState();
      clearAuth();
      return response.data;
    },
    onSuccess: () => {
      toast.success("Logged out successfully!");
      router.refresh();
      queryClient.invalidateQueries();
    },
    onError: (e) => {
      toast.error("Failed to logout!");
    },
  });
  return mutation;
};
