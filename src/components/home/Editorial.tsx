import Image from "next/image";
import Link from "next/link";
import styles from "./Editorial.module.scss";

const Editorial = () => {
  return (
    <section className={styles.band} aria-labelledby="editorial-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.images}>
          <Image src="/woman_2.png" alt="Cztery kobiety w jesiennych stylizacjach" width={426} height={150} sizes="(max-width: 860px) 92vw, 34vw" />
          <Image src="/woman.png" alt="Dwie uśmiechnięte kobiety na różowym tle" width={426} height={150} sizes="(max-width: 860px) 92vw, 34vw" />
        </div>
        <div className={styles.copy}>
          <p className="eyebrow">Nasze podejście</p>
          <h2 id="editorial-title" className={styles.quote}>
            „Mniej rzeczy w szafie, <em>ale takich, które naprawdę lubisz nosić.”</em>
          </h2>
          <p className={styles.text}>
            Szyjemy w małych seriach z certyfikowanej bawełny i lnu. Każdy model testujemy przez kilka miesięcy, zanim
            trafi do sprzedaży.
          </p>
          <Link href="/shop" className="link-arrow">
            Poznaj kolekcję
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Editorial;
