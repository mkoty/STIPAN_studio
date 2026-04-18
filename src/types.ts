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
