import nodemailer from "nodemailer";
import { env } from "./constants.ts";

const transport = env.smtpUrl ? nodemailer.createTransport(env.smtpUrl) : null;

export async function sendPasswordResetLink(email: string, link: string) {
  if (!transport) {
    // Local development without SMTP: the link is only visible in the backend log.
    console.info(`Password reset link for ${email}: ${link}`);
    return;
  }
  await transport.sendMail({
    from: env.smtpFrom || undefined,
    to: email,
    subject: "Восстановление пароля",
    text: `Чтобы задать новый пароль, откройте ссылку:\n${link}\n\nСсылка действует один час.`,
  });
}
