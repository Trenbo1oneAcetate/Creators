import { useCallback, useEffect, useState } from "react";
import Button from "../../components/button/Button";
import styles from "./ProfilePage.module.css";
import { getUserBookings, type TBooking } from "../../api-repository/bookings";
import { logout } from "../../api-repository/auth";
import { isAxiosError } from "axios";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../stores/auth-modal.store";

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const setUser = useAuthStore((state) => state.setUser);

  const [bookings, setBookings] = useState<TBooking[]>([]);

  const navigate = useNavigate();

  const fetchProfile = useCallback(async () => {
    const { data } = await getUserBookings();

    setBookings(data);
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  function formatDateDDMMYYYY(isoString: string): string {
    const date = new Date(isoString);

    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();

    return `${day}.${month}.${year}`;
  }

  const handleLogout = async () => {
    try {
      await logout();
      localStorage.clear();
      setUser(null);
      navigate("/");
    } catch (error) {
      if (isAxiosError(error)) {
        alert(error.response?.data.error ?? "Что-то пошло не так");
      }
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.main}>
          <div className={styles.page_account}>
            <h1 className={styles.page_username}>{user?.username}</h1>
            <div className={styles.page_logout}>
              <Button type="solid" onClick={handleLogout}>
                Выйти
              </Button>
            </div>
          </div>
          <div className={styles.booking_table_container}>
            <h2 className={styles.booking_table_title}>Бронирования</h2>
            <table className={styles.booking_table}>
              <thead>
                <tr>
                  <th>Зал</th>
                  <th>Дата и время</th>
                  <th>Опции</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((b) => (
                  <tr key={b.id}>
                    <td>{b.room.name}</td>
                    <td>
                      {formatDateDDMMYYYY(b.date)} {b.slot_time}
                    </td>
                    <td>{b.services.map((i) => i.name).join(", ")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
