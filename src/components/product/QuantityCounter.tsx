"use client";

import styles from "./QuantityCounter.module.scss";
import type { QuantityCounterProps } from "@/types/product";

const QuantityCounter = ({
  value,
  max,
  onChange,
  label = "Ilość",
}: QuantityCounterProps) => {
  return (
    <div className={styles.counter} role="group" aria-label={label}>
      <button type="button" onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Zmniejsz ilość">
        −
      </button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Zwiększ ilość">
        +
      </button>
    </div>
  );
};

export default QuantityCounter;
