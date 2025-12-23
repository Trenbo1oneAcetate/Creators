import { api } from "../api/api";
import type { TRoom } from "./rooms";

export type TService = {
  id: number;
  name: string;
  price: number;
};

export type TBooking = {
  created_at: string;
  slot_time: string;
  date: string;
  id: number;
  services: TService[];
  room: TRoom;
  user_id: number;
};

export type TBookRoom = {
  room_id: number;
  service_ids: number[];
  slot_time: string;
  date: string;
};

export const getRoomByDate = async (roomId: number, date: string) => {
  return await api.get<TBooking[]>("/bookings", {
    params: {
      room_id: roomId,
      date,
    },
  });
};

export const bookRoom = async (data: TBookRoom) => {
  return await api.post<TBooking>("/bookings", data);
};

export const getUserBookings = async () => {
  return await api.get<TBooking[]>(`/users/bookings`);
};
