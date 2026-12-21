import Link from "next/link";
import { CATEGORY_NAV } from "@/lib/nav";
import styles from "./Footer.module.scss";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <p className={styles.logo}>Fasco</p>
          <p className={styles.tagline}>Codzienne ubrania z dobrych materiałów. Projektowane, żeby nosić je latami.</p>
        </div>

        <nav aria-label="Sklep">
          <p className={styles.heading}>Sklep</p>
          <ul>
            <li><Link href="/shop">Wszystkie produkty</Link></li>
            {CATEGORY_NAV.map((c) => (
              <li key={c.type}>
                <Link href={`/shop?type=${encodeURIComponent(c.type)}`}>{c.plural}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Konto">
          <p className={styles.heading}>Konto</p>
          <ul>
            <li><Link href="/login">Logowanie</Link></li>
            <li><Link href="/register">Rejestracja</Link></li>
            <li><Link href="/cart">Koszyk</Link></li>
          </ul>
        </nav>

        <div>
          <p className={styles.heading}>Obsługa</p>
          <ul>
            <li>Darmowa dostawa od 200 zł</li>
            <li>30 dni na zwrot</li>
            <li>Wysyłka w 24 h</li>
          </ul>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <span>© {new Date().getFullYear()} Fasco. Projekt demonstracyjny — zamówienia nie są realizowane.</span>
        <a href="https://github.com/AdamJednacz/Next_08_shop_app" target="_blank" rel="noreferrer">
          Kod źródłowy ↗
        </a>
      </div>
    </footer>
  );
};

export default Footer;
