import "server-only";
import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import bcrypt from "bcrypt";
import { DEMO_PRODUCTS } from "./seed-data";

const DB_PATH = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "shop.db");

function migrate(db: Database.Database) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id          INTEGER PRIMARY KEY,
      name        TEXT    NOT NULL,
      description TEXT    NOT NULL DEFAULT '',
      price       INTEGER NOT NULL CHECK (price >= 0),
      stock       INTEGER NOT NULL CHECK (stock >= 0),
      size        TEXT    NOT NULL,
      material    TEXT    NOT NULL,
      color       TEXT    NOT NULL,
      type        TEXT    NOT NULL
    );

    CREATE TABLE IF NOT EXISTS users (
      id            INTEGER PRIMARY KEY,
      email         TEXT    NOT NULL UNIQUE,
      password_hash TEXT    NOT NULL,
      name          TEXT    NOT NULL,
      surname       TEXT    NOT NULL,
      role          TEXT    NOT NULL DEFAULT 'user'
    );

    CREATE TABLE IF NOT EXISTS orders (
      id         INTEGER PRIMARY KEY,
      user_id    INTEGER NOT NULL REFERENCES users(id),
      total      INTEGER NOT NULL,
      created_at TEXT    NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS order_items (
      id         INTEGER PRIMARY KEY,
      order_id   INTEGER NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
      product_id INTEGER REFERENCES products(id) ON DELETE SET NULL,
      name       TEXT    NOT NULL,
      size       TEXT    NOT NULL,
      price      INTEGER NOT NULL,
      quantity   INTEGER NOT NULL CHECK (quantity > 0)
    );
  `);
}

function seed(db: Database.Database) {
  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  const adminEmail = ADMIN_EMAIL?.toLowerCase();

  db.transaction(() => {
    const { count } = db.prepare("SELECT COUNT(*) AS count FROM products").get() as { count: number };
    if (count === 0) {
      const insert = db.prepare(`
        INSERT INTO products (name, description, price, stock, size, material, color, type)
        VALUES (@name, @description, @price, @stock, @size, @material, @color, @type)
      `);
      DEMO_PRODUCTS.forEach((p) => insert.run(p));
    }

    if (adminEmail && ADMIN_PASSWORD && !db.prepare("SELECT 1 FROM users WHERE email = ?").get(adminEmail)) {
      db.prepare(
        "INSERT OR IGNORE INTO users (email, password_hash, name, surname, role) VALUES (?, ?, 'Admin', 'Sklepu', 'admin')"
      ).run(adminEmail, bcrypt.hashSync(ADMIN_PASSWORD, 10));
    }
  }).immediate();
}

function open() {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new Database(DB_PATH);
  db.pragma("busy_timeout = 5000");
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  migrate(db);
  seed(db);
  return db;
}

const globalForDb = globalThis as unknown as { __shopDb?: Database.Database };
export const db = globalForDb.__shopDb ?? open();
if (process.env.NODE_ENV !== "production") globalForDb.__shopDb = db;
