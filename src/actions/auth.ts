"use server";

import bcrypt from "bcrypt";
import { redirect } from "next/navigation";
import { createUser, getUserByEmail } from "@/lib/users";
import { createSession, deleteSession } from "@/lib/auth/session";
import type { ActionResult } from "@/types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function safeNext(value: FormDataEntryValue | null) {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/";
}

export async function signUp(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const name = String(formData.get("name") ?? "").trim();
  const surname = String(formData.get("surname") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const fieldErrors: Record<string, string> = {};
  if (!name) fieldErrors.name = "Podaj imię.";
  if (!surname) fieldErrors.surname = "Podaj nazwisko.";
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Podaj poprawny adres e-mail.";
  if (password.length < 8) fieldErrors.password = "Hasło musi mieć co najmniej 8 znaków.";
  if (Object.keys(fieldErrors).length) return { ok: false, fieldErrors, values: { name, surname, email } };

  if (getUserByEmail(email)) {
    return { ok: false, fieldErrors: { email: "Konto z tym adresem już istnieje." }, values: { name, surname, email } };
  }

  const userId = createUser({ email, name, surname, passwordHash: await bcrypt.hash(password, 10) });
  await createSession(userId);
  redirect(safeNext(formData.get("next")));
}

export async function signIn(_prev: ActionResult, formData: FormData): Promise<ActionResult> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  const user = email ? getUserByEmail(email) : null;
  const valid = user ? await bcrypt.compare(password, user.password_hash) : false;
  if (!user || !valid) {
    return { ok: false, message: "Nieprawidłowy e-mail lub hasło.", values: { email } };
  }

  await createSession(user.id);
  redirect(safeNext(formData.get("next")));
}

export async function signOut() {
  await deleteSession();
  redirect("/");
}
