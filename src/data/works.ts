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
