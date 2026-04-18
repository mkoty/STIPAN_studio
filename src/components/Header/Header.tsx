import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import styles from './Header.module.css';

const NAV = [
  { href: '#services', label: 'Services' },
  { href: '#works',    label: 'Works' },
  { href: '#about',    label: 'About' },
  { href: '#contact',  label: 'Contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <a href="#home" className={styles.brand} aria-label="STИPAN studio — на главную">
          <span>ST</span><span className={styles.accent}>И</span><span>PAN</span>
          <span className={styles.suffix}>studio</span>
        </a>

        <nav className={styles.navDesktop} aria-label="Основная навигация">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className={styles.link}>{n.label}</a>
          ))}
        </nav>

        <button
          className={styles.burger}
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.overlay}
            initial={{ y: '-100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className={styles.navMobile} aria-label="Мобильная навигация">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.href}
                  href={n.href}
                  className={styles.linkMobile}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.5 }}
                >
                  {n.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
