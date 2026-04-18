import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.row}`}>
        <span>© 2026 STИPAN studio · Санкт-Петербург</span>
        <span className={styles.muted}>
          Названия и знаки принадлежат их владельцам и используются для обозначения опыта работы.
        </span>
      </div>
    </footer>
  );
}
