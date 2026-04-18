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
