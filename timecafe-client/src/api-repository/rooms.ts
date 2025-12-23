import { api } from "../api/api";
import type { TBooking } from "./bookings";

export type TService = {
  id: number;
  name: string;
  price: number;
};

export type TRoom = {
  description: string;
  id: number;
  name: string;
  picture: string;
  price: number;
  bookings: TBooking[];
  services: TService[];
};

export const getAllRooms = async () => {
  return await api.get<TRoom[]>("/rooms");
};

export const getRoom = async (roomId: number) => {
  return await api.get<TRoom>(`/rooms/${roomId}`);
};
