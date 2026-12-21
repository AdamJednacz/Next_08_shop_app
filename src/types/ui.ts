import type { ClothesType, ColorHex } from "@/types";

export interface GarmentArtProps {
  type: ClothesType;
  color: ColorHex;
  className?: string;
}

export interface ProductSwatchProps {
  color: ColorHex;
  type: ClothesType;
  variant?: "card" | "hero" | "detail" | "thumb";
}
