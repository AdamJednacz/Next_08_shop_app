import type { Size, ClothesType, ColorHex, Product } from "@/types";

export interface FiltersState {
  sizes: Size[];
  colors: ColorHex[];
  types: ClothesType[];
  sort: "asc" | "desc" | null;
}

export interface FiltersProps {
  value: FiltersState;
  onChange: (next: FiltersState) => void;
}

export interface ProductCardProps {
  product: Product;
}

export interface ProductGridProps {
  products: Product[];
  page: number;
  onPageChange: (page: number) => void;
  onReset: () => void;
}

export interface ShopViewProps {
  products: Product[];
  initialType?: ClothesType | null;
}
