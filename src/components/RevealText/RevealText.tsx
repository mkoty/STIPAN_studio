import { motion, useReducedMotion } from 'framer-motion';
import { ElementType, ReactNode } from 'react';
import styles from './RevealText.module.css';

type Props = {
  as?: ElementType;
  children: ReactNode;
  delay?: number;
  className?: string;
};

export function RevealText({ as: Tag = 'span', children, delay = 0, className }: Props) {
  const reduced = useReducedMotion();
  const MotionTag = motion(Tag);

  if (reduced) {
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <span className={`${styles.mask} ${className ?? ''}`}>
      <MotionTag
        initial={{ y: '110%' }}
        whileInView={{ y: '0%' }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
        className={styles.line}
      >
        {children}
      </MotionTag>
    </span>
  );
}
