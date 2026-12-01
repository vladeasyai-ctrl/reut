"use server";

import { isKnownEmail } from "@/lib/access";
import { clearSession, setSession } from "@/lib/session";

export async function signIn(formData: FormData): Promise<void> {
  const email = String(formData.get("email") ?? "");
  if (!isKnownEmail(email)) return;
  await setSession(email);
}

export async function signOut(): Promise<void> {
  await clearSession();
}
