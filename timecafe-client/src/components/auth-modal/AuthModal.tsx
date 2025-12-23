import styles from "./AuthModal.module.css";
import CLOSER from "../../assets/closer.svg";
import RegistrationForm from "../registration-form/RegistrationForm";
import { useEffect } from "react";
import LoginForm from "../login-form/LoginForm";
import { useAuthStore } from "../../stores/auth-modal.store";

export default function AuthModal() {
  const switchAuthModal = useAuthStore((state) => state.switchModal);
  const authType = useAuthStore((state) => state.authType);
  const switchAuthType = useAuthStore((state) => state.switchAuthType);

  useEffect(() => {
    // Запрет скролла на body при монтировании модалки
    document.body.style.overflow = "hidden";
    return () => {
      // Восстановление скролла при размонтировании
      document.body.style.overflow = "";
    };
  }, []);
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button
          className={styles.closer}
          onClick={() => switchAuthModal(false)}
        >
          <img src={CLOSER} alt="closer" />
        </button>
        {authType === "registration" && <RegistrationForm />}
        {authType === "login" && <LoginForm />}

        {authType === "registration" && (
          <span className={styles.modal_type}>
            Уже есть аккаунт?
            <button
              className={styles.modal_type_switcher}
              onClick={() => switchAuthType("login")}
            >
              Войти
            </button>
          </span>
        )}

        {authType === "login" && (
          <span className={styles.modal_type}>
            Нет аккаунта?
            <button
              className={styles.modal_type_switcher}
              onClick={() => switchAuthType("registration")}
            >
              Зарегистрироваться
            </button>
          </span>
        )}
      </div>
    </div>
  );
}
