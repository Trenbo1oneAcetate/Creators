import { Formik } from "formik";
import InputForm from "../input-form/InputForm";
import styles from "./RegistrationForm.module.css";
import Button from "../button/Button";
import z from "zod";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { register } from "../../api-repository/auth";
import { isAxiosError } from "axios";
import { useAuthStore } from "../../stores/auth-modal.store";

const registerFormSchemaValidation = z
  .object({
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
    repeatPassword: z
      .string({ error: "Имя пользователя обязательно" })
      .nonempty("Имя пользователя обязательно"),
  })
  .refine((data) => data.password === data.repeatPassword, {
    message: "Пароли не совпадают",
    path: ["repeatPassword"], // указывает, к какому полю относится ошибка
  });

export default function RegistrationForm() {
  const switchAuthType = useAuthStore((state) => state.switchAuthType);

  const initValue = {
    username: "",
    password: "",
    repeatPassword: "",
  };

  const onSubmit = async (v: typeof initValue) => {
    try {
      const { data } = await register({
        username: v.username,
        password: v.password,
      });
      alert(data.message);
      switchAuthType("login");
    } catch (error) {
      if (isAxiosError(error)) {
        alert(error.response?.data.error ?? "Что-то пошло не так");
      }
    }
  };
  return (
    <>
      <h2 className={styles.title}>Регистрация</h2>
      <Formik
        validationSchema={toFormikValidationSchema(
          registerFormSchemaValidation
        )}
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
            <InputForm
              type="password"
              label="Повторите пароль"
              id="repeatPassword"
              fieldName="repeatPassword"
            />
            <Button type={"solid"} size={"16"} onClick={handleSubmit}>
              Зарегестрироваться
            </Button>
          </div>
        )}
      </Formik>
    </>
  );
}
