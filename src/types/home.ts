import type { ClothesType, Product } from "@/types";

export interface CategoryGridProps {
  counts: Partial<Record<ClothesType, number>>;
  samples: Partial<Record<ClothesType, Product>>;
}

export interface FeaturedProductsProps {
  products: Product[];
}

export interface HeroProps {
  spotlight?: Product;
}
