import axios from "axios";
import { api } from "../api/api";
import type { TUser } from "./user";

export type TAuthBody = {
  username: string;
  password: string;
};

export type TRegisterRes = {
  id: number;
  message: string;
};

export type TTokensRes = {
  refresh_token: string;
  access_token: string;
  user: TUser;
};

export const register = async (body: TAuthBody) => {
  return await api.post<TRegisterRes>("/auth/register", body);
};

export const login = async (body: TAuthBody) => {
  return await api.post<TTokensRes>("/auth/login", body);
};

export const logout = async () => {
  const refreshToken = localStorage.getItem("refresh_token") || "";
  return await axios.post<TTokensRes>(
    import.meta.env.VITE_SERVER_URL + "/auth/logout",
    null,
    {
      headers: {
        Authorization: `Bearer ${refreshToken}`,
      },
    }
  );
};
