import { getProducts } from "@/lib/products";
import Hero from "@/components/home/Hero";
import CategoryGrid from "@/components/home/CategoryGrid";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Editorial from "@/components/home/Editorial";
import Promises from "@/components/home/Promises";
import type { ClothesType, Product } from "@/types";

export const dynamic = "force-dynamic";

const HomePage = () => {
  const products = getProducts();

  const featured = [...new Map(products.map((p) => [p.type, p] as const)).values()].slice(0, 4);
  const counts = products.reduce<Partial<Record<ClothesType, number>>>(
    (acc, p) => ({ ...acc, [p.type]: (acc[p.type] ?? 0) + 1 }),
    {}
  );
  const samples = Object.fromEntries(products.map((p) => [p.type, p] as const)) as Record<ClothesType, Product>;

  return (
    <>
      <Hero spotlight={products.find((p) => p.type === "Hoodie" && p.stock > 0) ?? products[0]} />
      <CategoryGrid counts={counts} samples={samples} />
      <FeaturedProducts products={featured} />
      <Editorial />
      <Promises />
    </>
  );
};

export default HomePage;
