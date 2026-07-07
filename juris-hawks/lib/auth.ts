import { cookies } from "next/headers";

export const SESSION_COOKIE = "jh_admin_session";

// Change this via an environment variable in production: ADMIN_PASSWORD
export function getAdminPassword() {
  return process.env.ADMIN_PASSWORD || "JurisHawks#2026";
}

function getSessionSecret() {
  // Derived token stored in the cookie. In production, set ADMIN_SESSION_SECRET
  // in your environment instead of relying on the default.
  return process.env.ADMIN_SESSION_SECRET || "juris-hawks-admin-secret-2026";
}

export function isValidSessionValue(value: string | undefined) {
  return !!value && value === getSessionSecret();
}

export function isAdminAuthed() {
  const cookieStore = cookies();
  const session = cookieStore.get(SESSION_COOKIE)?.value;
  return isValidSessionValue(session);
}

export function sessionTokenIfCorrect(password: string) {
  if (password === getAdminPassword()) {
    return getSessionSecret();
  }
  return null;
}
