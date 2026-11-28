import { paths } from "../routes";
import { Checkbox, FormControlLabel, Link } from "@mui/material";
import { useState } from "react";
import { limits } from "../constants";
import * as Utils from "../utils";
import { afterSignIn, api } from "../api";
import type { SignInResult } from "../types";
import { Form } from "../components/Form";
import { CaptchaField, Field, PasswordField, ProfileFields } from "../components/Fields";
import { GoogleSignIn } from "../components/GoogleSignIn";
import { OtherLoginMethods } from "../components/OtherLoginMethods";

export function AuthPage({ registration }: { registration: boolean }) {
  const [remember, setRemember] = useState(false);
  // Each CAPTCHA answer works once, so a failed submit loads a new picture.
  const [captchaKey, setCaptchaKey] = useState(0);
  async function submit(values: FormData) {
    const passwordHash = await Utils.digestPassword(values.get("password"));
    const captcha = values.get("captcha");
    if (registration) {
      await api("POST", "/register", { ...Utils.profileValues(values), passwordHash, captcha });
      location.assign(paths.confirmRegistration);
      return;
    }
    afterSignIn(await api<SignInResult>("POST", "/login", {
      login: values.get("login"),
      passwordHash,
      remember: values.get("remember") === "on",
      captcha,
    }));
  }
  return (
    <>
      <h1>{registration ? "Регистрация" : "Вход"}</h1>
      <Form
        label={registration ? "Далее" : "Войти"}
        onSubmit={submit}
        onError={() => setCaptchaKey((key) => key + 1)}
      >
        {registration ? (
          <ProfileFields />
        ) : (
          <Field
            label="Логин"
            name="login"
            autoComplete="username"
            required
            slotProps={{ htmlInput: { maxLength: limits.loginMax } }}
          />
        )}
        <PasswordField current={!registration} />
        <CaptchaField key={captchaKey} />
        {!registration && (
          <FormControlLabel
            control={
              <Checkbox
                name="remember"
                checked={remember}
                onChange={(_event, checked) => setRemember(checked)}
              />
            }
            label="Запомнить меня"
          />
        )}
      </Form>
      {registration ? (
        <GoogleSignIn remember={remember} />
      ) : (
        <OtherLoginMethods remember={remember} />
      )}
      <p className="page-link">
        {registration ? (
          <Link href={paths.login}>Вернуться ко входу</Link>
        ) : (
          <>
            Нет аккаунта? <Link href={paths.register}>Зарегистрироваться</Link>
          </>
        )}
      </p>
      {!registration && (
        <p className="page-link">
          <Link href={paths.forgotPassword}>Забыли пароль?</Link>
        </p>
      )}
    </>
  );
}
