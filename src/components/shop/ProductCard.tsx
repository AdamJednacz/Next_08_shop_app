import Link from "next/link";
import ProductSwatch from "@/components/ui/ProductSwatch";
import { COLOR_NAMES, formatPrice } from "@/lib/catalog";
import styles from "./ProductCard.module.scss";
import type { ProductCardProps } from "@/types/shop";

const ProductCard = ({ product }: ProductCardProps) => {
  const badge = product.stock === 0 ? "Wyprzedane" : product.stock < 10 ? "Ostatnie sztuki" : null;

  return (
    <Link href={`/shop/${product.id}`} className={styles.card}>
      <div className={styles.media}>
        <ProductSwatch color={product.color} type={product.type} />
        {badge && <span className={styles.badge}>{badge}</span>}
        <span className={styles.quick} aria-hidden>
          Zobacz produkt
        </span>
      </div>
      <div className={styles.body}>
        <div>
          <h3 className={styles.name}>{product.name}</h3>
          <p className={styles.meta}>
            <span className={styles.dot} style={{ background: product.color }} aria-hidden />
            {COLOR_NAMES[product.color]} · {product.size}
          </p>
        </div>
        <p className={styles.price}>{formatPrice(product.price)}</p>
      </div>
    </Link>
  );
};

export default ProductCard;
