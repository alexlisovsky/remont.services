// Теми сайту: сервіс (є майстер) або лише поради.
export const categories = {
  vzuttia: {
    label: 'Взуття',
    long: 'Догляд за взуттям',
    icon: 'shoe',
    tint: 'yellow',
    blurb: 'Набійки, підошви, замки, реставрація шкіри',
    service: { href: '/remont-vzuttia-ta-remeniv/', name: 'Майстерня Лісовського' },
  },
  remintsi: {
    label: 'Ремінці',
    long: 'Ремінці для годинників',
    icon: 'watch',
    tint: 'white',
    blurb: 'Крокодил, пітон, під вашу застібку',
    service: { href: '/remont-vzuttia-ta-remeniv/', name: 'Майстерня Лісовського' },
  },
  smartfony: {
    label: 'Смартфони',
    long: 'Смартфони',
    icon: 'phone',
    tint: 'white',
    blurb: 'Складна пайка, після води, відновлення даних',
    service: { href: '/remont-smartfoniv/', name: 'Майстер Едуард' },
  },
  planshety: {
    label: 'Планшети',
    long: 'Планшети',
    icon: 'tablet',
    tint: 'white',
    blurb: 'Екран, батарея, роз\'єм',
    service: null,
  },
  pk: {
    label: 'ПК і ноутбуки',
    long: 'Комп\'ютери і ноутбуки',
    icon: 'monitor',
    tint: 'white',
    blurb: 'Пил, перегрів, шум',
    service: null,
  },
  heneratory: {
    label: 'Генератори',
    long: 'Генератори',
    icon: 'fuel',
    tint: 'pink',
    blurb: 'Безпека, масло, зберігання',
    service: null,
  },
  'soniachni-paneli': {
    label: 'Сонячні панелі',
    long: 'Сонячні панелі',
    icon: 'sun',
    tint: 'white',
    blurb: 'Чистка без втрати гарантії',
    service: null,
  },
  invertory: {
    label: 'Інвертори',
    long: 'Інвертори',
    icon: 'zap',
    tint: 'white',
    blurb: 'Догляд, помилки, що обрати',
    service: null,
  },
  batarei: {
    label: 'Батареї живлення',
    long: 'Зарядні станції і батареї',
    icon: 'battery',
    tint: 'white',
    blurb: 'Зберігання, заряд, пожежна безпека',
    service: null,
  },
} as const;

export type CategoryKey = keyof typeof categories;
export const categoryKeys = Object.keys(categories) as CategoryKey[];
