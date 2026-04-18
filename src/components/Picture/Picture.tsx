import { CSSProperties } from 'react';
import styles from './Picture.module.css';

export type PictureSource = {
  srcset: string;
  type: string;
};

export type PictureAsset = {
  sources: PictureSource[];
  img: { src: string; w: number; h: number };
};

type Props = {
  asset: PictureAsset;
  alt: string;
  className?: string;
  style?: CSSProperties;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
};

export function Picture({ asset, alt, className, style, loading = 'lazy', fetchPriority = 'auto', sizes }: Props) {
  return (
    <picture className={`${styles.picture} ${className ?? ''}`} style={style}>
      {asset.sources.map((s) => (
        <source key={s.type} srcSet={s.srcset} type={s.type} sizes={sizes} />
      ))}
      <img
        src={asset.img.src}
        width={asset.img.w}
        height={asset.img.h}
        alt={alt}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        className={styles.img}
      />
    </picture>
  );
}
