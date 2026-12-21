import { CLOTHES_TYPES, COLOR_HEXES, SIZES, type ProductInput } from "@/types";
import type { ProductValidationResult } from "@/types";

const isOneOf = <T extends readonly string[]>(list: T, v: unknown): v is T[number] =>
  typeof v === "string" && (list as readonly string[]).includes(v);

export function parseProductInput(raw: unknown): ProductValidationResult {
  const r = (raw ?? {}) as Record<string, unknown>;
  const errors: Record<string, string> = {};

  const name = String(r.name ?? "").trim();
  const description = String(r.description ?? "").trim();
  const material = String(r.material ?? "").trim();
  const price = Number(r.price);
  const stock = Number(r.stock);

  if (name.length < 2 || name.length > 80) errors.name = "Nazwa: 2–80 znaków.";
  if (description.length > 500) errors.description = "Opis: maks. 500 znaków.";
  if (!material || material.length > 80) errors.material = "Podaj materiał (maks. 80 znaków).";
  if (!Number.isInteger(price) || price < 0 || price > 100_000) errors.price = "Cena: liczba całkowita 0–100 000.";
  if (!Number.isInteger(stock) || stock < 0 || stock > 100_000) errors.stock = "Ilość: liczba całkowita 0–100 000.";
  if (!isOneOf(SIZES, r.size)) errors.size = "Wybierz rozmiar.";
  if (!isOneOf(COLOR_HEXES, r.color)) errors.color = "Wybierz kolor.";
  if (!isOneOf(CLOTHES_TYPES, r.type)) errors.type = "Wybierz rodzaj.";

  if (Object.keys(errors).length > 0) return { ok: false, fieldErrors: errors };
  return {
    ok: true,
    value: {
      name, description, material, price, stock,
      size: r.size as ProductInput["size"],
      color: r.color as ProductInput["color"],
      type: r.type as ProductInput["type"],
    },
  };
}
