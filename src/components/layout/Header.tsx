"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { ShoppingOutlined } from "@ant-design/icons";
import MobileNav from "./MobileNav";
import { useUser } from "@/components/auth/UserProvider";
import { useCart } from "@/components/cart/CartProvider";
import { signOut } from "@/actions/auth";
import { CATEGORY_NAV } from "@/lib/nav";
import styles from "./Header.module.scss";

const NavLinks = () => {
  const pathname = usePathname();
  const params = useSearchParams();
  const activeType = pathname === "/shop" ? params.get("type") : null;

  return (
    <ul className={styles.links}>
      <li>
        <Link
          href="/shop"
          className={styles.link}
          aria-current={pathname === "/shop" && !activeType ? "page" : undefined}
        >
          Wszystko
        </Link>
      </li>
      {CATEGORY_NAV.map((c) => (
        <li key={c.type}>
          <Link
            href={`/shop?type=${encodeURIComponent(c.type)}`}
            className={styles.link}
            aria-current={activeType === c.type ? "page" : undefined}
          >
            {c.plural}
          </Link>
        </li>
      ))}
    </ul>
  );
};

const Header = () => {
  const user = useUser();
  const { count, ready } = useCart();
  const cartCount = ready ? count : 0;

  return (
    <header className={styles.header}>
      <a href="#main" className={styles.skip}>
        Przejdź do treści
      </a>
      <p className={styles.promo}>Darmowa dostawa od 200 zł · Zwrot do 30 dni</p>

      <div className={`container ${styles.bar}`}>
        <MobileNav>
          <nav aria-label="Menu mobilne" className={styles.drawerNav}>
            <Suspense fallback={null}>
              <NavLinks />
            </Suspense>
          </nav>
          <div className={styles.drawerAccount}>
            {user ? (
              <>
                <p>
                  Zalogowano jako <strong>{user.name}</strong>
                </p>
                {user.role === "admin" && (
                  <Link href="/admin" className="btn btn--ghost btn--block">
                    Panel admina
                  </Link>
                )}
                <form action={signOut}>
                  <button type="submit" className="btn btn--ghost btn--block">
                    Wyloguj
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link href="/login" className="btn btn--block">
                  Zaloguj się
                </Link>
                <Link href="/register" className="btn btn--ghost btn--block">
                  Załóż konto
                </Link>
              </>
            )}
          </div>
        </MobileNav>

        <nav aria-label="Kategorie" className={styles.desktopNav}>
          <Suspense fallback={null}>
            <NavLinks />
          </Suspense>
        </nav>

        <Link href="/" className={styles.logo} aria-label="Fasco — strona główna">
          Fasco
        </Link>

        <div className={styles.actions}>
          {user?.role === "admin" && (
            <Link href="/admin" className={`${styles.action} ${styles.hideMobile}`}>
              Panel
            </Link>
          )}
          {user ? (
            <form action={signOut} className={styles.hideMobile}>
              <button type="submit" className={styles.action} title={`Zalogowano jako ${user.name}`}>
                Wyloguj
              </button>
            </form>
          ) : (
            <Link href="/login" className={`${styles.action} ${styles.hideMobile}`}>
              Zaloguj
            </Link>
          )}
          <Link href="/cart" className={styles.action} aria-label={`Koszyk, produktów: ${cartCount}`}>
            <ShoppingOutlined aria-hidden className={styles.cartIcon} />
            <span className={styles.hideMobile}>Koszyk</span>
            <span className={styles.count}>({cartCount})</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;
