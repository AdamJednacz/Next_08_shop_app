"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useTransition } from "react";
import { DeleteOutlined } from "@ant-design/icons";
import { useCart } from "./CartProvider";
import { useUser } from "@/components/auth/UserProvider";
import QuantityCounter from "@/components/product/QuantityCounter";
import ProductSwatch from "@/components/ui/ProductSwatch";
import { getCartSnapshotAction, placeOrderAction } from "@/actions/orders";
import { COLOR_NAMES, formatPrice, FREE_SHIPPING_FROM, shippingFor } from "@/lib/catalog";
import styles from "./CartView.module.scss";

const focusOnMount = (element: HTMLElement | null) => element?.focus();

const CartView = () => {
  const { items, total, ready, setQuantity, removeItem, clear, sync } = useCart();
  const shipping = shippingFor(total);
  const user = useUser();
  const [pending, startTransition] = useTransition();
  const [result, setResult] = useState<{ ok: boolean; message?: string } | null>(null);
  const synced = useRef(false);

  useEffect(() => {
    if (!ready || synced.current || items.length === 0) return;
    synced.current = true;
    getCartSnapshotAction(items.map((i) => i.productId)).then(sync);
  }, [ready, items, sync]);

  if (!ready) return <p aria-busy="true">Wczytywanie koszyka…</p>;

  if (result?.ok) {
    return (
      <div className={styles.empty}>
        <p className="alert alert--success" tabIndex={-1} ref={focusOnMount}>{result.message}</p>
        <Link href="/shop" className="btn">Kupuj dalej</Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <p>Twój koszyk jest pusty.</p>
        <Link href="/shop" className="btn">Przejdź do sklepu</Link>
      </div>
    );
  }

  const placeOrder = () =>
    startTransition(async () => {
      const res = await placeOrderAction(items.map((i) => ({ productId: i.productId, quantity: i.quantity })));
      setResult(res);
      if (res.ok) clear();
    });

  return (
    <div className={styles.layout}>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.productId} className={styles.item}>
            <div className={styles.thumb}>
              <ProductSwatch color={item.color} type={item.type} variant="thumb" />
            </div>
            <div className={styles.details}>
              <Link href={`/shop/${item.productId}`} className={styles.name}>
                {item.name}
              </Link>
              <p className={styles.meta}>
                Rozmiar {item.size} · {COLOR_NAMES[item.color]} · {formatPrice(item.price)} / szt.
              </p>
              <div className={styles.row}>
                <QuantityCounter
                  value={item.quantity}
                  max={item.maxQuantity}
                  onChange={(q) => setQuantity(item.productId, q)}
                  label={`Ilość: ${item.name}`}
                />
                <button
                  type="button"
                  className={styles.remove}
                  onClick={() => removeItem(item.productId)}
                  aria-label={`Usuń ${item.name} z koszyka`}
                >
                  <DeleteOutlined aria-hidden /> Usuń
                </button>
              </div>
            </div>
            <p className={styles.lineTotal}>{formatPrice(item.price * item.quantity)}</p>
          </li>
        ))}
      </ul>

      <aside className={styles.summary} aria-label="Podsumowanie">
        <h2>Podsumowanie</h2>
        <dl>
          <div><dt>Produkty</dt><dd>{formatPrice(total)}</dd></div>
          <div><dt>Dostawa</dt><dd>{shipping === 0 ? "Gratis" : formatPrice(shipping)}</dd></div>
          <div className={styles.total}><dt>Razem</dt><dd>{formatPrice(total + shipping)}</dd></div>
        </dl>
        {shipping > 0 && (
          <p className={styles.note}>Brakuje {formatPrice(FREE_SHIPPING_FROM - total)} do darmowej dostawy.</p>
        )}

        {result && !result.ok && <p className="alert alert--error" role="alert">{result.message}</p>}

        {user ? (
          <button type="button" className="btn btn--block" onClick={placeOrder} disabled={pending}>
            {pending ? "Składanie zamówienia…" : "Złóż zamówienie"}
          </button>
        ) : (
          <Link href="/login?next=/cart" className="btn btn--block">
            Zaloguj się, aby zamówić
          </Link>
        )}
        <p className={styles.note}>Projekt demonstracyjny — zamówienie nie jest opłacane ani wysyłane.</p>
      </aside>
    </div>
  );
};

export default CartView;
