import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Picture } from '@/components/Picture/Picture';
import { MagneticButton } from '@/components/MagneticButton/MagneticButton';
import { RevealText } from '@/components/RevealText/RevealText';
import { toAsset } from '@/assets/loadPicture';
import bgRaw from '@/assets/films/logo.jpg?w=960;1440;1920&format=avif;webp;jpg&as=picture';
import styles from './Hero.module.css';

const bg = toAsset(bgRaw);

export function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.bg} aria-hidden="true">
        <Picture asset={bg} alt="" loading="eager" fetchPriority="high" sizes="100vw" />
        <div className={styles.scrim} />
      </div>

      <div className={`container ${styles.content}`}>
        <p className={`t-mono ${styles.eyebrow}`}>Digital studio · Saint Petersburg</p>

        <h1 className={`h-display ${styles.title}`}>
          <RevealText as="span">ST<span className={styles.accent}>И</span>PAN</RevealText>
          <RevealText as="span" delay={0.1}>studio</RevealText>
          <RevealText as="span" delay={0.2}>web + apps</RevealText>
        </h1>

        <p className={styles.sub}>
          Разрабатываю веб-сервисы, сайты-визитки, мобильные и клиент-серверные приложения. Для стартапов и крупного бизнеса.
        </p>

        <div className={styles.cta}>
          <MagneticButton href="#contact">Обсудить проект</MagneticButton>
        </div>

        <motion.a
          href="#clients"
          className={styles.scroll}
          aria-label="Прокрутить вниз"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={20} /><span>scroll</span>
        </motion.a>
      </div>
    </section>
  );
}
