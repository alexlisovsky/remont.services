// Друковані матеріали. Зміст — tools/materialy.py → src/data/materialy.json; PDF і прев'ю — tools/build_materialy.py.
import data from '../data/materialy.json';
import meta from '../data/materialy-meta.json';
import type { CategoryKey } from './categories';

export type Block =
  | { t: 'fields'; items: string[] }
  | { t: 'check' | 'steps'; title?: string | null; items: string[] }
  | { t: 'table'; title?: string | null; cols: string[]; rows: string[][]; blank: number }
  | { t: 'cards'; title?: string | null; items: { h: string; li: string[] }[] }
  | { t: 'note'; text: string; kind: 'warn' | 'info' }
  | { t: 'lines'; title?: string | null; n: number }
  | { t: 'page' };

export type Material = {
  slug: string; section: string; cat: CategoryKey; kind: string; title: string; desc: string; lead: string;
  related: string[]; blocks: Block[]; pages: number; kb: number; pdf: string; img: string;
};

const m = meta as Record<string, { pages: number; kb: number }>;
export const materials: Material[] = (data as any[]).map((x) => ({
  ...x, pages: m[x.slug]?.pages ?? 1, kb: m[x.slug]?.kb ?? 0,
  pdf: `/materialy/${x.slug}.pdf`, img: `/materialy/${x.slug}.jpg`,
}));
export const materialsIn = (section: string) => materials.filter((x) => x.section === section);
export const materialsFor = (articleId: string) => materials.filter((x) => x.related.includes(articleId));
export const pagesLabel = (n: number) => `${n} ${n === 1 ? 'сторінка' : n < 5 ? 'сторінки' : 'сторінок'}`;
