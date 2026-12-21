"use client";

import type { CSSProperties } from "react";
import { CLOTHES_TYPES, COLOR_HEXES, SIZES } from "@/types";
import { COLOR_NAMES, TYPE_LABELS } from "@/lib/catalog";
import styles from "./Filters.module.scss";
import type { FiltersState, FiltersProps } from "@/types/shop";

export const EMPTY_FILTERS: FiltersState = { sizes: [], colors: [], types: [], sort: null };

const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

const Filters = ({
  value,
  onChange,
}: FiltersProps) => {
  return (
    <div className={styles.filters}>
      <fieldset className={styles.group}>
        <legend>Rodzaj</legend>
        <div className={styles.list}>
          {CLOTHES_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              className={styles.option}
              aria-pressed={value.types.includes(type)}
              onClick={() => onChange({ ...value, types: toggle(value.types, type) })}
            >
              <span className={styles.box} aria-hidden />
              {TYPE_LABELS[type]}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend>Rozmiar</legend>
        <div className={styles.sizes}>
          {SIZES.map((size) => (
            <button
              key={size}
              type="button"
              className={styles.size}
              aria-pressed={value.sizes.includes(size)}
              onClick={() => onChange({ ...value, sizes: toggle(value.sizes, size) })}
            >
              {size}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend>Kolor</legend>
        <div className={styles.colors}>
          {COLOR_HEXES.map((color) => (
            <button
              key={color}
              type="button"
              className={styles.color}
              style={{ "--swatch": color } as CSSProperties}
              aria-pressed={value.colors.includes(color)}
              aria-label={COLOR_NAMES[color]}
              title={COLOR_NAMES[color]}
              onClick={() => onChange({ ...value, colors: toggle(value.colors, color) })}
            />
          ))}
        </div>
      </fieldset>
    </div>
  );
};

export default Filters;
