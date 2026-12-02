// Реєстр майстрів. Сторінка профілю: src/pages/maistry/<slug>.astro
import type { ImageMetadata } from 'astro';
import type { CategoryKey } from './categories';
import { lisovskyi, eduard } from './site';
import avatarOleg from '../assets/remont-vzuttia/maister-oleh-lisovskyi.jpg';
import g from '../data/lisovskyi-google.json';

export type Master = {
  key: string; slug: string; name: string; person: string; role: string;
  categories: CategoryKey[]; phone: string; phoneDisplay: string;
  area: string; summary: string; avatar?: ImageMetadata; icon: string;
  rating?: { value: number; count: number; url: string };
};

export const masters: Master[] = [
  {
    key: 'lisovskyi', slug: 'maisternia-lisovskoho', name: lisovskyi.name, person: lisovskyi.master,
    role: 'Майстер-шевець, майстер шкіряних виробів', categories: ['vzuttia', 'remintsi'],
    phone: lisovskyi.phone, phoneDisplay: lisovskyi.phoneDisplay,
    area: 'Київ, вул. Петра Нестерова, 3', icon: 'shoe', avatar: avatarOleg,
    summary: 'Ремонт взуття будь-якої складності, ремінці для годинників з крокодила і пітона.',
    rating: { value: g.rating, count: g.reviewCount, url: g.mapsUrl },
  },
  {
    key: 'eduard', slug: 'eduard', name: 'Майстер Едуард', person: eduard.name,
    role: eduard.title, categories: ['smartfony'],
    phone: eduard.phone, phoneDisplay: eduard.phoneDisplay,
    area: 'Вся Україна · Нова Пошта', icon: 'phone',
    summary: 'Складна пайка плат, ремонт після води, відновлення даних.',
  },
];

export const masterByKey = (k: string) => masters.find((m) => m.key === k)!;
export const mastersFor = (c: CategoryKey) => masters.filter((m) => m.categories.includes(c));
export const hasMaster = (c: CategoryKey) => mastersFor(c).length > 0;
