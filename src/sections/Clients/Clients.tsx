import { Marquee } from '@/components/Marquee/Marquee';
import { BrandIcon } from '@/components/BrandIcon/BrandIcon';
import { clients } from '@/data/clients';
import styles from './Clients.module.css';

export function Clients() {
  return (
    <section id="clients" className={styles.section} aria-label="Опыт работы — компании">
      <Marquee speedSec={50}>
        {clients.map((c) => (
          <span key={c.name} className={styles.item}>
            <BrandIcon brand={c.brand} fallbackName={c.name} size={48} />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
