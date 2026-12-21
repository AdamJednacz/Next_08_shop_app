import Link from "next/link";
import ProductCard from "@/components/shop/ProductCard";
import styles from "./CategoryGrid.module.scss";
import grid from "./FeaturedProducts.module.scss";
import type { FeaturedProductsProps } from "@/types/home";

const FeaturedProducts = ({ products }: FeaturedProductsProps) => {
  return (
    <section className={`container ${styles.section}`} aria-labelledby="featured-title">
      <div className={styles.head}>
        <div>
          <p className="eyebrow">Wybrane przez klientów</p>
          <h2 id="featured-title" className={styles.title}>Bestsellery</h2>
        </div>
        <Link href="/shop" className="link-arrow">Zobacz wszystko</Link>
      </div>
      <ul className={grid.grid}>
        {products.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default FeaturedProducts;
