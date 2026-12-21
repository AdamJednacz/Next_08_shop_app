"use server";

import { revalidatePath } from "next/cache";
import { getSessionUser } from "@/lib/auth/session";
import { createOrder, OrderError } from "@/lib/orders";
import { getProductById } from "@/lib/products";
import type { ActionResult } from "@/types";

export async function placeOrderAction(
  lines: { productId: number; quantity: number }[]
): Promise<ActionResult<{ orderId: number }>> {
  const user = await getSessionUser();
  if (!user) return { ok: false, message: "Zaloguj się, aby złożyć zamówienie." };
  if (!Array.isArray(lines) || lines.length === 0 || lines.length > 50) {
    return { ok: false, message: "Koszyk jest pusty." };
  }

  try {
    const orderId = createOrder(
      user.id,
      lines.map((l) => ({ productId: Number(l.productId), quantity: Number(l.quantity) }))
    );
    revalidatePath("/shop", "layout");
    revalidatePath("/admin");
    return { ok: true, data: { orderId }, message: `Zamówienie nr ${orderId} zostało złożone.` };
  } catch (e) {
    if (e instanceof OrderError) return { ok: false, message: e.message };
    throw e;
  }
}

export async function getCartSnapshotAction(
  ids: number[]
): Promise<{ id: number; name: string; price: number; stock: number }[]> {
  const unique = [...new Set(ids.map(Number))].filter(Number.isInteger).slice(0, 50);
  return unique
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => p !== null)
    .map(({ id, name, price, stock }) => ({ id, name, price, stock }));
}
