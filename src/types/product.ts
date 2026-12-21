import type { Product } from "@/types";

export interface ProductDetailsProps {
  product: Product;
}

export interface QuantityCounterProps {
  value: number;
  max: number;
  onChange: (value: number) => void;
  label?: string;
}

export interface StockBarProps {
  stock: number;
}

export type StockLevel = "out" | "low" | "limited" | "ok";
