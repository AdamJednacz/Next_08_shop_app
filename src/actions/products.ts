"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth/session";
import { createProduct, deleteProduct, updateProduct } from "@/lib/products";
import { parseProductInput } from "@/lib/validation";
import type { ActionResult, Product } from "@/types";

function revalidateShop() {
  revalidatePath("/shop");
  revalidatePath("/admin");
}

export async function createProductAction(raw: unknown): Promise<ActionResult<Product>> {
  await requireAdmin();
  const parsed = parseProductInput(raw);
  if (!parsed.ok) return { ok: false, fieldErrors: parsed.fieldErrors, message: "Popraw błędy w formularzu." };
  const product = createProduct(parsed.value);
  revalidateShop();
  return { ok: true, data: product, message: "Dodano produkt." };
}

export async function updateProductAction(id: number, raw: unknown): Promise<ActionResult<Product>> {
  await requireAdmin();
  const parsed = parseProductInput(raw);
  if (!parsed.ok) return { ok: false, fieldErrors: parsed.fieldErrors, message: "Popraw błędy w formularzu." };
  const product = { ...parsed.value, id: Number(id) };
  if (!updateProduct(product)) return { ok: false, message: "Nie znaleziono produktu." };
  revalidateShop();
  revalidatePath(`/shop/${product.id}`);
  return { ok: true, data: product, message: "Zapisano zmiany." };
}

export async function deleteProductAction(id: number): Promise<ActionResult> {
  await requireAdmin();
  if (!deleteProduct(Number(id))) return { ok: false, message: "Nie znaleziono produktu." };
  revalidateShop();
  return { ok: true, message: "Usunięto produkt." };
}
