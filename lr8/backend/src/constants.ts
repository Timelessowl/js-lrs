const minute = 60_000;

function required(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Environment variable ${name} is required.`);
  return value;
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: required("DATABASE_URL"),
  sessionSecret: required("SESSION_SECRET"),
  /** Public URL of the app. Used for same-origin checks, WebAuthn and recovery links. */
  appOrigin: process.env.APP_ORIGIN ?? "http://localhost:8088",
  /** WebAuthn relying party ID: the app's host name without port. */
  rpId: process.env.RP_ID ?? "localhost",
  cookieSecure: process.env.COOKIE_SECURE === "true",
  googleClientId: process.env.GOOGLE_CLIENT_ID ?? "",
  smtpUrl: process.env.SMTP_URL ?? "",
  smtpFrom: process.env.SMTP_FROM ?? "",
  /** Fixed second-factor code (USER-13). */
  twoFactorCode: process.env.TWO_FACTOR_CODE || "000000",
  seedDemoUser: process.env.SEED_DEMO_USER === "true",
};

export const validity = {
  registration: 15 * minute,
  googleNonce: 15 * minute,
  passwordReset: 60 * minute,
  challenge: 5 * minute,
  captcha: 5 * minute,
  twoFactor: 5 * minute,
  rememberedSession: 30 * 24 * 60 * minute,
};

export const limits = {
  usernameMax: 30,
  nameMax: 100,
  phoneMax: 32,
  emailMax: 254,
  loginMax: 254,
  twoFactorAttempts: 5,
};

export const registrationCode = "000000";
export const rpName = "LR8";
export const sessionCookieName = "lr8.sid";

export const demoUser = {
  username: "user",
  password: "user",
  firstName: "user",
  lastName: "user",
  phone: "123456789",
  email: "user@user.demo",
};
