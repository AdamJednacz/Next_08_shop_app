"use client";

import { useMemo, useState } from "react";
import { CloseOutlined, FilterOutlined } from "@ant-design/icons";
import Filters, { EMPTY_FILTERS } from "./Filters";
import ProductGrid from "./ProductGrid";
import { COLOR_NAMES, TYPE_LABELS } from "@/lib/catalog";
import styles from "./ShopView.module.scss";
import type { FiltersState, ShopViewProps } from "@/types/shop";

const ShopView = ({
  products,
  initialType,
}: ShopViewProps) => {
  const [filters, setFilters] = useState<FiltersState>({ ...EMPTY_FILTERS, types: initialType ? [initialType] : [] });
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const updateFilters = (next: FiltersState) => {
    setFilters(next);
    setPage(1);
  };

  const visible = useMemo(() => {
    const list = products.filter(
      (p) =>
        (filters.types.length === 0 || filters.types.includes(p.type)) &&
        (filters.colors.length === 0 || filters.colors.includes(p.color)) &&
        (filters.sizes.length === 0 || filters.sizes.includes(p.size))
    );
    if (filters.sort === "asc") list.sort((a, b) => a.price - b.price);
    if (filters.sort === "desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, filters]);

  const chips = [
    ...filters.types.map((t) => ({ key: `t-${t}`, label: TYPE_LABELS[t], remove: () => updateFilters({ ...filters, types: filters.types.filter((x) => x !== t) }) })),
    ...filters.sizes.map((s) => ({ key: `s-${s}`, label: `Rozmiar ${s}`, remove: () => updateFilters({ ...filters, sizes: filters.sizes.filter((x) => x !== s) }) })),
    ...filters.colors.map((c) => ({ key: `c-${c}`, label: COLOR_NAMES[c], remove: () => updateFilters({ ...filters, colors: filters.colors.filter((x) => x !== c) }) })),
  ];

  return (
    <div className={styles.layout}>
      <aside id="shop-filters" className={`${styles.sidebar} ${showFilters ? styles.sidebarOpen : ""}`} aria-label="Filtry">
        <Filters value={filters} onChange={updateFilters} />
      </aside>

      <section aria-label="Produkty">
        <div className={styles.toolbar}>
          <button
            type="button"
            className={styles.toggle}
            aria-expanded={showFilters}
            aria-controls="shop-filters"
            onClick={() => setShowFilters((v) => !v)}
          >
            <FilterOutlined aria-hidden /> Filtry{chips.length ? ` (${chips.length})` : ""}
          </button>

          <p className={styles.count} aria-live="polite">
            {visible.length} {visible.length === 1 ? "produkt" : visible.length >= 2 && visible.length <= 4 ? "produkty" : "produktów"}
          </p>

          <label className={styles.sort}>
            <span>Sortuj:</span>
            <select
              value={filters.sort ?? ""}
              onChange={(e) => updateFilters({ ...filters, sort: (e.target.value || null) as FiltersState["sort"] })}
            >
              <option value="">Polecane</option>
              <option value="asc">Cena: od najniższej</option>
              <option value="desc">Cena: od najwyższej</option>
            </select>
          </label>
        </div>

        {chips.length > 0 && (
          <ul className={styles.chips} aria-label="Aktywne filtry">
            {chips.map((chip) => (
              <li key={chip.key}>
                <button type="button" className={styles.chip} onClick={chip.remove} aria-label={`Usuń filtr: ${chip.label}`}>
                  {chip.label} <CloseOutlined aria-hidden />
                </button>
              </li>
            ))}
            <li>
              <button type="button" className={styles.clearAll} onClick={() => updateFilters(EMPTY_FILTERS)}>
                Wyczyść wszystko
              </button>
            </li>
          </ul>
        )}

        <ProductGrid products={visible} page={page} onPageChange={setPage} onReset={() => updateFilters(EMPTY_FILTERS)} />
      </section>
    </div>
  );
};

export default ShopView;
