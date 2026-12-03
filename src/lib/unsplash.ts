import data from '../data/unsplash.json';

// Фото для статей і послуг. Два джерела:
// • Unsplash — хотлінк (як вимагають правила Unsplash), атрибуція автора;
// • Wikimedia Commons — локальні копії в public/img/foto/{ключ}-{ширина}.jpg, атрибуція + ліцензія (CC BY / BY-SA).
export type Photo = {
  src: string; srcset: string; alt: string; user: string;
  credit: string; profile: string; page: string; og: string;
  site: string; siteHref: string; license?: string; licenseUrl?: string;
};
type Unsplash = { id: string; user: string; alt: string };
type Commons = { src: 'commons'; file?: string; w: number[]; ratio: number; author: string; license: string; licenseUrl: string; page: string; title: string; alt: string };

const UTM = 'utm_source=remont_services&utm_medium=referral';
const url = (id: string, w: number, h: number) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&h=${h}&q=75`;
const local = (key: string, w: number | 'og') => `/img/foto/${key}-${w}.jpg`;

const all = data as Record<string, Unsplash | Commons>;

/** Фото за ключем; w/ratio — бажаний розмір (Commons-кадр обрізає CSS через object-fit). */
export function photoFor(slug: string, w = 800, ratio = 0.625): Photo | null {
  const p = all[slug];
  if (!p) return null;
  if ('src' in p && p.src === 'commons') {
    const f = p.file ?? slug;
    const best = p.w.find((x) => x >= w) ?? p.w[p.w.length - 1];
    return {
      src: local(f, best),
      srcset: p.w.map((x) => `${local(f, x)} ${x}w`).join(', '),
      alt: p.alt,
      user: p.author,
      credit: p.author,
      profile: p.page,
      page: p.licenseUrl,
      og: local(f, 'og'),
      site: 'Wikimedia Commons',
      siteHref: p.page,
      license: p.license,
      licenseUrl: p.licenseUrl,
    };
  }
  const u = p as Unsplash;
  const h = (x: number) => Math.round(x * ratio);
  return {
    src: url(u.id, w, h(w)),
    srcset: [400, 800, 1200].map((x) => `${url(u.id, x, h(x))} ${x}w`).join(', '),
    alt: u.alt,
    user: u.user,
    credit: `@${u.user}`,
    profile: `https://unsplash.com/@${u.user}?${UTM}`,
    page: `https://unsplash.com/?${UTM}`,
    og: url(u.id, 1200, 630),
    site: 'Unsplash',
    siteHref: `https://unsplash.com/?${UTM}`,
  };
}

/** Усі фото з Wikimedia Commons (без дублів) — для сторінки «Джерела фото». */
export const commonsPhotos = () => {
  const seen = new Set<string>();
  return Object.entries(all)
    .filter(([, p]) => 'src' in p && p.src === 'commons')
    .map(([key, p]) => ({ key, img: (p as Commons).file ?? key, ...(p as Commons) }))
    .filter((p) => (seen.has(p.page) ? false : (seen.add(p.page), true)));
};
