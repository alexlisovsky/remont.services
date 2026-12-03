// Реєстр майстрів. Сторінка профілю: src/pages/maistry/<slug>.astro
import type { ImageMetadata } from 'astro';
import type { CategoryKey } from './categories';
import { lisovskyi, eduard } from './site';
import avatarOleg from '../assets/remont-vzuttia/maister-oleh-lisovskyi-face.jpg';
import g from '../data/lisovskyi-google.json';
import gd from '../data/dmytro-google.json';
import ga from '../data/atrium-google.json';

export type Master = {
  key: string; slug: string; name: string; person: string; role: string;
  categories: CategoryKey[]; phone: string; phoneDisplay: string;
  area: string; where: string; summary: string; avatar?: ImageMetadata; icon: string;
  rating?: { value: number; count: number; url: string };
};

export const masters: Master[] = [
  {
    key: 'lisovskyi', slug: 'maisternia-lisovskoho', name: lisovskyi.name, person: lisovskyi.master,
    role: 'Майстер-шевець, майстер шкіряних виробів', categories: ['vzuttia', 'remintsi'],
    phone: lisovskyi.phone, phoneDisplay: lisovskyi.phoneDisplay,
    area: 'Київ, вул. Петра Нестерова, 3', where: 'у Києві', icon: 'shoe', avatar: avatarOleg,
    summary: 'Ремонт взуття будь-якої складності, ремінці для годинників з крокодила і пітона.',
    rating: { value: g.rating, count: g.reviewCount, url: g.mapsUrl },
  },
  {
    key: 'eduard', slug: 'eduard', name: 'Майстер Едуард', person: eduard.name,
    role: eduard.title, categories: ['smartfony'],
    phone: eduard.phone, phoneDisplay: eduard.phoneDisplay,
    area: 'Вся Україна · Нова Пошта', where: 'з доставкою Новою Поштою', icon: 'phone',
    summary: 'Складна пайка плат, ремонт після води, відновлення даних.',
  },
  {
    key: 'dmytro', slug: 'dmytro', name: 'Майстер Дмитро', person: 'Дмитро',
    role: 'Ремонт генераторів і бензотехніки', categories: ['heneratory', 'benzotekhnika'],
    phone: '+380636433383', phoneDisplay: '+38 063 643 33 83',
    area: 'Ірпінь, вул. Миколи Руденка, 3', where: 'в Ірпені', icon: 'wrenches',
    summary: 'Ремонт генераторів, бензокос, газонокосарок, мотобурів і бензопил. Продаж якісної б/в техніки з Європи.',
    rating: { value: gd.rating, count: gd.reviewCount, url: gd.mapsUrl },
  },
  {
    key: 'atrium', slug: 'atrium-pro', name: 'Атріум-ПРО', person: 'Атріум-ПРО',
    role: 'Сервісний центр оргтехніки з 2005 року', categories: ['pryntery'],
    phone: '+380982053660', phoneDisplay: '+38 098 205 36 60',
    area: 'Київ, Берестейський просп., 67', where: 'у Києві', icon: 'printer',
    summary: 'Заправка і відновлення лазерних картриджів, ремонт принтерів і МФУ, прошивка, обслуговування офісної техніки. Кур\'єр по Києву.',
    rating: { value: ga.rating, count: ga.reviewCount, url: ga.mapsUrl },
  },
];

export const masterByKey = (k: string) => masters.find((m) => m.key === k)!;
export const mastersFor = (c: CategoryKey) => masters.filter((m) => m.categories.includes(c));
export const hasMaster = (c: CategoryKey) => mastersFor(c).length > 0;
