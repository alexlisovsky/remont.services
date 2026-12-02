import { getCollection, type CollectionEntry } from 'astro:content';
import { paths } from './paths';
import { categories, categoryKeys, type CategoryKey } from './categories';

export type Article = CollectionEntry<'porady'>;
let cache: Article[] | null = null;
export async function getArticles(): Promise<Article[]> {
  if (!cache) cache = (await getCollection('porady')).sort((a, b) => a.data.order - b.data.order);
  return cache;
}
export const articleHref = (a: Article) => paths.article(a.data.category as CategoryKey, a.id);
export async function hrefById(id: string) {
  const a = (await getArticles()).find((x) => x.id === id);
  return a ? articleHref(a) : undefined;
}
export async function inCategory(k: CategoryKey) {
  return (await getArticles()).filter((a) => a.data.category === k);
}
/** Новіші — першими (за датою оновлення/публікації, потім за order у зворотному порядку). */
export async function latest(n: number) {
  const all = [...(await getArticles())];
  const t = (a: Article) => (a.data.updated ?? a.data.published).getTime();
  return all.sort((a, b) => t(b) - t(a) || b.data.order - a.data.order).slice(0, n);
}
/** Пов'язані: спершу та сама категорія, потім той самий розділ, з ротацією — щоб вхідні посилання розподілялись рівно. */
export async function related(entry: Article, n = 4) {
  const all = await getArticles();
  const k = entry.data.category as CategoryKey;
  const sec = categories[k].section;
  const same = all.filter((a) => a.id !== entry.id && a.data.category === k);
  const sib = all.filter((a) => a.id !== entry.id && a.data.category !== k && categories[a.data.category as CategoryKey].section === sec);
  const idx = all.findIndex((a) => a.id === entry.id);
  const rot = <T,>(arr: T[]) => (arr.length ? arr.map((_, i) => arr[(i + idx) % arr.length]) : arr);
  return [...rot(same), ...rot(sib)].slice(0, n);
}
export { categoryKeys };
