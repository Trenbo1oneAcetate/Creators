import style from "./AboutMiniCard.module.css";

type TAboutMiniCardProps = {
  title: string;
  text: string;
  icon: string;
};

export default function AboutMiniCard({
  title,
  icon,
  text,
}: TAboutMiniCardProps) {
  return (
    <div className={style.container}>
      <img src={icon} alt={title} className={style.img} />
      <h3 className={style.title}>{title}</h3>
      <p className={style.text}>{text}</p>
    </div>
  );
}
