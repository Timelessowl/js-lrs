import { apiBase, defaultError } from "./constants";
import { paths } from "./routes";
import type { SignInResult } from "./types";

export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/** JSON request to the backend. Throws ApiError with the server's message on failure. */
export async function api<T = void>(method: string, path: string, body?: unknown): Promise<T> {
  const response = await fetch(apiBase + path, {
    method,
    credentials: "same-origin",
    headers: body === undefined ? undefined : { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (response.status === 204) return undefined as T;
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new ApiError(response.status, data.error ?? defaultError);
  return data as T;
}

/** Every login ends here: either the profile or the second-factor step. */
export function afterSignIn(result: SignInResult) {
  location.replace("twoFactorRequired" in result ? paths.twoFactor : paths.profile);
}

export function errorMessage(failure: unknown) {
  if (failure instanceof Error && failure.name === "NotAllowedError") return "Действие с ключом доступа отменено.";
  if (failure instanceof Error && failure.name === "SecurityError") {
    return "Ключи доступа работают только по адресу http://localhost:8088 или по HTTPS.";
  }
  if (failure instanceof Error && failure.name === "InvalidStateError") return "Этот ключ доступа уже зарегистрирован.";
  return failure instanceof Error ? failure.message : defaultError;
}
