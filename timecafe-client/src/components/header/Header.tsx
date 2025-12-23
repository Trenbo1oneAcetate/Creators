import { Link, useNavigate } from "react-router-dom";
import Button from "../button/Button";
import "./Header.css";
import { useAuthStore } from "../../stores/auth-modal.store";

export default function Header() {
  const navigate = useNavigate();

  const switchAuthModal = useAuthStore((state) => state.switchModal);
  const user = useAuthStore((state) => state.user);

  const onClick = () => {
    if (user) {
      navigate("/profile");
    } else {
      switchAuthModal(true);
    }
  };

  return (
    <header className="header">
      <a className="header__logo" href="/">
        time cafe
      </a>
      <nav className="header__nav">
        <ul className="header__nav-list">
          <li className="header__nav-item">
            <Link to="/#booking">Бронирование</Link>
          </li>
          <li className="header__nav-item">
            <Link to={"/"}>Главная</Link>
          </li>
          <li className="header__nav-item">
            <Link to="/#about_us">О нас</Link>
          </li>
        </ul>
      </nav>
      <Button onClick={onClick}>{user ? "Профиль" : "Войти"}</Button>
    </header>
  );
}
