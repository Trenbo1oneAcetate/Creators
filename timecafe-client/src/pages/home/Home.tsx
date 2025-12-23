import Button from "../../components/button/Button";
import styles from "./Home.module.css";
import ABOUT_US_PICTURE from "../../assets/about_us.png";
import AboutMiniCard from "../../components/about-mini-card/AboutMiniCard";
import TIME_ICON from "../../assets/time.svg";
import GAME_ICON from "../../assets/game.svg";
import RoomCard from "../../components/room-card/RoomCard";
import { useEffect, useState } from "react";
import { getAllRooms, type TRoom } from "../../api-repository/rooms";

export default function Home() {
  const [rooms, setRooms] = useState<TRoom[]>([]);

  const scrollToBooking = () => {
    window.location.hash = "";
    const el = document.getElementById("booking");
    el?.scrollIntoView({ behavior: "smooth" });
    window.location.hash = "booking";
  };

  const fetchRooms = async () => {
    const res = await getAllRooms();
    setRooms(res.data);
  };

  useEffect(() => {
    fetchRooms();
  }, []);

  return (
    <div className={styles.home}>
      <section className={styles.promo}>
        <div className={styles.promo_main}>
          <h1 className={styles.promo_title}>time cafe</h1>
          <p className={styles.promo_subtitle}>
            Тайм-кафе для встреч, игр и уютного отдыха: выбирай зал, бронируй
            онлайн и наслаждайся моментом
          </p>
          <div className={styles.promo_btn}>
            <Button type={"solid"} size="22" onClick={scrollToBooking}>
              Забронировать стол
            </Button>
          </div>
        </div>
      </section>
      <section className={styles.about_us}>
        <div className={styles.container}>
          <div className={styles.about_us_main}>
            <img
              src={ABOUT_US_PICTURE}
              alt="Что такое тайм-кафе?"
              className={styles.about_us_picture}
            />
            <div>
              <h2 id="about_us" className={styles.about_us_title}>
                Что такое тайм-кафе?
              </h2>
              <p className={styles.about_us_subtitle}>
                Тайм-кафе — это место, где вы платите не за еду и напитки, а за
                время, проведённое с друзьями, за отдых, игры и общение. У нас
                уютные залы, настольные игры, VR, караоке и всегда тёплая
                атмосфера.
              </p>
              <div className={styles.about_us_mini_cards}>
                <AboutMiniCard
                  title="Плати за час"
                  text="Вы платите только за проведённое время."
                  icon={TIME_ICON}
                />
                <AboutMiniCard
                  title="Всё включено"
                  text="Все залы оборудованы для вашего комфорта"
                  icon={GAME_ICON}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className={styles.rooms} id="booking">
        <h2 className={styles.rooms_title}>Выберите, как провести время</h2>
        <div className={styles.container}>
          <div className={styles.rooms_cards}>
            {rooms.map((room, idx) => (
              <RoomCard
                key={idx}
                title={room.name}
                subtitle={room.description}
                src={room.picture}
                path={`/rooms/${room.id}`}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
