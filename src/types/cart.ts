import type { ReactNode } from "react";
import type { CartItem } from "@/types";

export interface CartContextValue {
  items: CartItem[];
  count: number;
  total: number;
  ready: boolean;
  addItem: (item: CartItem) => void;
  setQuantity: (productId: number, quantity: number) => void;
  removeItem: (productId: number) => void;
  clear: () => void;
  sync: (fresh: { id: number; name: string; price: number; stock: number }[]) => void;
}

export interface CartProviderProps {
  children: ReactNode;
}
