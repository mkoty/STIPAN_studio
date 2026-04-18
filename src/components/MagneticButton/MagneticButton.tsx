import { ReactNode } from 'react';
import { useMagnetic } from '@/hooks/useMagnetic';
import styles from './MagneticButton.module.css';

type CommonProps = { children: ReactNode; className?: string; variant?: 'solid' | 'ghost' };
type AnchorProps = CommonProps & { href: string; onClick?: never };
type ButtonProps = CommonProps & { onClick: () => void; href?: never };
type Props = AnchorProps | ButtonProps;

export function MagneticButton(props: Props) {
  const ref = useMagnetic<HTMLElement>(0.3, 10);
  const cls = `${styles.btn} ${styles[props.variant ?? 'solid']} ${props.className ?? ''}`;

  if ('href' in props && props.href !== undefined) {
    return (
      <a ref={ref as React.RefObject<HTMLAnchorElement>} href={props.href} className={cls}>
        <span className={styles.inner}>{props.children}</span>
      </a>
    );
  }
  return (
    <button ref={ref as React.RefObject<HTMLButtonElement>} type="button" onClick={props.onClick} className={cls}>
      <span className={styles.inner}>{props.children}</span>
    </button>
  );
}
