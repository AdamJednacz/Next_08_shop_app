import { getProducts } from "@/lib/products";
import { getOrders } from "@/lib/orders";
import ProductsTable from "@/components/admin/ProductsTable";
import OrdersTable from "@/components/admin/OrdersTable";

import pageHeader from "@/components/layout/PageHeader.module.scss";
const AdminPage = () => {
  const products = getProducts();
  const orders = getOrders();

  return (
    <>
      <header className={pageHeader.header}>
        <p className="eyebrow">Zarządzanie sklepem</p>
        <h1 className="page-title">Panel admina</h1>
      </header>
      <ProductsTable products={products} />
      <OrdersTable orders={orders} />
    </>
  );
};

export default AdminPage;
