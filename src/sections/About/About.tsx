import { motion } from 'framer-motion';
import { Picture } from '@/components/Picture/Picture';
import { RevealText } from '@/components/RevealText/RevealText';
import { timeline } from '@/data/timeline';
import { toAsset } from '@/assets/loadPicture';
import portraitRaw from '@/assets/films/logo.jpg?w=600;1200&format=avif;webp;jpg&as=picture';
import boxRaw      from '@/assets/films/DSC08419 1.jpg?w=480;960&format=avif;webp;jpg&as=picture';
import motoRaw     from '@/assets/films/DSC08431.jpg?w=480;960&format=avif;webp;jpg&as=picture';
import asiaRaw     from '@/assets/films/DSC08453 1.jpg?w=480;960&format=avif;webp;jpg&as=picture';
import styles from './About.module.css';

const portrait = toAsset(portraitRaw);
const box = toAsset(boxRaw);
const moto = toAsset(motoRaw);
const asia = toAsset(asiaRaw);

const PRINCIPLES = [
  { n: '01', title: 'Скорость без потери качества', body: 'Mobile-first, автотесты, чистый код — потому что быстро и хорошо совместимы.' },
  { n: '02', title: 'Полный стек',                   body: 'От React/Vue/TS на фронте до Node/NestJS/C# на бэке. Один исполнитель — меньше передач, меньше ошибок.' },
  { n: '03', title: 'Долгая поддержка',              body: 'Проект не заканчивается релизом. Поддерживаю и развиваю то, что делаю.' },
];

const HOBBIES = [
  { label: 'Бокс',                  asset: box },
  { label: 'Мотоциклы',             asset: moto },
  { label: 'Юго-восточная Азия',    asset: asia },
];

export function About() {
  return (
    <section id="about" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.head}>
          <div className={styles.portrait}>
            <Picture asset={portrait} alt="Степан Сичкарь" sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div className={styles.intro}>
            <h2 className={`h-display ${styles.title}`}><RevealText>Обо мне</RevealText></h2>
            <p className={styles.lead}>
              Степан Сичкарь. 9+ лет фронтенд-разработки. От геномных браузеров в EPAM до главной Яндекс.Дзена в VK
              и промышленного управления в Siemens. Сейчас — собственная студия.
            </p>
          </div>
        </div>

        <ol className={styles.principles}>
          {PRINCIPLES.map((p, i) => (
            <motion.li
              key={p.n}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
            >
              <span className={styles.pNum}>{p.n}</span>
              <h3 className={styles.pTitle}>{p.title}</h3>
              <p className={styles.pBody}>{p.body}</p>
            </motion.li>
          ))}
        </ol>

        <div className={styles.timeline}>
          <h3 className={`t-mono ${styles.tlTitle}`}>Карьера</h3>
          <ol className={styles.tlList}>
            {timeline.map((t) => (
              <li key={`${t.year}-${t.company}`} className={styles.tlItem}>
                <span className={styles.tlYear}>{t.year}</span>
                <span className={styles.tlCompany}>{t.company}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.hobbies}>
          <h3 className={`t-mono ${styles.tlTitle}`}>Вне работы</h3>
          <ul className={styles.hobbyList}>
            {HOBBIES.map((h) => (
              <li key={h.label} className={styles.hobby}>
                <div className={styles.hobbyMedia}>
                  <Picture asset={h.asset} alt={h.label} sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <span className={styles.hobbyLabel}>{h.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
