import { motion } from 'framer-motion';
import { works } from '@/data/works';
import { Picture } from '@/components/Picture/Picture';
import { BrandIcon } from '@/components/BrandIcon/BrandIcon';
import { RevealText } from '@/components/RevealText/RevealText';
import styles from './Works.module.css';

export function Works() {
  return (
    <section id="works" className={`section ${styles.section}`}>
      <div className="container">
        <h2 className={`h-display ${styles.title}`}>
          <RevealText>Selected works</RevealText>
        </h2>

        <ul className={styles.list}>
          {works.map((w) => (
            <motion.li
              key={w.number}
              className={styles.item}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.meta}>
                <span className={styles.num}>{w.number}</span>
                <div className={styles.client}>
                  <BrandIcon brand={w.brand} fallbackName={w.client} size={28} />
                  <span className={styles.clientName}>{w.client}</span>
                </div>
                <span className={styles.year}>{w.year}</span>
                <p className={styles.desc}>{w.description}</p>
              </div>
              <div className={styles.media}>
                <Picture asset={w.image} alt={`${w.client} — обложка`} sizes="(min-width: 1024px) 50vw, 100vw" />
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
