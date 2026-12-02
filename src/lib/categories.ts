export const categories = {
  vzuttia: {
    label: 'Догляд за взуттям',
    service: { href: '/remont-vzuttia-ta-remeniv/', name: 'Ремонт взуття та шкіряних ремінців' },
  },
  remintsi: {
    label: 'Ремінці для годинників',
    service: { href: '/remont-vzuttia-ta-remeniv/', name: 'Ремонт взуття та шкіряних ремінців' },
  },
  smartfony: {
    label: 'Смартфони',
    service: { href: '/remont-smartfoniv/', name: 'Ремонт смартфонів' },
  },
} as const;

export type CategoryKey = keyof typeof categories;
