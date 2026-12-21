import type { ClothesType, ColorHex } from "@/types";

export const COLOR_NAMES: Record<ColorHex, string> = {
  "#FF6C6C": "Czerwony",
  "#FF7629": "Pomarańczowy",
  "#FFF06C": "Żółty",
  "#9BFF6C": "Zielony",
  "#6CF6FF": "Turkusowy",
  "#6CFFDC": "Miętowy",
  "#6CB9FF": "Błękitny",
  "#6C7BFF": "Niebieski",
  "#B66CFF": "Fioletowy",
  "#FC6CFF": "Różowy",
  "#000000": "Czarny",
  "#F0F0F0": "Biały",
};

export const TYPE_LABELS: Record<ClothesType, string> = {
  "T-shirt": "T-shirt",
  Shirt: "Koszula",
  Hat: "Czapka",
  Trousers: "Spodnie",
  Hoodie: "Bluza",
};

export const PAGE_SIZE = 9;

const pln = new Intl.NumberFormat("pl-PL", { style: "currency", currency: "PLN", maximumFractionDigits: 0 });
export const formatPrice = (value: number) => pln.format(value);

export const FREE_SHIPPING_FROM = 200;
export const SHIPPING_COST = 15;
export const shippingFor = (subtotal: number) => (subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_COST);
