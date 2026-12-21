import type { ReactNode } from "react";
import type { Product, ProductInput, OrderSummary } from "@/types";

export interface AdminThemeProps {
  children: ReactNode;
}

export interface OrdersTableProps {
  orders: OrderSummary[];
}

export interface ProductFormProps {
  initial?: Product;
  serverErrors: Record<string, string>;
  pending: boolean;
  onSubmit: (values: ProductInput) => void;
}

export type ProductsTableMode = { kind: "add" } | { kind: "edit"; product: Product } | { kind: "delete"; product: Product } | null;

export interface ProductsTableProps {
  products: Product[];
}
