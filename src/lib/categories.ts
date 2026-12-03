// Таксономія: Розділ → Категорія → (Майстри, Послуги, Статті).
// Ключ категорії (vzuttia, pk…) — внутрішній і використовується у frontmatter статей;
// slug — частина URL. Змінювати slug можна, лише додавши редирект.
import tax from '../data/taxonomy.json';

export type CategoryKey = 'vzuttia' | 'remintsi' | 'smartfony' | 'planshety' | 'pk' | 'pryntery' | 'heneratory' | 'soniachni-paneli' | 'invertory' | 'batarei' | 'benzotekhnika';
export type Category = {
  slug: string; section: string; label: string; long: string; repair: string;
  icon: string; tint: 'yellow' | 'pink' | 'white'; blurb: string;
};
export type Section = { key: string; label: string; lead: string };

export const categories = tax.categories as Record<CategoryKey, Category>;
export const categoryKeys = Object.keys(categories) as CategoryKey[];
export const sections = tax.sections as Section[];
export const sectionOf = (k: CategoryKey) => sections.find((s) => s.key === categories[k].section)!;
export const categoriesIn = (section: string) => categoryKeys.filter((k) => categories[k].section === section);
export const categoryBySlug = (slug: string) => categoryKeys.find((k) => categories[k].slug === slug);
