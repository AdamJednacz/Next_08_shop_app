import type { ClothesType } from "@/types";

export const CATEGORY_NAV: { type: ClothesType; label: string; plural: string }[] = [
  { type: "T-shirt", label: "T-shirt", plural: "T-shirty" },
  { type: "Shirt", label: "Koszula", plural: "Koszule" },
  { type: "Hoodie", label: "Bluza", plural: "Bluzy" },
  { type: "Trousers", label: "Spodnie", plural: "Spodnie" },
  { type: "Hat", label: "Czapka", plural: "Czapki" },
];
