import styles from "./Promises.module.scss";

const ITEMS = [
  { title: "Darmowa dostawa", text: "Przy zamówieniach od 200 zł, wysyłka w 24 godziny." },
  { title: "30 dni na zwrot", text: "Nie pasuje? Odeślij bez podawania przyczyny." },
  { title: "Dobre materiały", text: "Bawełna organiczna, len i wełna merino." },
  { title: "Bezpieczne zakupy", text: "Szyfrowane połączenie i sprawdzone metody płatności." },
];

const Promises = () => {
  return (
    <section className={`container ${styles.section}`} aria-label="Dlaczego Fasco">
      <ul className={styles.grid}>
        {ITEMS.map((item, i) => (
          <li key={item.title} className={styles.item}>
            <span className={styles.num}>{String(i + 1).padStart(2, "0")}</span>
            <h3 className={styles.title}>{item.title}</h3>
            <p className={styles.text}>{item.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Promises;
