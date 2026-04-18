import { ReactNode } from 'react';
import styles from './Marquee.module.css';

type Props = {
  speedSec?: number;   // seconds for one full loop
  children: ReactNode;
  className?: string;
};

export function Marquee({ speedSec = 40, children, className }: Props) {
  return (
    <div className={`${styles.wrap} ${className ?? ''}`} aria-label="logos marquee">
      <div className={styles.track} style={{ animationDuration: `${speedSec}s` }}>
        <div className={styles.group}>{children}</div>
        <div className={styles.group} aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
