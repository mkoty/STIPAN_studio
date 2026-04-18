# STИPAN studio — Design Spec

**Date:** 2026-04-18
**Owner:** Степан Сичкарь (stepan.sichkar@1win.pro)
**Status:** Draft → pending user approval

## Purpose

Сайт-визитка студии веб-разработки одного человека. Должен убедить потенциального заказчика (от стартапа до крупного бизнеса) заказать разработку веб-сервиса, сайта-визитки, мобильного или клиент-серверного приложения.

Эталон визуального языка — lusion.co (современная креативная студия). Адаптируем под Степана Сичкаря: 9.5 лет фронтенда, опыт в VK, Siemens R&D, EPAM, Arcadia (Johnson & Johnson, LabCorp, Уральские Авиалинии), 01.tech.

## Success criteria

- Сайт открывается и выглядит впечатляюще на мобильном (375px) и десктопе (1440px+).
- Lighthouse mobile: Performance ≥ 90, LCP < 2.5s, CLS < 0.1.
- Фото из папки `films/` (исходники 15–30 MB) оптимизированы при билде — итоговый вес каждой картинки на странице ≤ 200 KB.
- Все секции доступны через URL-якоря (`/#services`, `/#works` и т.д.).
- Нет бэкенда, нет форм с отправкой, нет CMS.
- `prefers-reduced-motion` уважается.

## Non-goals

- SEO/SSR — Vite SPA, без Next.js. Если понадобится индексация — добавим позже отдельным проектом.
- i18n — только русский.
- WebGL / Three.js — не используем (решение принято в брейншторме: вариант A «Lusion-inspired lite»).
- Формы с бэкендом / интеграции с сервисами email.
- Блог, статьи, динамический контент.
- CMS, админка, авторизация.

## Tech stack

| Слой | Выбор | Обоснование |
|---|---|---|
| Сборка | Vite 5 | Быстрый dev-сервер, простой prod-билд |
| UI | React 18 + TypeScript | Строгая типизация данных проектов/услуг |
| Стили | CSS Modules + CSS custom properties | Скоуп по умолчанию, нет runtime-cost |
| Анимация | Framer Motion | Декларативные motion-компоненты, scroll-variants |
| Smooth scroll | Lenis | Эталон для Lusion-like сайтов |
| Шрифты | Google Fonts (self-hosted через `@fontsource`) | Офлайн-доступ, нет запросов к Google в runtime |
| Оптимизация картинок | `vite-imagetools` | WebP/AVIF + srcset на этапе билда |

Никаких UI-китов (MUI, Chakra, shadcn). Всё — свои компоненты.

## Information architecture

Одностраничник. Порядок секций:

1. `#home` — **Hero**
2. `#clients` — **Trusted clients** (marquee с лого компаний)
3. `#services` — **Services** (что делаем)
4. `#works` — **Selected works** (6 кейсов)
5. `#about` — **About** (о Степане, кино-блок)
6. `#contact` — **Contact** (CTA на tg/mail/phone)

Навигация:
- Фиксированный хедер сверху. Слева — лого-марка «STИPAN studio». Справа — ссылки-якоря `Services / Works / About / Contact`.
- На мобилке (< 768px) — бургер → фулл-скрин оверлей с теми же ссылками крупным шрифтом.
- Клик по ссылке: плавный скролл до секции + обновление `location.hash` (через History API, без перезагрузки).
- При прямом заходе по `#works` — скроллим на эту секцию после монтирования.

## Visual language

### Color tokens

| Токен | Значение | Применение |
|---|---|---|
| `--bg` | `#0E0E0E` | Основной фон |
| `--bg-elev` | `#1A1A1A` | Карточки, hover-поверхности |
| `--fg` | `#F4F1EC` | Основной текст |
| `--fg-dim` | `rgba(244, 241, 236, 0.6)` | Вторичный текст, лого-марки |
| `--accent` | `#D4FF3A` | Акцентная «И» в бренде, CTA, ховеры |
| `--border` | `rgba(244, 241, 236, 0.12)` | Разделители |

### Typography

- **Display / Headings:** Unbounded (ExtraBold, 800). Альтернатива — Space Grotesk, если Unbounded выглядит слишком декоративно.
- **Body:** Inter (400 / 500).
- **Размеры** через `clamp()` (fluid typography):
  - Hero H1: `clamp(3rem, 12vw, 10rem)`
  - Section title: `clamp(2rem, 6vw, 5rem)`
  - Body: `clamp(1rem, 1.1vw, 1.125rem)`

### Brand lettering

«STИPAN studio» отрисовывается как один `<h1>` с отдельным `<span class="accent">И</span>` в середине — акцентная «И» подкрашена в `--accent`. Это работает и на логотипе в хедере, и на Hero-заголовке.

### Grid & spacing

- Контейнер: `max-width: 1440px`, `padding-inline: clamp(16px, 4vw, 48px)`.
- Вертикальный ритм секций: `padding-block: clamp(80px, 12vw, 160px)`.
- Сетка: 12 колонок на ≥1024px, 4 колонки на мобилке.

### Motion language

- **Reveal:** текст появляется строками через mask-reveal (clip-path по Y) при `whileInView`.
- **Magnetic buttons:** на `pointer: fine` кнопка/ссылка смещается к курсору на ±8px.
- **Custom cursor:** маленькая точка `8×8px`, растёт до `48×48` при hover интерактивных элементов. Только на desktop + `pointer: fine`.
- **Marquee:** бесконечная горизонтальная лента (CSS animation + удвоение контента для бесшовности).
- **Parallax:** изображения в Works получают `translateY` от scroll-прогресса (мягкий, ±40px).
- **Reduced motion:** если `prefers-reduced-motion: reduce` — все motion заменяются на простой fade 150ms, magnetic и cursor отключаются.

## Sections — detailed

### Hero (`#home`)

**Layout:**
- Full viewport height (мин. `100svh`, не `100vh` — из-за мобильных браузеров).
- Фоном — затемнённое фото `films/logo.jpg` (портрет у церкви) через CSS `background` + градиент `linear-gradient(180deg, rgba(14,14,14,0.7), rgba(14,14,14,0.95))`.
- В центре/слева — композиция:
  - Надзаголовок мелкий: «Digital studio • Saint Petersburg»
  - Большой заголовок в три строки: `STИPAN` / `studio` / `web + apps`
  - Subline (макс 2 строки): «Разрабатываю веб-сервисы, сайты-визитки, мобильные и клиент-серверные приложения. Для стартапов и крупного бизнеса.»
  - CTA `[ Обсудить проект ]` (magnetic button) → скролл на `#contact`.
- Внизу — анимированная стрелка «↓ scroll» с мягким bounce.

### Trusted clients (`#clients`)

**Layout:** одна строка, бесконечный автоскролл влево, высота ~120px, тонкие границы сверху/снизу.

**Содержимое (порядок):** VK · Siemens · EPAM · Johnson & Johnson · LabCorp · Arcadia · 01.tech · OnTarget labs · Уральские Авиалинии.

**Реализация лого:**
- Для брендов, присутствующих в `simple-icons` (VK, Siemens, EPAM, Johnson & Johnson), — импорт SVG-пути из пакета, рендер `<svg>` с `fill: var(--fg-dim)`.
- Для остальных (LabCorp, Arcadia, 01.tech, OnTarget labs, Уральские Авиалинии) — текстовый word-mark в Unbounded 700 с `text-transform: uppercase; letter-spacing: 0.02em`.
- Все элементы приводим к единой высоте (32px mobile / 48px desktop) через `height` + `width: auto`.
- На hover одного элемента — opacity 1 и scale 1.05, остальные — opacity 0.4 (через sibling-selector или class toggle).

**Легальная сноска:** в футере одной строкой — «Названия и знаки принадлежат их владельцам. Логотипы используются исключительно для обозначения опыта работы.»

### Services (`#services`)

**Layout:** сетка 2×2 на ≥768px, столбец на мобилке. 4 карточки.

**Карточки:**

| # | Заголовок | Одна строка описания | Технологии-пилюли |
|---|---|---|---|
| 01 | Веб-сервисы | SPA, дашборды, корпоративные порталы, редакторы, real-time-интерфейсы | React, Vue, TypeScript, NestJS, Node |
| 02 | Сайты-визитки | Лендинги, портфолио, корпоративные сайты с быстрой загрузкой и SEO-основой | React, Next.js, Framer Motion |
| 03 | Мобильные приложения | Кросс-платформенные приложения с нативным UX и PWA | React Native, PWA |
| 04 | Клиент-серверные решения | От API-бэкенда до фронта, включая интеграции и CV-модули | Node, NestJS, C#, computer vision |

Каждая карточка: большой номер `01` в акцентном цвете, заголовок, описание, ряд пилюль (`<span>` с тонким бордером). Hover — контент слегка сдвигается, бордер карточки становится акцентным.

### Selected works (`#works`)

**Layout:** вертикальный список (НЕ сетка). Каждый кейс — блок на всю ширину контейнера, отделён тонкой линией сверху.

**Структура одного блока:**
- Grid: 2 колонки (левая 5/12, правая 7/12) на десктопе, стек на мобилке.
- Левая: крупный номер `01–06`, название клиента + мини-лого (по тем же правилам, что в Trusted), год, роль, стек.
- Правая: одна «тизерная» картинка (из папки `films/`, выбранная декоративно — не как скриншот заказчика). На hover — scale 1.03 + `mix-blend-mode` акцентного оттенка.

**6 кейсов:**

1. **Dzen.ru — главная, видео, реклама** (VK, 2023–2025). Разработка нового функционала главной, страницы видео и рекламы. Работа над поисковой выдачей и SEO. Покрытие screenshot, integration и e2e-тестами. Code-review. Стек: React, TypeScript, Jest, WebdriverIO, Storybook.
2. **01.tech — SDUI Editor** (2025 — настоящее). Инфраструктурный проект — онлайн-редактор для конфигурирования Server-Driven UI приложений с git-подобными возможностями (ветки, мерджи, ревью). Стек: Vue, NestJS.
3. **Siemens — Industrial Controls** (2021–2022). R&D веб-интерфейсов для управления газовыми двигателями и промышленного контроля. Проекты с компьютерным зрением. Управление командой, code-review. Стек: React, TypeScript.
4. **Genomic Browser (NGB)** (EPAM, 2015–2016). Геномный броузер для навигации по специализированным биоинформатическим файлам (BAM, VCF, GFF, FASTA, WIG). Стек: AngularJS, D3.js, Java.
5. **Johnson & Johnson, Laboratory Corporation of America** (Arcadia, 2016–2020). Участие в продуктовых проектах Fortune 500 medical — фронтенд и бэкенд, выяснение требований напрямую у заказчиков, управление командой. Стек: Angular, Vue, TypeScript, Node, C#.
6. **Уральские Авиалинии** (Arcadia). Внутренние системы авиакомпании. Стек: Angular, TypeScript, Leaflet.js.

### About (`#about`)

**Layout:** кинематографичный блок. Большое портретное фото (`films/logo.jpg`) занимает левую половину (или top на мобилке), текст — правую.

**Содержимое:**
- Заголовок секции: «Обо мне».
- Intro (~3 строки): «Степан Сичкарь. 9+ лет фронтенд-разработки. От геномных браузеров в EPAM до главной Яндекс.Дзена в VK и промышленного управления в Siemens. Сейчас — собственная студия.»
- Три принципа (большие, с номерами):
  1. **Скорость без потери качества.** Mobile-first, автотесты, чистый код — потому что быстро и хорошо совместимы.
  2. **Полный стек.** От React/Vue/TS на фронте до Node/NestJS/C# на бэке. Один исполнитель — меньше передач, меньше ошибок.
  3. **Долгая поддержка.** Проект не заканчивается релизом. Поддерживаю и развиваю то, что делаю.
- Таймлайн: горизонтальный на десктопе, вертикальный на мобилке. 6 точек: `2015 EPAM → 2016 Arcadia → 2020 OnTarget → 2021 Siemens → 2023 VK / Dzen → 2025 01.tech → 2026 STИPAN studio`.
- Под заголовком «Вне работы» — три иконки/слова с фоновыми фото помельче из `films/`: **Бокс**, **Мотоциклы**, **Юго-восточная Азия**.

### Contact (`#contact`)

**Layout:** большая секция с воздухом.

**Содержимое:**
- Огромный заголовок: «Let's build something.» (английский как кинематографичный акцент — одно предложение, договорились про основной русский).
- Под ним — приглашение: «Напишите в удобный канал. Отвечаю в течение дня.»
- Три больших CTA (magnetic, стек по вертикали на мобилке, в ряд на десктопе):
  - `Telegram → @stepan_sichkar` (ссылка `https://t.me/stepan_sichkar`)
  - `Email → mkoty@yandex.ru` (ссылка `mailto:mkoty@yandex.ru`)
  - `Phone → +7 952 357 45 76` (ссылка `tel:+79523574576`)
- Футер (отдельный компонент, но визуально слит): `© 2026 STИPAN studio · Санкт-Петербург` + мелкая сноска про товарные знаки.

## Asset pipeline

### Фотографии из `films/`

Исходники лежат в `/src/assets/films/` (не в `/public` — чтобы попадали под оптимизацию bundler-а).

**Маппинг фото → секция:**

| Исходник | Использование |
|---|---|
| `logo.jpg` (портрет у церкви) | Hero (фон, затемнённо) + About (основное фото) |
| `000639730006.jpg`, `000639730023.jpg` | Teasers для Works (атмосферные) |
| `DSC08415 3.jpg`, `DSC08419 1.jpg`, `DSC08423.jpg`, `DSC08430 1.jpg`, `DSC08431.jpg`, `DSC08453 1.jpg`, `DSC08574 1.jpg`, `DSC08836 1.jpg` | Teasers для Works, фон About «Вне работы» |
| `1216x527x2.jpg`, `1216x600x2.jpg`, `1216x806x2.jpg`, `1216x812x2.jpg`, `1216x812x2 (1).jpg` | Резерв, Services cards |

**Пайплайн (`vite-imagetools`):**
- При импорте: `import hero from './films/logo.jpg?w=480;960;1920&format=webp;avif;jpg&as=picture'`
- Получаем готовый объект для `<picture>` с тремя `<source>` (avif → webp → jpg) и тремя размерами в `srcset`.
- LQIP: `?w=16&blur=10&as=metadata` для inline placeholder (base64 в data-URI).

**Целевой вес:**
- Hero background: ≤ 150 KB (webp, 1920px).
- Work teasers: ≤ 100 KB (webp, 960px).
- About portrait: ≤ 180 KB (webp, 1200px).

### Шрифты

- `@fontsource/unbounded` (800) + `@fontsource/inter` (400, 500, 700).
- `<link rel="preload" as="font" crossorigin>` в `index.html` для критических вариантов.
- `font-display: swap`.

### Иконки

- Социальные/утилитарные — `lucide-react` (маленький, tree-shakable).
- Бренд-иконки — `simple-icons` (импорт SVG-пути как строки, рендер своим компонентом `<BrandIcon name="vk" />`).

## Repository structure

```
/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── .gitignore
├── public/
│   └── favicon.svg
├── docs/
│   └── superpowers/specs/2026-04-18-stipan-studio-design.md  (этот файл)
├── films/                               # оригиналы, не трогаем
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── App.module.css
    ├── styles/
    │   ├── reset.css
    │   ├── tokens.css
    │   └── global.css
    ├── data/
    │   ├── services.ts
    │   ├── works.ts
    │   ├── clients.ts
    │   └── timeline.ts
    ├── hooks/
    │   ├── useLenis.ts
    │   ├── useMagnetic.ts
    │   ├── useInView.ts
    │   └── useReducedMotion.ts
    ├── components/
    │   ├── Header/
    │   ├── Footer/
    │   ├── Cursor/
    │   ├── Marquee/
    │   ├── MagneticButton/
    │   ├── RevealText/
    │   ├── BrandIcon/
    │   └── Picture/
    ├── sections/
    │   ├── Hero/
    │   ├── Clients/
    │   ├── Services/
    │   ├── Works/
    │   ├── About/
    │   └── Contact/
    └── assets/
        └── films/  →  (symlink или копия из /films)
```

Примечание: `/films/` в корне остаётся (исходники). В `src/assets/films` создаём симлинк на `../../films`, который `vite-imagetools` обрабатывает прозрачно. Git коммитит симлинк как файл-указатель, сами исходники остаются в `/films/`.

## Data models

### `Service`
```ts
type Service = {
  number: string;       // "01"
  title: string;
  description: string;
  technologies: string[];
};
```

### `WorkCase`
```ts
type WorkCase = {
  number: string;
  client: string;
  clientBrand?: BrandIconName;
  year: string;
  role: string;
  description: string;
  stack: string[];
  image: PictureAsset;
};
```

### `Client`
```ts
type Client = {
  name: string;
  brand?: BrandIconName;   // если есть в simple-icons
  fallback: 'wordmark';    // иначе — текстовый word-mark
};
```

### `TimelinePoint`
```ts
type TimelinePoint = {
  year: string;
  company: string;
};
```

## Accessibility & UX

- Все интерактивные элементы — нативные `<a>` / `<button>`.
- `:focus-visible` — акцентная обводка в `--accent`, не убираем outline.
- Контрастность текста на фоне — проверяем (WCAG AA ≥ 4.5:1 для body, ≥ 3:1 для крупного).
- `aria-label` на кнопках без текста (бургер, cursor).
- Lang-атрибут: `<html lang="ru">`.
- Semantic HTML: `<header> / <main> / <section> / <footer>`, заголовки по иерархии H1→H2→H3.
- Скроллинг через Lenis не ломает native focus и `scrollIntoView` для anchor-навигации (проверяем).

## Performance budget

| Метрика | Цель |
|---|---|
| JS bundle (initial) | ≤ 200 KB gzip |
| CSS | ≤ 30 KB gzip |
| Fonts (critical) | ≤ 60 KB (subset, woff2) |
| Hero image | ≤ 150 KB |
| LCP mobile | < 2.5s на 4G |
| CLS | < 0.1 |
| Lighthouse Perf mobile | ≥ 90 |

Стратегии:
- Код-сплит не нужен (SPA из одной страницы) — но `framer-motion` и `lenis` тянут ~80 KB; укладываемся.
- Картинки в `<picture>` с `fetchpriority="high"` только для hero, остальные — `loading="lazy"`.
- Префетч через `rel="preconnect"` не нужен (всё self-hosted).

## Dev & build

```
npm install
npm run dev       # vite dev server на http://localhost:5173
npm run build     # prod-билд в dist/
npm run preview   # локальный preview prod-билда
```

Деплой — не включен в scope этой спеки. Когда захочется — вероятно Vercel / GitHub Pages / Netlify, без серверной части.

## Open questions for user

Отсутствуют — все решения приняты в брейншторме.

## Out of scope (explicit)

- CMS, блог, динамический контент.
- Формы с бэкендом, captcha, email-отправка.
- Аналитика (можно добавить Plausible/Umami позже — не сейчас).
- Тёмная/светлая тема — только тёмная.
- i18n.
- SSR / SSG.
- Progressive Web App, service workers.
- Интеграции с социальными сетями (OG-теги — добавим минимальные для шаринга).
- Тесты (unit/e2e) — это сайт-визитка, не библиотека.