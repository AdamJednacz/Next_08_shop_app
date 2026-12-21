import type { Metadata } from "next";
import CartView from "@/components/cart/CartView";

import pageHeader from "@/components/layout/PageHeader.module.scss";
export const metadata: Metadata = { title: "Koszyk", robots: { index: false } };

const CartPage = () => {
  return (
    <div className="container page">
      <header className={pageHeader.header}>
        <p className="eyebrow">Twoje zakupy</p>
        <h1 className="page-title">Koszyk</h1>
      </header>
      <CartView />
    </div>
  );
};

export default CartPage;
