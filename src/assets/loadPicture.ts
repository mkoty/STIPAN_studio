import type { PictureAsset } from '@/components/Picture/Picture';

// Vite-imagetools `as=picture` returns: { sources: { 'image/avif': string; 'image/webp': string; 'image/jpeg': string }, img: { src: string; w: number; h: number } }
// We normalize that shape into our PictureAsset.
type RawPicture = {
  sources: Record<string, string>;
  img: { src: string; w: number; h: number };
};

export function toAsset(raw: RawPicture): PictureAsset {
  return {
    sources: Object.entries(raw.sources).map(([type, srcset]) => ({ type, srcset })),
    img: raw.img,
  };
}
