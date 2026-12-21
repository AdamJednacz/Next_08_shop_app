"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button, Modal } from "antd";
import { DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import ProductForm from "./ProductForm";
import { createProductAction, deleteProductAction, updateProductAction } from "@/actions/products";
import { COLOR_NAMES, TYPE_LABELS, formatPrice } from "@/lib/catalog";
import type { ActionResult, ProductInput } from "@/types";
import styles from "./AdminTable.module.scss";
import type { ProductsTableMode, ProductsTableProps } from "@/types/admin";

const ProductsTable = ({ products }: ProductsTableProps) => {
  const router = useRouter();
  const [mode, setMode] = useState<ProductsTableMode>(null);
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(null);
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [pending, startTransition] = useTransition();

  const close = () => {
    setMode(null);
    setFormErrors({});
  };

  const handle = (run: () => Promise<ActionResult<unknown>>) =>
    startTransition(async () => {
      const res = await run();
      if (res.ok) {
        close();
        router.refresh();
      } else {
        setFormErrors(res.fieldErrors ?? {});
      }
      setNotice({ ok: res.ok, text: res.message ?? (res.ok ? "Gotowe." : "Coś poszło nie tak.") });
    });

  const submit = (values: ProductInput) =>
    handle(() => (mode?.kind === "edit" ? updateProductAction(mode.product.id, values) : createProductAction(values)));

  return (
    <section className={styles.section} aria-labelledby="products-heading">
      <div className={styles.head}>
        <h2 id="products-heading">Produkty ({products.length})</h2>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setMode({ kind: "add" })}>
          Dodaj produkt
        </Button>
      </div>

      <div role="status">
        {notice && <p className={`alert ${notice.ok ? "alert--success" : "alert--error"}`}>{notice.text}</p>}
      </div>

      <div className={styles.scroll} role="region" aria-labelledby="products-heading" tabIndex={0}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">ID</th>
              <th scope="col" className={styles.rowHeader}>Nazwa</th>
              <th scope="col">Rodzaj</th>
              <th scope="col">Rozmiar</th>
              <th scope="col">Stan</th>
              <th scope="col">Materiał</th>
              <th scope="col">Kolor</th>
              <th scope="col">Cena</th>
              <th scope="col"><span className="visually-hidden">Akcje</span></th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id}>
                <td>{p.id}</td>
                <th scope="row" className={styles.rowHeader}>{p.name}</th>
                <td>{TYPE_LABELS[p.type]}</td>
                <td>{p.size}</td>
                <td>{p.stock}</td>
                <td>{p.material}</td>
                <td>
                  <span className={styles.swatch} style={{ backgroundColor: p.color }} title={COLOR_NAMES[p.color]} />
                  <span className="visually-hidden">{COLOR_NAMES[p.color]}</span>
                </td>
                <td>{formatPrice(p.price)}</td>
                <td className={styles.actions}>
                  <Button
                    type="text"
                    icon={<EditOutlined />}
                    aria-label={`Edytuj ${p.name}`}
                    onClick={() => setMode({ kind: "edit", product: p })}
                  />
                  <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    aria-label={`Usuń ${p.name}`}
                    onClick={() => setMode({ kind: "delete", product: p })}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        open={mode !== null}
        onCancel={close}
        footer={null}
        destroyOnHidden
        title={mode?.kind === "edit" ? "Edytuj produkt" : mode?.kind === "add" ? "Dodaj produkt" : "Usuń produkt"}
      >
        {mode?.kind === "delete" ? (
          <>
            <p>
              Czy na pewno chcesz usunąć <strong>{mode.product.name}</strong> ({mode.product.size})? Tej operacji nie można
              cofnąć.
            </p>
            <div className={styles.modalActions}>
              <Button onClick={close}>Anuluj</Button>
              <Button danger type="primary" loading={pending} onClick={() => handle(() => deleteProductAction(mode.product.id))}>
                Usuń
              </Button>
            </div>
          </>
        ) : mode ? (
          <ProductForm
            initial={mode.kind === "edit" ? mode.product : undefined}
            serverErrors={formErrors}
            pending={pending}
            onSubmit={submit}
          />
        ) : null}
      </Modal>
    </section>
  );
};

export default ProductsTable;
