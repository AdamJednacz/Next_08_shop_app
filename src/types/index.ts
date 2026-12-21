export const SIZES = ["S", "M", "L", "XL"] as const;
export type Size = (typeof SIZES)[number];

export const CLOTHES_TYPES = ["T-shirt", "Shirt", "Hat", "Trousers", "Hoodie"] as const;
export type ClothesType = (typeof CLOTHES_TYPES)[number];

export const COLOR_HEXES = [
  "#FF6C6C", "#FF7629", "#FFF06C", "#9BFF6C", "#6CF6FF", "#6CFFDC",
  "#6CB9FF", "#6C7BFF", "#B66CFF", "#FC6CFF", "#000000", "#F0F0F0",
] as const;
export type ColorHex = (typeof COLOR_HEXES)[number];

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  size: Size;
  material: string;
  color: ColorHex;
  type: ClothesType;
}

export type ProductInput = Omit<Product, "id">;

export type Role = "user" | "admin";

export interface User {
  id: number;
  email: string;
  name: string;
  surname: string;
  role: Role;
}

export interface CartItem {
  productId: number;
  name: string;
  price: number;
  size: Size;
  color: ColorHex;
  type: ClothesType;
  quantity: number;
  maxQuantity: number;
}

export interface OrderSummary {
  id: number;
  createdAt: string;
  buyer: string;
  email: string;
  items: { name: string; size: Size; quantity: number; price: number }[];
  total: number;
}

export interface ActionResult<T = undefined> {
  ok: boolean;
  data?: T;
  message?: string;
  fieldErrors?: Record<string, string>;
  values?: Record<string, string>;
}

export type UserWithHash = User & { password_hash: string };

export type ProductValidationResult = { ok: true; value: ProductInput } | { ok: false; fieldErrors: Record<string, string> };
