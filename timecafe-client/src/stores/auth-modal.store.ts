import { create } from "zustand";
import type { TUser } from "../api-repository/user";

interface AuthState {
  isModalOpen: boolean;
  authType: "login" | "registration";
  user: TUser | null;
  switchModal: (value: boolean) => void;
  switchAuthType: (value: "login" | "registration") => void;
  setUser: (value: TUser | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  isModalOpen: false,
  authType: "login",
  user: null,
  switchModal: (value: boolean) => set({ isModalOpen: value }),
  setUser: (value: TUser | null) => set({ user: value }),
  switchAuthType: (value: "login" | "registration") => set({ authType: value }),
}));
