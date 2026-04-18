# STИPAN studio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a one-page React studio site (`STИPAN studio`) inspired by lusion.co — mobile-first, dark theme, 6 sections (Hero / Clients / Services / Works / About / Contact), Russian language, no backend.

**Architecture:** Vite SPA. Single page with hash-anchored sections. Design tokens via CSS custom properties. Sections and components are isolated via CSS Modules. Smooth scroll via Lenis. Animations via Framer Motion. Images optimized at build time via `vite-imagetools` (WebP/AVIF + srcset).

**Tech Stack:** Vite 5, React 18, TypeScript 5, CSS Modules, Framer Motion, Lenis, vite-imagetools, @fontsource (Unbounded + Inter), simple-icons (brand SVGs), lucide-react (utility icons).

**Note on testing:** The spec explicitly excludes unit/e2e tests for this site-visitka. Verification per task is via `npm run build`, `tsc --noEmit`, and visual inspection in `npm run dev`. A final Lighthouse audit is the acceptance gate.

---

## File map

| Path | Responsibility |
|---|---|
| `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.gitignore` | Project scaffold |
| `public/favicon.svg` | Static favicon |
| `src/assets/films` | Symlink → `/films` (originals) |
| `src/styles/{reset,tokens,global}.css` | Reset, design tokens, global rules |
| `src/types.ts` | Shared TS types |
| `src/data/{services,works,clients,timeline}.ts` | Static content data |
| `src/hooks/useLenis.ts` | Mounts Lenis smooth scroll |
| `src/hooks/useMagnetic.ts` | Magnetic-cursor effect |
| `src/components/Picture/` | `<picture>` wrapper for vite-imagetools assets |
| `src/components/BrandIcon/` | Renders simple-icons SVG or text wordmark |
| `src/components/Marquee/` | Infinite horizontal marquee |
| `src/components/MagneticButton/` | Magnetic button/link primitive |
| `src/components/RevealText/` | Mask-reveal text on inView |
| `src/components/Cursor/` | Custom cursor (desktop only) |
| `src/components/Header/` | Fixed header + mobile menu |
| `src/components/Footer/` | Footer |
| `src/sections/{Hero,Clients,Services,Works,About,Contact}/` | Page sections |
| `src/App.tsx`, `src/App.module.css`, `src/main.tsx` | Root |

---

## Task 1: Scaffold Vite + React + TypeScript project

**Files:**
- Create: `package.json`, `tsconfig.json`, `tsconfig.node.json`, `vite.config.ts`, `index.html`, `.gitignore`, `src/main.tsx`, `src/App.tsx`, `src/vite-env.d.ts`

- [ ] **Step 1: Initialize package.json**

Create `package.json`:
```json
{
  "name": "stipan-studio",
  "private": true,
  "version": "0.1.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview --port 4173",
    "typecheck": "tsc -b --noEmit"
  }
}
```

- [ ] **Step 2: Install dependencies**

Run:
```bash
npm install react@^18.3.1 react-dom@^18.3.1 framer-motion@^11.5.0 lenis@^1.1.0 simple-icons@^13.0.0 lucide-react@^0.445.0
npm install -D vite@^5.4.0 @vitejs/plugin-react@^4.3.0 typescript@^5.5.0 @types/react@^18.3.0 @types/react-dom@^18.3.0 vite-imagetools@^7.0.0 sharp@^0.33.0 @fontsource/unbounded@^5.1.0 @fontsource/inter@^5.1.0
```

- [ ] **Step 3: Create tsconfig.json**

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "useDefineForClassFields": true,
    "lib": ["ES2022", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": false,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": { "@/*": ["src/*"] }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

Create `tsconfig.node.json`:
```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true,
    "strict": true
  },
  "include": ["vite.config.ts"]
}
```

- [ ] **Step 4: Create vite.config.ts**

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { imagetools } from 'vite-imagetools';
import path from 'node:path';

export default defineConfig({
  plugins: [react(), imagetools()],
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  server: { port: 5173, host: true },
});
```

- [ ] **Step 5: Create index.html**

```html
<!doctype html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <meta name="theme-color" content="#0E0E0E" />
    <title>STИPAN studio — веб-сервисы, сайты, мобильные приложения</title>
    <meta name="description" content="Студия Степана Сичкаря. Разрабатываем веб-сервисы, сайты-визитки, мобильные и клиент-серверные приложения." />
    <meta property="og:title" content="STИPAN studio" />
    <meta property="og:description" content="Веб-сервисы, сайты, мобильные и клиент-серверные приложения." />
    <meta property="og:type" content="website" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

- [ ] **Step 6: Create src/main.tsx, src/App.tsx, src/vite-env.d.ts, .gitignore**

`src/main.tsx`:
```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

`src/App.tsx`:
```tsx
export default function App() {
  return <main>STИPAN studio — bootstrap</main>;
}
```

`src/vite-env.d.ts`:
```ts
/// <reference types="vite/client" />
/// <reference types="vite-imagetools/client" />
```

`.gitignore`:
```
node_modules
dist
.DS_Store
*.local
.vite
.idea
```

- [ ] **Step 7: Create public/favicon.svg**

```bash
mkdir -p public
```

`public/favicon.svg`:
```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#0E0E0E"/><text x="16" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="18" fill="#D4FF3A">S</text></svg>
```

- [ ] **Step 8: Verify dev server boots**

Run:
```bash
npm run dev
```
Expected: Vite prints `Local: http://localhost:5173/` and the page shows "STИPAN studio — bootstrap". Stop with Ctrl+C.

- [ ] **Step 9: Verify build + typecheck**

Run:
```bash
npm run build
```
Expected: build succeeds, `dist/` is created.

- [ ] **Step 10: Commit**

```bash
git add package.json package-lock.json tsconfig.json tsconfig.node.json vite.config.ts index.html .gitignore public src
git commit -m "chore: scaffold Vite + React + TS project"
```

---

## Task 2: Films symlink + verify imagetools

**Files:**
- Create: `src/assets/films` (symlink to `../../films`)
- Create: `src/components/Picture/Picture.tsx`, `src/components/Picture/Picture.module.css`

- [ ] **Step 1: Create symlink**

```bash
mkdir -p src/assets
ln -s ../../films src/assets/films
ls -la src/assets/films
```
Expected: ls shows it as a symlink and lists film files.

- [ ] **Step 2: Sanity-check vite-imagetools resolution**

Add a temporary import in `src/App.tsx`:
```tsx
import logo from './assets/films/logo.jpg?w=480&format=webp&as=metadata';

export default function App() {
  return <main>STИPAN — {JSON.stringify(logo)}</main>;
}
```

Run `npm run dev`. Expected: page renders with metadata JSON containing `width`, `height`, `src`. Then revert App.tsx to its original content.

- [ ] **Step 3: Create Picture component**

`src/components/Picture/Picture.tsx`:
```tsx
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
```

`src/components/Picture/Picture.module.css`:
```css
.picture {
  display: block;
  position: relative;
  overflow: hidden;
}
.img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
```

- [ ] **Step 4: Add a helper for picture imports**

`src/assets/loadPicture.ts`:
```ts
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
```

- [ ] **Step 5: Commit**

```bash
git add src/assets src/components/Picture
git commit -m "feat(assets): symlink films + add Picture component and loader"
```

---

## Task 3: Design tokens + reset + global styles

**Files:**
- Create: `src/styles/reset.css`, `src/styles/tokens.css`, `src/styles/global.css`
- Modify: `src/main.tsx` (import styles + fontsource)

- [ ] **Step 1: Create reset.css**

`src/styles/reset.css`:
```css
*, *::before, *::after { box-sizing: border-box; }
* { margin: 0; padding: 0; }
html, body, #root { height: 100%; }
body {
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
img, picture, video, canvas, svg { display: block; max-width: 100%; }
input, button, textarea, select { font: inherit; color: inherit; }
button { background: none; border: 0; cursor: pointer; }
a { color: inherit; text-decoration: none; }
ul, ol { list-style: none; }
p, h1, h2, h3, h4, h5, h6 { overflow-wrap: break-word; }
```

- [ ] **Step 2: Create tokens.css**

`src/styles/tokens.css`:
```css
:root {
  --bg: #0E0E0E;
  --bg-elev: #1A1A1A;
  --fg: #F4F1EC;
  --fg-dim: rgba(244, 241, 236, 0.6);
  --fg-mute: rgba(244, 241, 236, 0.4);
  --accent: #D4FF3A;
  --border: rgba(244, 241, 236, 0.12);

  --font-display: 'Unbounded', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;

  --container-max: 1440px;
  --container-pad: clamp(16px, 4vw, 48px);
  --section-pad-y: clamp(80px, 12vw, 160px);

  --fs-hero: clamp(3rem, 12vw, 10rem);
  --fs-section: clamp(2rem, 6vw, 5rem);
  --fs-body: clamp(1rem, 1.1vw, 1.125rem);
  --fs-small: 0.875rem;

  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
  --dur-fast: 200ms;
  --dur-base: 450ms;
  --dur-slow: 800ms;
}
```

- [ ] **Step 3: Create global.css**

`src/styles/global.css`:
```css
html { scroll-behavior: auto; /* Lenis handles smooth */ }
body {
  background: var(--bg);
  color: var(--fg);
  font-family: var(--font-body);
  font-size: var(--fs-body);
  line-height: 1.5;
}
::selection { background: var(--accent); color: var(--bg); }
:focus-visible { outline: 2px solid var(--accent); outline-offset: 4px; border-radius: 2px; }

.container {
  max-width: var(--container-max);
  margin-inline: auto;
  padding-inline: var(--container-pad);
}
.section { padding-block: var(--section-pad-y); }

.h-display { font-family: var(--font-display); font-weight: 800; line-height: 0.95; letter-spacing: -0.02em; }
.t-mono { font-family: var(--font-body); text-transform: uppercase; letter-spacing: 0.12em; font-size: var(--fs-small); }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.001ms !important;
    transition-duration: 0.001ms !important;
    scroll-behavior: auto !important;
  }
}
```

- [ ] **Step 4: Wire styles into main.tsx**

Replace `src/main.tsx`:
```tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import '@fontsource/unbounded/800.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/700.css';
import './styles/reset.css';
import './styles/tokens.css';
import './styles/global.css';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
```

- [ ] **Step 5: Verify in dev**

Run `npm run dev`. Expected: page background is `#0E0E0E`, body text is light, Inter font is applied.

- [ ] **Step 6: Commit**

```bash
git add src/styles src/main.tsx
git commit -m "style: add design tokens, reset, global styles, fonts"
```

---

## Task 4: Shared types + data files

**Files:**
- Create: `src/types.ts`, `src/data/services.ts`, `src/data/works.ts`, `src/data/clients.ts`, `src/data/timeline.ts`

- [ ] **Step 1: Create src/types.ts**

```ts
import type { PictureAsset } from '@/components/Picture/Picture';

export type Service = {
  number: string;
  title: string;
  description: string;
  technologies: string[];
};

export type BrandKey =
  | 'vk'
  | 'siemens'
  | 'epam'
  | 'johnsonandjohnson'
  | 'labcorp'
  | 'arcadia'
  | 'oneTech'
  | 'ontargetlabs'
  | 'uralairlines';

export type WorkCase = {
  number: string;
  client: string;
  brand?: BrandKey;
  year: string;
  description: string;
  image: PictureAsset;
};

export type Client = {
  name: string;
  brand?: BrandKey;
};

export type TimelinePoint = {
  year: string;
  company: string;
};
```

- [ ] **Step 2: Create src/data/services.ts**

```ts
import type { Service } from '@/types';

export const services: Service[] = [
  {
    number: '01',
    title: 'Веб-сервисы',
    description: 'SPA, дашборды, корпоративные порталы, редакторы, real-time интерфейсы.',
    technologies: ['React', 'Vue', 'TypeScript', 'NestJS', 'Node'],
  },
  {
    number: '02',
    title: 'Сайты-визитки',
    description: 'Лендинги, портфолио, корпоративные сайты с быстрой загрузкой и SEO-основой.',
    technologies: ['React', 'Next.js', 'Framer Motion'],
  },
  {
    number: '03',
    title: 'Мобильные приложения',
    description: 'Кросс-платформенные приложения с нативным UX и PWA.',
    technologies: ['React Native', 'PWA'],
  },
  {
    number: '04',
    title: 'Клиент-серверные решения',
    description: 'От API-бэкенда до фронта, включая интеграции и модули компьютерного зрения.',
    technologies: ['Node', 'NestJS', 'C#', 'Computer Vision'],
  },
];
```

- [ ] **Step 3: Create src/data/clients.ts**

```ts
import type { Client } from '@/types';

export const clients: Client[] = [
  { name: 'VK',                brand: 'vk' },
  { name: 'Siemens',           brand: 'siemens' },
  { name: 'EPAM',              brand: 'epam' },
  { name: 'Johnson & Johnson', brand: 'johnsonandjohnson' },
  { name: 'LabCorp',           brand: 'labcorp' },
  { name: 'Arcadia',           brand: 'arcadia' },
  { name: '01.tech',           brand: 'oneTech' },
  { name: 'OnTarget labs',     brand: 'ontargetlabs' },
  { name: 'Уральские Авиалинии', brand: 'uralairlines' },
];
```

- [ ] **Step 4: Create src/data/timeline.ts**

```ts
import type { TimelinePoint } from '@/types';

export const timeline: TimelinePoint[] = [
  { year: '2015', company: 'EPAM' },
  { year: '2016', company: 'Arcadia' },
  { year: '2020', company: 'OnTarget' },
  { year: '2021', company: 'Siemens' },
  { year: '2023', company: 'VK / Dzen' },
  { year: '2025', company: '01.tech' },
  { year: '2026', company: 'STИPAN studio' },
];
```

- [ ] **Step 5: Create src/data/works.ts**

```ts
import type { WorkCase } from '@/types';
import { toAsset } from '@/assets/loadPicture';

import dzenRaw       from '@/assets/films/000639730006.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture';
import vkRaw         from '@/assets/films/000639730023.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture';
import siemensRaw    from '@/assets/films/DSC08415 3.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture';
import jjRaw         from '@/assets/films/DSC08423.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture';
import uralRaw       from '@/assets/films/DSC08574 1.jpg?w=480;960;1440&format=avif;webp;jpg&as=picture';

export const works: WorkCase[] = [
  {
    number: '01',
    client: 'Dzen.ru',
    brand: 'vk',
    year: '2023 — 2025',
    description:
      'Главная, видео, рекламные интеграции. Развитие одной из самых посещаемых страниц рунета — интерфейсы, которыми ежедневно пользуются миллионы людей. Фокус на скорости, качестве поисковой выдачи и удобстве.',
    image: toAsset(dzenRaw),
  },
  {
    number: '02',
    client: 'VK',
    brand: 'vk',
    year: '2023 — 2025',
    description:
      'Работа над продуктами одной из крупнейших технологических компаний страны. Продуктовая разработка, внутренние инструменты, стандарты качества уровня big tech.',
    image: toAsset(vkRaw),
  },
  {
    number: '03',
    client: 'Siemens — промышленное управление',
    brand: 'siemens',
    year: '2021 — 2022',
    description:
      'Веб-интерфейсы для управления газовыми двигателями и контроля производства. R&D-проекты с компьютерным зрением. Руководство командой внутри отдела R&D.',
    image: toAsset(siemensRaw),
  },
  {
    number: '04',
    client: 'Johnson & Johnson, LabCorp',
    brand: 'johnsonandjohnson',
    year: '2016 — 2020',
    description:
      'Продуктовая разработка для Fortune 500 в медицине и биотехе. Работа напрямую с заказчиками, проектирование интерфейсов для сложных бизнес-процессов.',
    image: toAsset(jjRaw),
  },
  {
    number: '05',
    client: 'Уральские Авиалинии',
    brand: 'uralairlines',
    year: '2016 — 2020',
    description:
      'Внутренние системы российской авиакомпании. Интерактивные карты и оперативные инструменты для сотрудников.',
    image: toAsset(uralRaw),
  },
];
```

- [ ] **Step 6: Verify TS compiles**

Run:
```bash
npm run typecheck
```
Expected: no errors.

- [ ] **Step 7: Commit**

```bash
git add src/types.ts src/data
git commit -m "feat(data): add services, works, clients, timeline content"
```

---

## Task 5: BrandIcon component

**Files:**
- Create: `src/components/BrandIcon/BrandIcon.tsx`, `src/components/BrandIcon/BrandIcon.module.css`

- [ ] **Step 1: Implement BrandIcon**

`src/components/BrandIcon/BrandIcon.tsx`:
```tsx
import { siVk, siSiemens, siEpam, siJohnsonandjohnson } from 'simple-icons/icons';
import type { BrandKey } from '@/types';
import styles from './BrandIcon.module.css';

const SI_PATHS: Partial<Record<BrandKey, string>> = {
  vk: siVk.path,
  siemens: siSiemens.path,
  epam: siEpam.path,
  johnsonandjohnson: siJohnsonandjohnson.path,
};

const WORDMARKS: Partial<Record<BrandKey, string>> = {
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
```

`src/components/BrandIcon/BrandIcon.module.css`:
```css
.icon {
  color: var(--fg-dim);
  transition: color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out);
}
.icon:hover { color: var(--fg); transform: scale(1.05); }

.wordmark {
  font-family: var(--font-display);
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--fg-dim);
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  transition: color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out);
}
.wordmark:hover { color: var(--fg); transform: scale(1.05); }
```

- [ ] **Step 2: Verify imports resolve**

Run:
```bash
npm run typecheck
```
Expected: no errors. (If `simple-icons/icons` import path is wrong for the installed version, switch to `import { siVk } from 'simple-icons'` per their docs and re-run.)

- [ ] **Step 3: Commit**

```bash
git add src/components/BrandIcon
git commit -m "feat(ui): add BrandIcon (simple-icons + wordmark fallback)"
```

---

## Task 6: Marquee component

**Files:**
- Create: `src/components/Marquee/Marquee.tsx`, `src/components/Marquee/Marquee.module.css`

- [ ] **Step 1: Implement Marquee**

`src/components/Marquee/Marquee.tsx`:
```tsx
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
```

`src/components/Marquee/Marquee.module.css`:
```css
.wrap {
  overflow: hidden;
  width: 100%;
  border-block: 1px solid var(--border);
  padding-block: 32px;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
          mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}
.track {
  display: flex;
  width: max-content;
  animation: scroll linear infinite;
  will-change: transform;
}
.group {
  display: flex;
  align-items: center;
  gap: clamp(40px, 6vw, 80px);
  padding-inline: clamp(20px, 3vw, 40px);
}
@keyframes scroll {
  from { transform: translate3d(0, 0, 0); }
  to   { transform: translate3d(-50%, 0, 0); }
}
@media (prefers-reduced-motion: reduce) {
  .track { animation: none; }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Marquee
git commit -m "feat(ui): add infinite Marquee component"
```

---

## Task 7: MagneticButton component

**Files:**
- Create: `src/hooks/useMagnetic.ts`, `src/components/MagneticButton/MagneticButton.tsx`, `src/components/MagneticButton/MagneticButton.module.css`

- [ ] **Step 1: Implement useMagnetic hook**

`src/hooks/useMagnetic.ts`:
```ts
import { useEffect, useRef } from 'react';

export function useMagnetic<T extends HTMLElement>(strength = 0.25, max = 12) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;

    let raf = 0;
    function onMove(e: PointerEvent) {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      const x = Math.max(-max, Math.min(max, dx));
      const y = Math.max(-max, Math.min(max, dy));
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      });
    }
    function onLeave() {
      if (!el) return;
      cancelAnimationFrame(raf);
      el.style.transform = 'translate3d(0, 0, 0)';
    }
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [strength, max]);

  return ref;
}
```

- [ ] **Step 2: Implement MagneticButton**

`src/components/MagneticButton/MagneticButton.tsx`:
```tsx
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
```

`src/components/MagneticButton/MagneticButton.module.css`:
```css
.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 18px 32px;
  border-radius: 999px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1rem;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  transition: background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out);
  will-change: transform;
}
.inner { display: inline-flex; align-items: center; gap: 8px; }

.solid {
  background: var(--accent);
  color: var(--bg);
}
.solid:hover { background: var(--fg); }

.ghost {
  background: transparent;
  color: var(--fg);
  border: 1px solid var(--border);
}
.ghost:hover { border-color: var(--fg); }
```

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useMagnetic.ts src/components/MagneticButton
git commit -m "feat(ui): add MagneticButton + useMagnetic hook"
```

---

## Task 8: RevealText component

**Files:**
- Create: `src/components/RevealText/RevealText.tsx`, `src/components/RevealText/RevealText.module.css`

- [ ] **Step 1: Implement RevealText**

`src/components/RevealText/RevealText.tsx`:
```tsx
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
```

`src/components/RevealText/RevealText.module.css`:
```css
.mask {
  display: inline-block;
  overflow: hidden;
  vertical-align: top;
}
.line { display: inline-block; will-change: transform; }
```

- [ ] **Step 2: Commit**

```bash
git add src/components/RevealText
git commit -m "feat(ui): add RevealText (mask reveal on inView)"
```

---

## Task 9: Lenis smooth-scroll hook + Cursor

**Files:**
- Create: `src/hooks/useLenis.ts`, `src/components/Cursor/Cursor.tsx`, `src/components/Cursor/Cursor.module.css`

- [ ] **Step 1: Implement useLenis**

`src/hooks/useLenis.ts`:
```ts
import { useEffect } from 'react';
import Lenis from 'lenis';

export function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let raf = 0;
    function tick(time: number) {
      lenis.raf(time);
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);

    // Anchor links: intercept hash navigation and smooth-scroll via Lenis.
    function onClick(e: MouseEvent) {
      const target = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const id = target.getAttribute('href')!.slice(1);
      if (!id) return;
      const node = document.getElementById(id);
      if (!node) return;
      e.preventDefault();
      lenis.scrollTo(node, { offset: -80 });
      history.replaceState(null, '', `#${id}`);
    }
    document.addEventListener('click', onClick);

    // Honor initial hash on mount.
    if (location.hash) {
      const id = location.hash.slice(1);
      const node = document.getElementById(id);
      if (node) setTimeout(() => lenis.scrollTo(node, { offset: -80, immediate: true }), 50);
    }

    return () => {
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
}
```

- [ ] **Step 2: Implement Cursor**

`src/components/Cursor/Cursor.tsx`:
```tsx
import { useEffect, useRef, useState } from 'react';
import styles from './Cursor.module.css';

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    let raf = 0;
    let x = 0, y = 0, tx = 0, ty = 0;
    function move(e: PointerEvent) { tx = e.clientX; ty = e.clientY; }
    function tick() {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(tick);
    }
    function over(e: PointerEvent) {
      const t = e.target as HTMLElement;
      setHovering(!!t.closest('a, button, [data-cursor="hover"]'));
    }
    window.addEventListener('pointermove', move);
    document.addEventListener('pointerover', over);
    raf = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('pointermove', move);
      document.removeEventListener('pointerover', over);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!enabled) return null;
  return <div ref={dotRef} className={`${styles.dot} ${hovering ? styles.hover : ''}`} aria-hidden="true" />;
}
```

`src/components/Cursor/Cursor.module.css`:
```css
.dot {
  position: fixed;
  top: 0;
  left: 0;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--accent);
  pointer-events: none;
  z-index: 9999;
  mix-blend-mode: difference;
  transition: width var(--dur-fast) var(--ease-out), height var(--dur-fast) var(--ease-out), background var(--dur-fast) var(--ease-out);
}
.hover {
  width: 48px;
  height: 48px;
  background: var(--fg);
}
@media (pointer: coarse), (prefers-reduced-motion: reduce) {
  .dot { display: none; }
}
```

Hide native cursor only on desktop fine-pointer screens — add to `global.css`:
```css
@media (pointer: fine) and (min-width: 1024px) {
  body:not(.no-custom-cursor) { cursor: none; }
  body:not(.no-custom-cursor) a, body:not(.no-custom-cursor) button { cursor: none; }
}
```

- [ ] **Step 3: Commit**

```bash
git add src/hooks/useLenis.ts src/components/Cursor src/styles/global.css
git commit -m "feat(ui): add Lenis smooth scroll + custom Cursor (desktop only)"
```

---

## Task 10: Header (with mobile menu)

**Files:**
- Create: `src/components/Header/Header.tsx`, `src/components/Header/Header.module.css`

- [ ] **Step 1: Implement Header**

`src/components/Header/Header.tsx`:
```tsx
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
```

`src/components/Header/Header.module.css`:
```css
.header {
  position: fixed;
  inset: 0 0 auto 0;
  z-index: 100;
  background: linear-gradient(180deg, rgba(14,14,14,0.85), rgba(14,14,14,0));
  backdrop-filter: blur(8px);
}
.bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 16px;
}

.brand {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.25rem;
  letter-spacing: 0.02em;
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
}
.brand .accent { color: var(--accent); }
.brand .suffix {
  font-family: var(--font-body);
  font-weight: 400;
  font-size: 0.75rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--fg-dim);
  margin-inline-start: 4px;
}

.navDesktop { display: none; gap: 32px; }
.link {
  font-size: 0.875rem;
  letter-spacing: 0.04em;
  color: var(--fg-dim);
  transition: color var(--dur-fast) var(--ease-out);
}
.link:hover { color: var(--fg); }

.burger { color: var(--fg); display: inline-flex; }

.overlay {
  position: fixed;
  inset: 0;
  background: var(--bg);
  z-index: 99;
  display: grid;
  place-items: center;
}
.navMobile { display: flex; flex-direction: column; gap: 24px; align-items: center; }
.linkMobile {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2rem, 10vw, 4rem);
}

@media (min-width: 768px) {
  .navDesktop { display: inline-flex; }
  .burger { display: none; }
  .overlay { display: none; }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Header
git commit -m "feat(layout): add fixed Header with mobile fullscreen menu"
```

---

## Task 11: Footer

**Files:**
- Create: `src/components/Footer/Footer.tsx`, `src/components/Footer/Footer.module.css`

- [ ] **Step 1: Implement Footer**

`src/components/Footer/Footer.tsx`:
```tsx
import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.row}`}>
        <span>© 2026 STИPAN studio · Санкт-Петербург</span>
        <span className={styles.muted}>
          Названия и знаки принадлежат их владельцам и используются для обозначения опыта работы.
        </span>
      </div>
    </footer>
  );
}
```

`src/components/Footer/Footer.module.css`:
```css
.footer {
  border-top: 1px solid var(--border);
  padding-block: 32px;
  font-size: var(--fs-small);
  color: var(--fg-dim);
}
.row {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.muted { color: var(--fg-mute); font-size: 0.75rem; }
@media (min-width: 768px) {
  .row { flex-direction: row; align-items: center; justify-content: space-between; }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/components/Footer
git commit -m "feat(layout): add Footer"
```

---

## Task 12: Hero section

**Files:**
- Create: `src/sections/Hero/Hero.tsx`, `src/sections/Hero/Hero.module.css`

- [ ] **Step 1: Implement Hero**

`src/sections/Hero/Hero.tsx`:
```tsx
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Picture } from '@/components/Picture/Picture';
import { MagneticButton } from '@/components/MagneticButton/MagneticButton';
import { RevealText } from '@/components/RevealText/RevealText';
import { toAsset } from '@/assets/loadPicture';
import bgRaw from '@/assets/films/logo.jpg?w=960;1440;1920&format=avif;webp;jpg&as=picture';
import styles from './Hero.module.css';

const bg = toAsset(bgRaw);

export function Hero() {
  return (
    <section id="home" className={styles.hero}>
      <div className={styles.bg} aria-hidden="true">
        <Picture asset={bg} alt="" loading="eager" fetchPriority="high" sizes="100vw" />
        <div className={styles.scrim} />
      </div>

      <div className={`container ${styles.content}`}>
        <p className={`t-mono ${styles.eyebrow}`}>Digital studio · Saint Petersburg</p>

        <h1 className={`h-display ${styles.title}`}>
          <RevealText as="span">ST<span className={styles.accent}>И</span>PAN</RevealText>
          <RevealText as="span" delay={0.1}>studio</RevealText>
          <RevealText as="span" delay={0.2}>web + apps</RevealText>
        </h1>

        <p className={styles.sub}>
          Разрабатываю веб-сервисы, сайты-визитки, мобильные и клиент-серверные приложения. Для стартапов и крупного бизнеса.
        </p>

        <div className={styles.cta}>
          <MagneticButton href="#contact">Обсудить проект</MagneticButton>
        </div>

        <motion.a
          href="#clients"
          className={styles.scroll}
          aria-label="Прокрутить вниз"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={20} /><span>scroll</span>
        </motion.a>
      </div>
    </section>
  );
}
```

`src/sections/Hero/Hero.module.css`:
```css
.hero {
  position: relative;
  min-height: 100svh;
  display: flex;
  align-items: center;
  overflow: hidden;
}
.bg { position: absolute; inset: 0; z-index: 0; }
.bg :global(picture), .bg :global(img) { width: 100%; height: 100%; }
.scrim {
  position: absolute; inset: 0;
  background: linear-gradient(180deg, rgba(14,14,14,0.7), rgba(14,14,14,0.95));
}

.content {
  position: relative;
  z-index: 1;
  width: 100%;
  display: grid;
  gap: 24px;
  padding-block: 120px 80px;
}
.eyebrow { color: var(--fg-dim); }
.title {
  display: flex;
  flex-direction: column;
  font-size: var(--fs-hero);
  text-transform: lowercase;
}
.title :first-child { text-transform: none; }
.accent { color: var(--accent); }

.sub { max-width: 560px; color: var(--fg-dim); font-size: clamp(1rem, 1.4vw, 1.25rem); }
.cta { margin-top: 16px; }

.scroll {
  position: absolute;
  left: var(--container-pad);
  bottom: 24px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--fg-dim);
  font-size: var(--fs-small);
  text-transform: uppercase;
  letter-spacing: 0.16em;
}
@media (min-width: 1024px) {
  .scroll { left: auto; right: var(--container-pad); }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/sections/Hero
git commit -m "feat(section): add Hero with reveal title and CTA"
```

---

## Task 13: Clients section (marquee)

**Files:**
- Create: `src/sections/Clients/Clients.tsx`, `src/sections/Clients/Clients.module.css`

- [ ] **Step 1: Implement Clients**

`src/sections/Clients/Clients.tsx`:
```tsx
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
```

`src/sections/Clients/Clients.module.css`:
```css
.section { padding-block: clamp(40px, 6vw, 80px); }
.item {
  display: inline-flex;
  align-items: center;
  height: 48px;
}
```

- [ ] **Step 2: Commit**

```bash
git add src/sections/Clients
git commit -m "feat(section): add Clients marquee"
```

---

## Task 14: Services section

**Files:**
- Create: `src/sections/Services/Services.tsx`, `src/sections/Services/Services.module.css`

- [ ] **Step 1: Implement Services**

`src/sections/Services/Services.tsx`:
```tsx
import { motion } from 'framer-motion';
import { services } from '@/data/services';
import { RevealText } from '@/components/RevealText/RevealText';
import styles from './Services.module.css';

export function Services() {
  return (
    <section id="services" className={`section ${styles.section}`}>
      <div className="container">
        <h2 className={`h-display ${styles.title}`}>
          <RevealText>Что делаем</RevealText>
        </h2>
        <ul className={styles.grid}>
          {services.map((s, i) => (
            <motion.li
              key={s.number}
              className={styles.card}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.7, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.num}>{s.number}</div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.desc}>{s.description}</p>
              <ul className={styles.tags}>
                {s.technologies.map((t) => <li key={t} className={styles.tag}>{t}</li>)}
              </ul>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
```

`src/sections/Services/Services.module.css`:
```css
.title { font-size: var(--fs-section); margin-bottom: clamp(40px, 6vw, 80px); }

.grid {
  display: grid;
  gap: clamp(16px, 2vw, 32px);
  grid-template-columns: 1fr;
}
.card {
  background: var(--bg-elev);
  border: 1px solid var(--border);
  border-radius: 16px;
  padding: clamp(24px, 3vw, 40px);
  display: grid;
  gap: 16px;
  transition: border-color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out);
}
.card:hover { border-color: var(--accent); transform: translateY(-4px); }

.num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 1.5rem;
  color: var(--accent);
}
.cardTitle {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.5rem, 2.5vw, 2rem);
  line-height: 1.1;
}
.desc { color: var(--fg-dim); }

.tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 8px; }
.tag {
  font-size: 0.75rem;
  padding: 6px 12px;
  border: 1px solid var(--border);
  border-radius: 999px;
  color: var(--fg-dim);
  letter-spacing: 0.04em;
}

@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/sections/Services
git commit -m "feat(section): add Services grid"
```

---

## Task 15: Works section

**Files:**
- Create: `src/sections/Works/Works.tsx`, `src/sections/Works/Works.module.css`

- [ ] **Step 1: Implement Works**

`src/sections/Works/Works.tsx`:
```tsx
import { motion } from 'framer-motion';
import { works } from '@/data/works';
import { Picture } from '@/components/Picture/Picture';
import { BrandIcon } from '@/components/BrandIcon/BrandIcon';
import { RevealText } from '@/components/RevealText/RevealText';
import styles from './Works.module.css';

export function Works() {
  return (
    <section id="works" className={`section ${styles.section}`}>
      <div className="container">
        <h2 className={`h-display ${styles.title}`}>
          <RevealText>Selected works</RevealText>
        </h2>

        <ul className={styles.list}>
          {works.map((w) => (
            <motion.li
              key={w.number}
              className={styles.item}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -15% 0px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className={styles.meta}>
                <span className={styles.num}>{w.number}</span>
                <div className={styles.client}>
                  <BrandIcon brand={w.brand} fallbackName={w.client} size={28} />
                  <span className={styles.clientName}>{w.client}</span>
                </div>
                <span className={styles.year}>{w.year}</span>
                <p className={styles.desc}>{w.description}</p>
              </div>
              <div className={styles.media}>
                <Picture asset={w.image} alt={`${w.client} — обложка`} sizes="(min-width: 1024px) 50vw, 100vw" />
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
```

`src/sections/Works/Works.module.css`:
```css
.title { font-size: var(--fs-section); margin-bottom: clamp(40px, 6vw, 80px); }

.list { display: grid; gap: clamp(40px, 6vw, 96px); }

.item {
  display: grid;
  gap: 24px;
  padding-block: clamp(24px, 4vw, 48px);
  border-top: 1px solid var(--border);
  align-items: start;
  grid-template-columns: 1fr;
}
.meta { display: grid; gap: 12px; align-content: start; }
.num {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(2.5rem, 6vw, 5rem);
  color: var(--accent);
  line-height: 1;
}
.client {
  display: inline-flex;
  align-items: center;
  gap: 12px;
}
.clientName {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(1.25rem, 2vw, 1.75rem);
}
.year { font-size: var(--fs-small); color: var(--fg-dim); text-transform: uppercase; letter-spacing: 0.16em; }
.desc { color: var(--fg-dim); max-width: 56ch; }

.media {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-elev);
}
.media :global(img) { transition: transform 600ms var(--ease-out); }
.item:hover .media :global(img) { transform: scale(1.04); }

@media (min-width: 1024px) {
  .item { grid-template-columns: 5fr 7fr; gap: 48px; }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/sections/Works
git commit -m "feat(section): add Selected Works list"
```

---

## Task 16: About section

**Files:**
- Create: `src/sections/About/About.tsx`, `src/sections/About/About.module.css`

- [ ] **Step 1: Implement About**

`src/sections/About/About.tsx`:
```tsx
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
```

`src/sections/About/About.module.css`:
```css
.section { background: var(--bg); }

.head { display: grid; gap: 32px; margin-bottom: clamp(64px, 8vw, 120px); }
.portrait {
  border-radius: 16px;
  overflow: hidden;
  aspect-ratio: 4 / 5;
  background: var(--bg-elev);
}
.intro { display: grid; gap: 24px; align-content: center; }
.title { font-size: var(--fs-section); }
.lead { color: var(--fg-dim); font-size: clamp(1rem, 1.4vw, 1.25rem); max-width: 56ch; }

.principles {
  display: grid;
  gap: 32px;
  margin-bottom: clamp(64px, 8vw, 120px);
}
.principles li { display: grid; gap: 12px; padding-block: 24px; border-top: 1px solid var(--border); }
.pNum { font-family: var(--font-display); font-weight: 800; color: var(--accent); }
.pTitle { font-family: var(--font-display); font-weight: 800; font-size: clamp(1.5rem, 3vw, 2.5rem); }
.pBody { color: var(--fg-dim); max-width: 56ch; }

.timeline { margin-bottom: clamp(64px, 8vw, 120px); }
.tlTitle { color: var(--fg-dim); margin-bottom: 24px; }
.tlList {
  display: grid;
  gap: 12px;
  border-top: 1px solid var(--border);
  padding-top: 16px;
}
.tlItem {
  display: grid;
  grid-template-columns: 80px 1fr;
  gap: 16px;
  padding-block: 8px;
  border-bottom: 1px solid var(--border);
}
.tlYear { font-family: var(--font-display); font-weight: 800; color: var(--accent); }
.tlCompany { color: var(--fg); }

.hobbies {}
.hobbyList { display: grid; gap: 16px; grid-template-columns: 1fr; }
.hobby { display: grid; gap: 8px; }
.hobbyMedia {
  aspect-ratio: 4 / 5;
  border-radius: 12px;
  overflow: hidden;
  background: var(--bg-elev);
}
.hobbyLabel { font-size: var(--fs-small); color: var(--fg-dim); text-transform: uppercase; letter-spacing: 0.16em; }

@media (min-width: 768px) {
  .head { grid-template-columns: 1fr 1fr; gap: 48px; }
  .principles { grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .principles li { border-top: 1px solid var(--border); }
  .tlList { grid-template-columns: repeat(7, 1fr); gap: 0; }
  .tlItem { grid-template-columns: 1fr; border-bottom: 0; border-right: 1px solid var(--border); padding: 12px; }
  .tlItem:last-child { border-right: 0; }
  .hobbyList { grid-template-columns: repeat(3, 1fr); gap: 24px; }
}
```

- [ ] **Step 2: Commit**

```bash
git add src/sections/About
git commit -m "feat(section): add About with principles, timeline, hobbies"
```

---

## Task 17: Contact section

**Files:**
- Create: `src/sections/Contact/Contact.tsx`, `src/sections/Contact/Contact.module.css`

- [ ] **Step 1: Implement Contact**

`src/sections/Contact/Contact.tsx`:
```tsx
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
```

`src/sections/Contact/Contact.module.css`:
```css
.title {
  font-size: var(--fs-section);
  display: grid;
  margin-bottom: 32px;
}
.lead { color: var(--fg-dim); margin-bottom: clamp(40px, 6vw, 80px); max-width: 56ch; }

.list { display: grid; gap: 16px; }
.row {}
.row :global(a) {
  width: 100%;
  justify-content: space-between;
  padding: 24px 28px;
}
.label { font-family: var(--font-display); font-weight: 800; }
.value { color: var(--fg-dim); font-family: var(--font-body); font-weight: 400; text-transform: none; letter-spacing: 0; flex: 1; text-align: right; margin-inline: 16px; }
```

- [ ] **Step 2: Commit**

```bash
git add src/sections/Contact
git commit -m "feat(section): add Contact with CTA links"
```

---

## Task 18: Assemble App + activate Lenis

**Files:**
- Modify: `src/App.tsx`, create `src/App.module.css`

- [ ] **Step 1: Implement App**

`src/App.tsx`:
```tsx
import { useLenis } from '@/hooks/useLenis';
import { Cursor } from '@/components/Cursor/Cursor';
import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import { Hero } from '@/sections/Hero/Hero';
import { Clients } from '@/sections/Clients/Clients';
import { Services } from '@/sections/Services/Services';
import { Works } from '@/sections/Works/Works';
import { About } from '@/sections/About/About';
import { Contact } from '@/sections/Contact/Contact';
import styles from './App.module.css';

export default function App() {
  useLenis();
  return (
    <>
      <Cursor />
      <Header />
      <main className={styles.main}>
        <Hero />
        <Clients />
        <Services />
        <Works />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
```

`src/App.module.css`:
```css
.main { display: block; }
```

- [ ] **Step 2: Run dev server and visually verify**

Run:
```bash
npm run dev
```

Walk through manually:
- Hero shows large title with green «И».
- Anchor links scroll smoothly between sections.
- Mobile menu opens at width ≤ 767px.
- Marquee runs continuously.
- Hover on Works items zooms image.
- Custom cursor visible only on desktop.

Stop with Ctrl+C.

- [ ] **Step 3: Production build**

Run:
```bash
npm run build
npm run preview
```
Open the printed URL and verify visually. Stop with Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add src/App.tsx src/App.module.css
git commit -m "feat: assemble App with Lenis + all sections"
```

---

## Task 19: Reduced-motion + a11y polish pass

**Files:**
- Modify: `src/styles/global.css`, any component file as needed.

- [ ] **Step 1: Add `:root { color-scheme: dark; }` to tokens**

Edit `src/styles/tokens.css`, append inside `:root { ... }`:
```css
  color-scheme: dark;
```

- [ ] **Step 2: Verify reduced-motion**

In Chrome DevTools → Rendering → "Emulate CSS prefers-reduced-motion: reduce". Reload.
Expected: marquee static, cursor hidden, RevealText shows without animation, magnetic effect disabled, Lenis disabled (native scroll).

- [ ] **Step 3: Verify keyboard navigation**

Use Tab key from page top. Expected: every link/button receives a visible accent outline. No element is skipped or trapped (mobile menu closes on click).

- [ ] **Step 4: Verify contrast**

Spot-check `--fg-dim` (`rgba(244,241,236,0.6)`) on `--bg` in DevTools color picker. Expected contrast ≥ 4.5 for body. If failing for small text, raise alpha to 0.7 in tokens.

- [ ] **Step 5: Commit**

```bash
git add src/styles
git commit -m "chore(a11y): color-scheme dark + verify reduced-motion + contrast"
```

---

## Task 20: Performance audit

**Files:** none (verification only)

- [ ] **Step 1: Production build**

Run:
```bash
npm run build
```
Expected: build succeeds. Note the printed asset sizes — main JS chunk should be ≤ 250 KB (uncompressed) / ≤ 100 KB gzip.

- [ ] **Step 2: Preview and Lighthouse**

Run:
```bash
npm run preview -- --port 4173
```

Open Chrome → DevTools → Lighthouse → Mode: Navigation → Device: **Mobile** → Categories: Performance + Accessibility + Best Practices + SEO. Run audit on `http://localhost:4173/`.

Expected gates:
- Performance ≥ 90
- Accessibility ≥ 95
- LCP < 2.5s
- CLS < 0.1

If Performance < 90, common fixes (apply only what's needed):
- Hero image: drop largest size to 1440 if 1920 is over budget.
- Reduce `framer-motion` import surface (import only used motion factories).
- Add `<link rel="preload" as="image" href="<hero src>">` to `index.html` for the hero image.

Stop preview with Ctrl+C.

- [ ] **Step 3: Final commit**

If you applied any fixes:
```bash
git add -p
git commit -m "perf: tune for mobile Lighthouse ≥ 90"
```

If not, no commit needed.

---

## Self-review checklist (post-write, before execution)

- Spec coverage: Hero ✓ (T12), Clients ✓ (T13), Services ✓ (T14), Works ✓ (T15), About ✓ (T16), Contact ✓ (T17), Header ✓ (T10), Footer ✓ (T11), tokens ✓ (T3), data ✓ (T4), Picture pipeline ✓ (T2), Marquee ✓ (T6), MagneticButton ✓ (T7), RevealText ✓ (T8), Lenis + Cursor ✓ (T9), BrandIcon ✓ (T5), reduced-motion ✓ (T19), Lighthouse ✓ (T20).
- No placeholders: every step has concrete code or a concrete command.
- Type consistency: `PictureAsset` defined in T2, used in T4 (`works.ts`) and consumed by `Picture` in T12/T15/T16. `BrandKey` defined in T4, consumed by `BrandIcon` in T5 and `clients.ts`/`works.ts`.
- File-naming consistency: all components use `Foo/Foo.tsx + Foo.module.css`. All hooks live under `src/hooks/`.