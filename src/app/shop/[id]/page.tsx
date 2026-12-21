import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProductById } from "@/lib/products";
import { COLOR_NAMES, TYPE_LABELS } from "@/lib/catalog";
import ProductDetails from "@/components/product/ProductDetails";
import type { ProductPageProps } from "@/types/pages";

import styles from "./page.module.scss";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = getProductById(Number((await params).id));
  if (!product) return { title: "Nie znaleziono produktu" };
  return {
    title: `${product.name} (${product.size})`,
    description: product.description || `${product.name}, kolor ${COLOR_NAMES[product.color].toLowerCase()}, ${product.material}.`,
  };
}

const ProductPage = async ({ params }: ProductPageProps) => {
  const product = getProductById(Number((await params).id));
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    color: COLOR_NAMES[product.color],
    size: product.size,
    material: product.material,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "PLN",
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <div className="container page">
      <nav aria-label="Ścieżka" className={styles.breadcrumbs}>
        <Link href="/">Start</Link> <span aria-hidden>/</span>{" "}
        <Link href={`/shop?type=${encodeURIComponent(product.type)}`}>{TYPE_LABELS[product.type]}</Link>{" "}
        <span aria-hidden>/</span> <span aria-current="page">{product.name}</span>
      </nav>
      <ProductDetails product={product} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
};

export default ProductPage;
