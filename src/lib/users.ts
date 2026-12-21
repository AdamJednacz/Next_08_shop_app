import "server-only";
import { db } from "./db";
import type { User } from "@/types";
import type { UserWithHash } from "@/types";

export function getUserByEmail(email: string): UserWithHash | null {
  return (
    (db
      .prepare("SELECT id, email, name, surname, role, password_hash FROM users WHERE email = ?")
      .get(email.toLowerCase()) as UserWithHash | undefined) ?? null
  );
}

export function getUserById(id: number): User | null {
  return (
    (db.prepare("SELECT id, email, name, surname, role FROM users WHERE id = ?").get(id) as User | undefined) ?? null
  );
}

export function createUser(data: { email: string; passwordHash: string; name: string; surname: string }): number {
  const info = db
    .prepare("INSERT INTO users (email, password_hash, name, surname, role) VALUES (?, ?, ?, ?, 'user')")
    .run(data.email.toLowerCase(), data.passwordHash, data.name, data.surname);
  return Number(info.lastInsertRowid);
}
