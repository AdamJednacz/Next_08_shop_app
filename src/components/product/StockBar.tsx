import styles from "./StockBar.module.scss";
import type { StockBarProps, StockLevel } from "@/types/product";

const levelFor = (stock: number): StockLevel => (stock === 0 ? "out" : stock < 10 ? "low" : stock < 30 ? "limited" : "ok");

const StockBar = ({ stock }: StockBarProps) => {
  const label =
    stock === 0 ? "Brak w magazynie" : stock < 10 ? `Zostało tylko ${stock} szt.` : stock < 30 ? "Dostępność ograniczona" : "Dostępny — wysyłka w 24 h";

  return (
    <p className={styles.stock}>
      <span aria-hidden className={styles.dot} data-level={levelFor(stock)} />
      {label}
    </p>
  );
};

export default StockBar;
