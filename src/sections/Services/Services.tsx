import { motion } from 'framer-motion';
import { services } from '@/data/services';
import { RevealText } from '@/components/RevealText/RevealText';
import styles from './Services.module.css';

export function Services() {
  return (
    <section id="services" className={`section ${styles.section}`}>
      <div className="container">
        <h2 className={`h-display ${styles.title}`}>
          <RevealText>Что делаем</RevealText>
        </h2>
        <ul className={styles.grid}>
          {services.map((s, i) => (
            <motion.li
              key={s.number}
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.num}>{s.number}</div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.desc}>{s.description}</p>
              <ul className={styles.tags}>
                {s.technologies.map((t) => <li key={t} className={styles.tag}>{t}</li>)}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
