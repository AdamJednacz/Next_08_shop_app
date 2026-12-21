import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/catalog";
import styles from "./Hero.module.scss";
import type { HeroProps } from "@/types/home";

const Hero = ({ spotlight }: HeroProps) => {
  return (
    <section className={`container ${styles.hero}`} aria-labelledby="hero-title">
      <div className={styles.copy}>
        <p className="eyebrow">Kolekcja jesień / zima 2026</p>
        <h1 id="hero-title" className={styles.title}>
          Codzienne ubrania,
          <br />
          <em>zrobione porządnie.</em>
        </h1>
        <p className={styles.lead}>
          T-shirty z grubej bawełny, koszule z lnu i bluzy, które nie tracą formy. Bez sezonowych trendów — rzeczy do
          noszenia latami.
        </p>
        <div className={styles.ctas}>
          <Link href="/shop" className="btn">
            Zobacz kolekcję
          </Link>
          <Link href="/shop?type=Hoodie" className="link-arrow">
            Bluzy
          </Link>
        </div>
        <dl className={styles.facts}>
          <div>
            <dt>Materiały</dt>
            <dd>100% bawełna, len, merino</dd>
          </div>
          <div>
            <dt>Zwroty</dt>
            <dd>30 dni, bez pytań</dd>
          </div>
        </dl>
      </div>

      <div className={styles.visual}>
        <div className={styles.figure}>
          <Image src="/men.png" alt="Model w szarym swetrze i sztruksowych spodniach" width={392} height={570} priority sizes="(max-width: 860px) 60vw, 26vw" />
        </div>
        <div className={`${styles.figure} ${styles.figureSecond}`}>
          <Image src="/men_2.png" alt="Model w rudym golfie i czarnych spodniach" width={249} height={568} priority sizes="(max-width: 860px) 40vw, 17vw" />
        </div>
        {spotlight && (
          <Link href={`/shop/${spotlight.id}`} className={styles.tag}>
            <span className={styles.tagLabel}>Nowość</span>
            <span>{spotlight.name}</span>
            <span className={styles.tagPrice}>{formatPrice(spotlight.price)}</span>
          </Link>
        )}
      </div>
    </section>
  );
};

export default Hero;
