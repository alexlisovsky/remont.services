export const site = {
  name: 'remont.services',
  title: 'remont.services — перевірені майстри з ремонту у Києві',
  url: 'https://remont.services',
  locale: 'uk_UA',
};

export const lisovskyi = {
  name: 'Творча майстерня Лісовського',
  master: 'Олег Лісовський',
  legal: 'ФОП Лісовський Олег Михайлович',
  city: 'Київ',
  phone: '+380967560217',
  phoneDisplay: '+38 096 756 0217',
  email: 'oleg.lisovsky@gmail.com',
  facebook: 'https://www.facebook.com/MasterLisovskiy/',
  youcontrol: 'https://youcontrol.com.ua/catalog/fop_details/8415743/',
  path: '/remont-vzuttia-ta-remeniv/',
  kved: [
    { code: '15.20', label: 'виробництво взуття' },
    { code: '95.23', label: 'ремонт взуття та шкіряних виробів' },
  ],
};

export const eduard = {
  name: 'Едуард',
  title: 'Майстер з ремонту смартфонів',
  phone: '+380933309944',
  phoneDisplay: '+38 093 330 99 44',
  path: '/remont-smartfoniv/',
  address: {
    street: 'Чоколівський бульвар, 29',
    note: 'вхід з торця будинку, підвальне приміщення',
    city: 'Київ',
    country: 'UA',
  },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Чоколівський бульвар 29, Київ'),
  mapEmbed: 'https://www.google.com/maps?q=' + encodeURIComponent('Чоколівський бульвар 29, Київ') + '&z=16&output=embed&hl=uk',
};
