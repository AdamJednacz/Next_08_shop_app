import "server-only";
import { db } from "./db";
import type { Product, ProductInput } from "@/types";

const COLUMNS = "id, name, description, price, stock, size, material, color, type";

export function getProducts(): Product[] {
  return db.prepare(`SELECT ${COLUMNS} FROM products ORDER BY id DESC`).all() as Product[];
}

export function getProductById(id: number): Product | null {
  if (!Number.isInteger(id) || id <= 0) return null;
  return (db.prepare(`SELECT ${COLUMNS} FROM products WHERE id = ?`).get(id) as Product | undefined) ?? null;
}

export function createProduct(input: ProductInput): Product {
  const info = db
    .prepare(`
      INSERT INTO products (name, description, price, stock, size, material, color, type)
      VALUES (@name, @description, @price, @stock, @size, @material, @color, @type)
    `)
    .run(input);
  return { ...input, id: Number(info.lastInsertRowid) };
}

export function updateProduct(product: Product): boolean {
  const info = db
    .prepare(`
      UPDATE products
      SET name = @name, description = @description, price = @price, stock = @stock,
          size = @size, material = @material, color = @color, type = @type
      WHERE id = @id
    `)
    .run(product);
  return info.changes > 0;
}

export function deleteProduct(id: number): boolean {
  return db.prepare("DELETE FROM products WHERE id = ?").run(id).changes > 0;
}
