import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import { CATEGORY_NAV } from "@/lib/nav";
import ShopView from "@/components/shop/ShopView";
import { CLOTHES_TYPES, type ClothesType } from "@/types";
import type { ShopPageProps } from "@/types/pages";

import pageHeader from "@/components/layout/PageHeader.module.scss";
export const dynamic = "force-dynamic";

const parseType = (value?: string): ClothesType | null =>
  value && (CLOTHES_TYPES as readonly string[]).includes(value) ? (value as ClothesType) : null;

export async function generateMetadata({ searchParams }: ShopPageProps): Promise<Metadata> {
  const type = parseType((await searchParams).type);
  const label = CATEGORY_NAV.find((c) => c.type === type)?.plural;
  return {
    title: label ?? "Sklep",
    description: "T-shirty, koszule, bluzy, spodnie i czapki z dobrych materiałów. Filtruj po rozmiarze, kolorze i rodzaju.",
  };
}

const ShopPage = async ({ searchParams }: ShopPageProps) => {
  const type = parseType((await searchParams).type);
  const label = CATEGORY_NAV.find((c) => c.type === type)?.plural;
  const products = getProducts();

  return (
    <div className="container page">
      <header className={pageHeader.header}>
        <p className="eyebrow">{label ? "Kategoria" : "Kolekcja"}</p>
        <h1 className="page-title">{label ?? "Wszystkie produkty"}</h1>
      </header>
      <ShopView key={type ?? "all"} products={products} initialType={type} />
    </div>
  );
};

export default ShopPage;
