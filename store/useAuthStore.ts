import { create } from "zustand";
import Cookies from "js-cookie";

type UserInfo = {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
};

type AuthState = {
  authUser: UserInfo | null;
  authToken: string | null;
  setAuth: (authToken: string, authUser: UserInfo) => void;
  clearAuth: () => void;
};

type AuthInitialState = Partial<AuthState>;

export const useAuthStore = create<AuthState>(
  (set, get, initialState?: AuthInitialState) => ({
    authUser: initialState?.authUser || null,
    authToken: initialState?.authToken || null,

    setAuth: (authToken, authUser) => {
      Cookies.set("authToken", authToken, {
        expires: 365,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
      Cookies.set("authUser", JSON.stringify(authUser), {
        expires: 365,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
      });
      set({ authToken, authUser });
    },

    clearAuth: () => {
      Cookies.remove("authToken");
      Cookies.remove("authUser");
      set({ authToken: null, authUser: null });
    },
  })
);
