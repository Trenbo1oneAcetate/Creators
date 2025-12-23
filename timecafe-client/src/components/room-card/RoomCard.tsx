import { useNavigate } from "react-router-dom";
import Button from "../button/Button";
import styles from "./RoomCard.module.css";

type TRoomCardProps = {
  src: string;
  title: string;
  subtitle: string;
  path: string;
};

export default function RoomCard({
  path,
  src,
  title,
  subtitle,
}: TRoomCardProps) {
  const navigate = useNavigate();

  const goToAbout = () => {
    navigate(path);
  };

  return (
    <div className={styles.card}>
      <div className={styles.card_top}>
        <img src={src} alt={title} />
        <h3 className={styles.card_title}>{title}</h3>
      </div>
      <div className={styles.card_bottom}>
        <p className={styles.card_subtitle}>{subtitle}</p>
        <div className={styles.card_btn}>
          <Button type={"transparent"} onClick={goToAbout}>
            Забронировать
          </Button>
        </div>
      </div>
    </div>
  );
}
