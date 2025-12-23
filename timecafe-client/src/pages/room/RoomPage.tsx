import { useParams } from "react-router-dom";
import styles from "./RoomPage.module.css";
import { getRoom, type TRoom } from "../../api-repository/rooms";
import { useCallback, useEffect, useState } from "react";
import Button from "../../components/button/Button";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import {
  bookRoom,
  getRoomByDate,
  type TBooking,
} from "../../api-repository/bookings";
import { isAxiosError } from "axios";
import { useAuthStore } from "../../stores/auth-modal.store";

type ValuePiece = Date | null;

type Value = ValuePiece | [ValuePiece, ValuePiece];

const times = [
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
  "23:00",
];

export default function RoomPage() {
  const { id } = useParams();

  const getLocalMidnight = (d: Date): Date => {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  };

  const user = useAuthStore((store) => store.user);
  const switchModal = useAuthStore((store) => store.switchModal);

  const [room, setRoom] = useState<TRoom>();
  const [selectedServices, setSelectedServices] = useState<number[]>([]);
  const [date, onDateChange] = useState<Date>(getLocalMidnight(new Date()));
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [busySlots, setBusySlots] = useState<string[]>([]);

  const updateBusySlots = useCallback(
    (bookings: TBooking[], selectedDate: Date) => {
      const slots = bookings
        .filter((b) => isSameDate(selectedDate, b.date))
        .map((b) => b.slot_time);

      setBusySlots(slots);
    },
    []
  );

  const fetchRoom = useCallback(async () => {
    if (!id) return;
    const { data } = await getRoom(Number(id));
    setRoom(data);

    updateBusySlots(data.bookings, date);
  }, []);

  const fetchBookingsByDate = async (roomId: number, date: Date) => {
    const { data } = await getRoomByDate(roomId, date.toISOString());
    updateBusySlots(data, date);
  };

  const isSameDate = (jsDate: Date, isoString: string) => {
    const d = new Date(isoString);
    return (
      jsDate.getUTCFullYear() === d.getUTCFullYear() &&
      jsDate.getUTCMonth() === d.getUTCMonth() &&
      jsDate.getUTCDate() === d.getUTCDate()
    );
  };

  const handleData = (v: Value) => {
    const selectedDate: Date | null = Array.isArray(v) ? v[0] : v;
    if (!selectedDate || !id) return;

    onDateChange(selectedDate);
    fetchBookingsByDate(+id, selectedDate);
  };

  const handleSelectSlot = (time: string) => {
    setSelectedSlot(time);
  };

  const handleSelectService = (serviceId: number) => {
    setSelectedServices((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [serviceId, ...prev]
    );
  };

  const handleBookRoom = async () => {
    try {
      if (!user) return switchModal(true);
      if (!id || !selectedSlot) return;
      const body = {
        room_id: Number(id),
        service_ids: selectedServices,
        slot_time: selectedSlot,
        date: date.toISOString(),
      };
      const slot = await bookRoom(body);

      setSelectedServices([]);
      setSelectedSlot(null);
      setBusySlots([...busySlots, slot.data.slot_time]);
    } catch (error) {
      if (isAxiosError(error)) {
        alert(error.response?.data.error ?? "Что-то пошло не так");
      }
    }
  };

  useEffect(() => {
    fetchRoom();
  }, []);

  function isBeforeToday(date: Date): boolean {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(date);
    target.setHours(0, 0, 0, 0);

    return target < today;
  }

  return (
    <div className={styles.page}>
      <div className="container">
        <section>
          <div className={styles.text}>
            <h1 className={styles.title}>{room?.name}</h1>
            <p className={styles.subtitle}>{room?.description}</p>
            <span className={styles.price}>{room?.price} ₽ за час</span>

            <div className={styles.schedule}>
              <Calendar
                returnValue={"range"}
                locale={"ru-RU"}
                onChange={handleData}
                value={date}
              />
              <ul className={styles.schedule_time}>
                {times.map((time) => (
                  <li key={time}>
                    <button
                      type="button"
                      className={`${styles.schedule_time_item} ${
                        selectedSlot === time
                          ? styles.schedule_time_selected
                          : ""
                      } ${
                        busySlots.includes(time)
                          ? styles.schedule_time_busy
                          : ""
                      }`}
                      disabled={busySlots.includes(time)}
                      onClick={() => handleSelectSlot(time)}
                    >
                      {time}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.services}>
              <h2 className={styles.services_title}>Дополнительные опции</h2>
              <ul className={styles.services_list}>
                {room?.services.map((i) => {
                  return (
                    <li className={styles.services_item} key={i.id}>
                      <span className={styles.services_item_name}>
                        {i.name}
                      </span>
                      <button
                        className={`${styles.services_item_btn} ${
                          selectedServices.includes(i.id)
                            ? styles.services_item_btn_selected
                            : ""
                        }`}
                        onClick={() => handleSelectService(i.id)}
                      >
                        +{i.price} / час{" "}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <div className={styles.submit}>
            <Button
              type="solid"
              size={"22"}
              disabled={!selectedSlot || isBeforeToday(date)}
              onClick={handleBookRoom}
            >
              Забронировать
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
