import { cookies } from "next/headers";
import { createHash } from "node:crypto";

export const COOKIE = "nabeh_settings";
const password = () => process.env.SETTINGS_PASSWORD || "nabeh2027";
export const tokenFor = (pw: string) => createHash("sha256").update(`nabeh:${pw}`).digest("hex");

export async function isAuthed() {
  const c = (await cookies()).get(COOKIE)?.value;
  return !!c && c === tokenFor(password());
}
export const checkPassword = (pw: string) => tokenFor(pw) === tokenFor(password());
