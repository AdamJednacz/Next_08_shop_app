"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckOutlined } from "@ant-design/icons";
import ProductSwatch from "@/components/ui/ProductSwatch";
import QuantityCounter from "./QuantityCounter";
import StockBar from "./StockBar";
import { useCart } from "@/components/cart/CartProvider";
import { COLOR_NAMES, TYPE_LABELS, formatPrice } from "@/lib/catalog";
import { SIZES } from "@/types";
import styles from "./ProductDetails.module.scss";
import type { ProductDetailsProps } from "@/types/product";

const ProductDetails = ({ product }: ProductDetailsProps) => {
  const { addItem, items } = useCart();
  const inCart = items.find((i) => i.productId === product.id)?.quantity ?? 0;
  const available = Math.max(0, product.stock - inCart);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    const qty = Math.min(quantity, available);
    if (qty < 1) return;
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      size: product.size,
      color: product.color,
      type: product.type,
      quantity: qty,
      maxQuantity: product.stock,
    });
    setQuantity(1);
    setAdded(true);
  };

  return (
    <article className={styles.layout}>
      <div className={styles.gallery}>
        <div className={styles.main}>
          <ProductSwatch color={product.color} type={product.type} variant="hero" />
        </div>
        <ProductSwatch color={product.color} type={product.type} variant="detail" />
        <div className={styles.fabric} style={{ background: product.color }} role="img" aria-label={`Tkanina: ${product.material}`}>
          <span>{product.material}</span>
        </div>
      </div>

      <div className={styles.info}>
        <div className={styles.sticky}>
          <p className="eyebrow">{TYPE_LABELS[product.type]}</p>
          <h1 className={styles.name}>{product.name}</h1>
          <p className={styles.price}>{formatPrice(product.price)}</p>
          {product.description && <p className={styles.description}>{product.description}</p>}

          <div className={styles.option}>
            <p className={styles.label}>
              Kolor: <span>{COLOR_NAMES[product.color]}</span>
            </p>
            <span className={styles.colorDot} style={{ background: product.color }} aria-hidden />
          </div>

          <div className={styles.option}>
            <p className={styles.label}>
              Rozmiar: <span>{product.size}</span>
            </p>
            <ul className={styles.sizes}>
              {SIZES.map((s) => (
                <li key={s}>
                  <span
                    className={styles.size}
                    aria-current={s === product.size ? "true" : undefined}
                    data-unavailable={s !== product.size || undefined}
                    title={s === product.size ? "Wybrany rozmiar" : "Ten model nie jest dostępny w tym rozmiarze"}
                  >
                    {s}
                    {s !== product.size && <span className="visually-hidden"> (niedostępny)</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <StockBar stock={product.stock} />

          {available > 0 ? (
            <div className={styles.buy}>
              <QuantityCounter value={Math.min(quantity, available)} max={available} onChange={setQuantity} />
              <button type="button" className="btn" onClick={handleAdd}>
                Dodaj do koszyka — {formatPrice(product.price * Math.min(quantity, available))}
              </button>
            </div>
          ) : (
            <p className="alert alert--error">
              {product.stock === 0 ? "Produkt chwilowo niedostępny." : "Masz w koszyku wszystkie dostępne sztuki."}
            </p>
          )}

          <div role="status" className={styles.status}>
            {added && (
              <p className="alert alert--success">
                Dodano do koszyka. <Link href="/cart">Przejdź do koszyka</Link>
              </p>
            )}
          </div>

          <ul className={styles.perks}>
            <li><CheckOutlined aria-hidden /> Darmowa dostawa od 200 zł</li>
            <li><CheckOutlined aria-hidden /> Wysyłka w 24 h</li>
            <li><CheckOutlined aria-hidden /> 30 dni na zwrot</li>
          </ul>

          <div className={styles.accordion} role="group" aria-label="Informacje o produkcie">
            <details open>
              <summary>Szczegóły</summary>
              <p>{product.description || "Model z kolekcji podstawowej Fasco."} Krój regularny, rozmiar {product.size}.</p>
            </details>
            <details>
              <summary>Materiał i pielęgnacja</summary>
              <p>
                {product.material}. Pranie w 30°C na lewej stronie, nie suszyć w suszarce bębnowej, prasować w niskiej
                temperaturze.
              </p>
            </details>
            <details>
              <summary>Dostawa i zwroty</summary>
              <p>Kurier lub paczkomat w 1–2 dni robocze. Zwrot do 30 dni od otrzymania przesyłki.</p>
            </details>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductDetails;
