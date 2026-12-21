import Link from "next/link";

import styles from "./not-found.module.scss";
const NotFound = () => {
  return (
    <section className={`container ${styles.section}`}>
      <p className="eyebrow">Błąd 404</p>
      <h1 className="page-title">Nie znaleźliśmy tej strony</h1>
      <p className={styles.text}>
        Produkt mógł zostać wyprzedany albo adres jest niepoprawny. Zajrzyj do kolekcji — na pewno coś znajdziesz.
      </p>
      <Link href="/shop" className="btn">
        Wróć do sklepu
      </Link>
    </section>
  );
};

export default NotFound;
