"use client";

import ProductCard from "./ProductCard";
import { PAGE_SIZE } from "@/lib/catalog";
import styles from "./ProductGrid.module.scss";
import type { ProductGridProps } from "@/types/shop";

const ProductGrid = ({
  products,
  page,
  onPageChange,
  onReset,
}: ProductGridProps) => {
  if (products.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Nic tu nie pasuje do wybranych filtrów.</p>
        <button type="button" className="btn btn--ghost" onClick={onReset}>
          Wyczyść filtry
        </button>
      </div>
    );
  }

  const pages = Math.ceil(products.length / PAGE_SIZE);
  const current = Math.min(page, pages);
  const visible = products.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  return (
    <>
      <ul className={styles.grid}>
        {visible.map((p) => (
          <li key={p.id}>
            <ProductCard product={p} />
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <nav className={styles.pagination} aria-label="Strony produktów">
          {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              className={styles.pageButton}
              aria-current={n === current ? "page" : undefined}
              aria-label={`Strona ${n}`}
              onClick={() => {
                onPageChange(n);
                window.scrollTo({ top: 0 });
              }}
            >
              {n}
            </button>
          ))}
        </nav>
      )}
    </>
  );
};

export default ProductGrid;
