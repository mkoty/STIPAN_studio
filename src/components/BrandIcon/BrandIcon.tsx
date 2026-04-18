import { siVk, siSiemens } from 'simple-icons/icons';
import type { BrandKey } from '@/types';
import styles from './BrandIcon.module.css';

// Note: siEpam and siJohnsonandjohnson are absent from simple-icons v13.
// Those brands are handled by the WORDMARKS fallback below.
const SI_PATHS: Partial<Record<BrandKey, string>> = {
  vk: siVk.path,
  siemens: siSiemens.path,
};

const WORDMARKS: Partial<Record<BrandKey, string>> = {
  epam: 'EPAM',
  johnsonandjohnson: 'J&J',
  labcorp: 'LabCorp',
  arcadia: 'Arcadia',
  oneTech: '01.tech',
  ontargetlabs: 'OnTarget labs',
  uralairlines: 'Уральские Авиалинии',
};

type Props = {
  brand?: BrandKey;
  fallbackName?: string;
  size?: number;
  className?: string;
};

export function BrandIcon({ brand, fallbackName, size = 32, className }: Props) {
  if (brand && SI_PATHS[brand]) {
    return (
      <svg
        role="img"
        aria-label={fallbackName ?? brand}
        viewBox="0 0 24 24"
        height={size}
        width="auto"
        className={`${styles.icon} ${className ?? ''}`}
      >
        <path d={SI_PATHS[brand]!} fill="currentColor" />
      </svg>
    );
  }
  const text = (brand && WORDMARKS[brand]) ?? fallbackName ?? '';
  return (
    <span
      className={`${styles.wordmark} ${className ?? ''}`}
      style={{ fontSize: size * 0.45, lineHeight: `${size}px` }}
      aria-label={text}
    >
      {text}
    </span>
  );
}
