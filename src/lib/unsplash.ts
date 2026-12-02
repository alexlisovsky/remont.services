import data from '../data/unsplash.json';

export type Photo = {
  src: string; srcset: string; alt: string; user: string;
  credit: string; profile: string; page: string; og: string;
};
const UTM = 'utm_source=remont_services&utm_medium=referral';
const url = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;

/** Фото з Unsplash (хотлінк, як вимагають правила Unsplash) з атрибуцією автора. */
export function photoFor(slug: string, w = 800, ratio = 0.625): Photo | null {
  const p = (data as Record<string, { id: string; user: string; alt: string }>)[slug];
  if (!p) return null;
  const h = (x: number) => Math.round(x * ratio);
  return {
    src: url(p.id, w, h(w)),
    srcset: [400, 800, 1200].map((x) => `${url(p.id, x, h(x))} ${x}w`).join(', '),
    alt: p.alt,
    user: p.user,
    credit: `@${p.user}`,
    profile: `https://unsplash.com/@${p.user}?${UTM}`,
    page: `https://unsplash.com/?${UTM}`,
    og: url(p.id, 1200, 630),
  };
}
