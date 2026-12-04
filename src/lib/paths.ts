// Єдине джерело URL. Ніде в шаблонах не збирайте шляхи вручну.
import { categories, type CategoryKey } from './categories';
import { site } from './site';

export const paths = {
  home: '/',
  remont: '/remont/',
  remontCat: (k: CategoryKey) => `/remont/${categories[k].slug}/`,
  maistry: '/maistry/',
  master: (slug: string) => `/maistry/${slug}/`,
  posluha: (master: string, slug: string) => `/maistry/${master}/${slug}/`,
  porady: '/porady/',
  poradyCat: (k: CategoryKey) => `/porady/${categories[k].slug}/`,
  article: (k: CategoryKey, id: string) => `/porady/${categories[k].slug}/${id}/`,
  materialy: '/materialy/',
  material: (slug: string) => `/materialy/${slug}/`,
};

export const abs = (p: string) => new URL(p, site.url).href;

export type Crumb = { name: string; href: string };
export const breadcrumbLd = (items: Crumb[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.href) })),
});
