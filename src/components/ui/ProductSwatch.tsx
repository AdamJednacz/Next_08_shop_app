import GarmentArt from "./GarmentArt";
import { COLOR_NAMES, TYPE_LABELS } from "@/lib/catalog";
import styles from "./ProductSwatch.module.scss";
import type { ProductSwatchProps } from "@/types/ui";

const ProductSwatch = ({
  color,
  type,
  variant = "card",
}: ProductSwatchProps) => {
  return (
    <div
      className={`${styles.frame} ${styles[variant]}`}
      role="img"
      aria-label={`${TYPE_LABELS[type]}, kolor ${COLOR_NAMES[color].toLowerCase()}`}
    >
      <GarmentArt type={type} color={color} className={styles.art} />
    </div>
  );
};

export default ProductSwatch;
