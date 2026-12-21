import { formatPrice } from "@/lib/catalog";
import styles from "./AdminTable.module.scss";
import type { OrdersTableProps } from "@/types/admin";

const dateFmt = new Intl.DateTimeFormat("pl-PL", { dateStyle: "short", timeStyle: "short" });

const OrdersTable = ({ orders }: OrdersTableProps) => {
  return (
    <section className={styles.section} aria-labelledby="orders-heading">
      <div className={styles.head}>
        <h2 id="orders-heading">Zamówienia ({orders.length})</h2>
      </div>

      {orders.length === 0 ? (
        <p className={styles.empty}>Brak zamówień. Pojawią się tu po złożeniu zamówienia w koszyku.</p>
      ) : (
        <div className={styles.scroll} role="region" aria-labelledby="orders-heading" tabIndex={0}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th scope="col" className={styles.rowHeader}>Nr</th>
                <th scope="col">Data</th>
                <th scope="col">Klient</th>
                <th scope="col">Produkty</th>
                <th scope="col">Suma</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <th scope="row" className={styles.rowHeader}>{o.id}</th>
                  <td>{dateFmt.format(new Date(o.createdAt.replace(" ", "T") + "Z"))}</td>
                  <td>
                    {o.buyer}
                    <br />
                    <small>{o.email}</small>
                  </td>
                  <td>
                    <ul className={styles.items}>
                      {o.items.map((i, idx) => (
                        <li key={idx}>
                          {i.quantity} × {i.name} ({i.size}) — {formatPrice(i.price)}
                        </li>
                      ))}
                    </ul>
                  </td>
                  <td>{formatPrice(o.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default OrdersTable;
