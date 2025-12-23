import { api } from "../api/api";

export type TUser = {
  id: number;
  username: string;
  created_at: string;
};

export const getUserProfil = async () => {
  return await api.get<TUser>("/users/profile");
};
