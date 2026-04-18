import { Send, Mail, Phone, ArrowUpRight } from 'lucide-react';
import { RevealText } from '@/components/RevealText/RevealText';
import { MagneticButton } from '@/components/MagneticButton/MagneticButton';
import styles from './Contact.module.css';

const CTAS = [
  { icon: Send,  label: 'Telegram', value: '@stepan_sichkar', href: 'https://t.me/stepan_sichkar' },
  { icon: Mail,  label: 'Email',    value: 'mkoty@yandex.ru',  href: 'mailto:mkoty@yandex.ru' },
  { icon: Phone, label: 'Phone',    value: '+7 952 357 45 76', href: 'tel:+79523574576' },
];

export function Contact() {
  return (
    <section id="contact" className={`section ${styles.section}`}>
      <div className="container">
        <h2 className={`h-display ${styles.title}`}>
          <RevealText>Let's build</RevealText>
          <RevealText delay={0.1}>something.</RevealText>
        </h2>
        <p className={styles.lead}>Напишите в удобный канал. Отвечаю в течение дня.</p>

        <ul className={styles.list}>
          {CTAS.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className={styles.row}>
              <MagneticButton href={href} variant="ghost">
                <Icon size={18} />
                <span className={styles.label}>{label}</span>
                <span className={styles.value}>{value}</span>
                <ArrowUpRight size={18} />
              </MagneticButton>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
