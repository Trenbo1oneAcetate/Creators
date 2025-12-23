import { Formik } from "formik";
import InputForm from "../input-form/InputForm";
import styles from "./LoginForm.module.css";
import Button from "../button/Button";
import z from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { useAuthStore } from "../../stores/auth-modal.store";
import { isAxiosError } from "axios";
import { login } from "../../api-repository/auth";

const loginFormSchemaValidation = z.object({
  username: z
    .string({ error: "Имя пользователя обязательно" })
    .min(3, "Имя пользователя должно быть не менее 3 символов")
    .max(20, "Имя пользователя не должно превышать 20 символов")
    .nonempty("Имя пользователя обязательно"),
  password: z
    .string({ error: "Имя пользователя обязательно" })
    .min(5, "Пароль должен быть не менее 5 символов")
    .max(50, "Пароль не должен превышать 50 символов")
    .nonempty("Имя пользователя обязательно"),
});

export default function RegistrationForm() {
  const switchAuthModal = useAuthStore((state) => state.switchModal);
  const setUser = useAuthStore((state) => state.setUser);

  const initValue = {
    username: "",
    password: "",
  };

  const onSubmit = async (v: typeof initValue) => {
    try {
      const { data } = await login({
        username: v.username,
        password: v.password,
      });
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("refresh_token", data.refresh_token);
      setUser(data.user);
      switchAuthModal(false);
    } catch (error) {
      if (isAxiosError(error)) {
        alert(error.response?.data.error ?? "Что-то пошло не так");
      }
    }
  };

  return (
    <>
      <h2 className={styles.title}>Вход</h2>
      <Formik
        validationSchema={toFormikValidationSchema(loginFormSchemaValidation)}
        initialValues={initValue}
        onSubmit={onSubmit}
      >
        {({ handleSubmit }) => (
          <div className={styles.form}>
            <InputForm
              type="text"
              label="Логин"
              id="login"
              fieldName="username"
            />
            <InputForm
              type="password"
              label="Пароль"
              id="password"
              fieldName="password"
            />

            <Button type={"solid"} size={"16"} onClick={handleSubmit}>
              Войти
            </Button>
          </div>
        )}
      </Formik>
    </>
  );
}
