import Link from "next/link";
import ProductSwatch from "@/components/ui/ProductSwatch";
import { CATEGORY_NAV } from "@/lib/nav";
import styles from "./CategoryGrid.module.scss";
import type { CategoryGridProps } from "@/types/home";

const CategoryGrid = ({
  counts,
  samples,
}: CategoryGridProps) => {
  return (
    <section className={`container ${styles.section}`} aria-labelledby="categories-title">
      <div className={styles.head}>
        <h2 id="categories-title" className={styles.title}>Kategorie</h2>
        <Link href="/shop" className="link-arrow">Wszystkie produkty</Link>
      </div>
      <ul className={styles.grid}>
        {CATEGORY_NAV.map((c) => {
          const sample = samples[c.type];
          return (
            <li key={c.type}>
              <Link href={`/shop?type=${encodeURIComponent(c.type)}`} className={styles.card}>
                <ProductSwatch type={c.type} color={sample?.color ?? "#000000"} variant="thumb" />
                <span className={styles.name}>{c.plural}</span>
                <span className={styles.count}>{counts[c.type] ?? 0} produkty</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default CategoryGrid;
