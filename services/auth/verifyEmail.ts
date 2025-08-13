import { getErrorMessage } from "@/lib/utils";
import axios from "axios";

interface ResponseType {
  status: number;
  message: string;
}

export const verifyEmail = async (token: string): Promise<ResponseType> => {
  try {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/verify-email?token=${token}`
    );
    return {
      status: res.status,
      message: res.data.message || "Email verified successfully",
    };
  } catch (e: any) {
    return {
      status: e?.response?.status || 500,
      message: getErrorMessage(e),
    };
  }
};
