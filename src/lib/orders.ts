import "server-only";
import { db } from "./db";
import { shippingFor } from "./catalog";
import type { OrderSummary, Product } from "@/types";

export class OrderError extends Error {}

export function createOrder(userId: number, lines: { productId: number; quantity: number }[]): number {
  return db.transaction(() => {
    const getProduct = db.prepare("SELECT id, name, size, price, stock FROM products WHERE id = ?");
    const items = lines.map(({ productId, quantity }) => {
      const product = getProduct.get(productId) as Pick<Product, "id" | "name" | "size" | "price" | "stock"> | undefined;
      if (!product) throw new OrderError("Jeden z produktów nie jest już dostępny.");
      if (!Number.isInteger(quantity) || quantity < 1) throw new OrderError("Nieprawidłowa ilość.");
      if (quantity > product.stock) throw new OrderError(`„${product.name}”: zostało tylko ${product.stock} szt.`);
      return { product, quantity };
    });

    const subtotal = items.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0);
    const total = subtotal + shippingFor(subtotal);
    const orderId = Number(db.prepare("INSERT INTO orders (user_id, total) VALUES (?, ?)").run(userId, total).lastInsertRowid);

    const insertItem = db.prepare(
      "INSERT INTO order_items (order_id, product_id, name, size, price, quantity) VALUES (?, ?, ?, ?, ?, ?)"
    );
    const decrement = db.prepare("UPDATE products SET stock = stock - ? WHERE id = ?");
    for (const { product, quantity } of items) {
      insertItem.run(orderId, product.id, product.name, product.size, product.price, quantity);
      decrement.run(quantity, product.id);
    }
    return orderId;
  })();
}

export function getOrders(): OrderSummary[] {
  const orders = db
    .prepare(`
      SELECT o.id, o.created_at AS createdAt, o.total, u.name || ' ' || u.surname AS buyer, u.email
      FROM orders o JOIN users u ON u.id = o.user_id
      ORDER BY o.id DESC
    `)
    .all() as Omit<OrderSummary, "items">[];
  const itemsOf = db.prepare("SELECT name, size, quantity, price FROM order_items WHERE order_id = ?");
  return orders.map((o) => ({ ...o, items: itemsOf.all(o.id) as OrderSummary["items"] }));
}
