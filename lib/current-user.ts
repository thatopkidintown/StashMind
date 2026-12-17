import { cookies } from "next/headers";

export const DEFAULT_USER_ID = "default-reader";
export const USER_COOKIE_NAME = "stashmind_user";

export async function getCurrentUserId(): Promise<string> {
  try {
    const store = await cookies();
    const val = store.get(USER_COOKIE_NAME)?.value?.trim();
    return val || DEFAULT_USER_ID;
  } catch {
    return DEFAULT_USER_ID;
  }
}
