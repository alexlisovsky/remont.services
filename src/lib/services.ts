// Реєстр послуг: майстер × категорія. Фото — локальне (роботи майстра) або Unsplash (ключ у src/data/unsplash.json).
import type { ImageMetadata } from 'astro';
import type { CategoryKey } from './categories';
import brogues from '../assets/remont-vzuttia/brogues-restavratsiia.jpg';
import oxfords from '../assets/remont-vzuttia/oxfords-patyna-syni.jpg';
import strapBrown from '../assets/remont-vzuttia/remeshok-krokodyl-korychnevyi.jpg';
import strapRed from '../assets/remont-vzuttia/remeshok-krokodyl-chervonyi.jpg';

export type Service = {
  id: string; master: string; category: CategoryKey; title: string; text: string;
  article?: string; // id статті-поради
  image: { local: ImageMetadata; alt: string } | { unsplash: string };
};

export const services: Service[] = [
  { id: 'profilaktyka', master: 'lisovskyi', category: 'vzuttia', title: 'Профілактика підошви', text: 'Тонка гумова накладка на нову чи відремонтовану шкіряну підошву: менше ковзає і довше служить.', article: 'remont-chy-nove-vzuttia', image: { unsplash: 'svc-profilaktyka' } },
  { id: 'nabiiky', master: 'lisovskyi', category: 'vzuttia', title: 'Заміна набійок', text: 'Чоловічі й жіночі набійки, зокрема на шпильках. Вчасна заміна береже сам каблук.', article: 'koly-minyaty-nabiiky', image: { unsplash: 'svc-nabiiky' } },
  { id: 'pidoshva', master: 'lisovskyi', category: 'vzuttia', title: 'Ремонт і заміна підошви', text: 'Підклейка, прошивка, повна заміна підошви на класичному і повсякденному взутті.', article: 'remont-chy-nove-vzuttia', image: { local: brogues, alt: 'Броги на робочому столі шевця під час ремонту' } },
  { id: 'zamky', master: 'lisovskyi', category: 'vzuttia', title: 'Заміна замків (блискавок)', text: 'На чоботях, черевиках, кросівках і шкіряних виробах.', article: 'yak-polahodyty-blyskavku-na-vzutti', image: { unsplash: 'svc-zamky' } },
  { id: 'krosivky', master: 'lisovskyi', category: 'vzuttia', title: 'Ремонт кросівок', text: 'Підклейка, прошивка, відновлення задників і підошви.', article: 'yak-chystyty-krosivky', image: { unsplash: 'svc-krosivky' } },
  { id: 'restavratsiia', master: 'lisovskyi', category: 'vzuttia', title: 'Реставрація і фарбування шкіри', text: 'Подряпини, потертості, вигорання кольору, патина.', article: 'yak-dohliadaty-za-shkirianym-vzuttiam', image: { local: oxfords, alt: 'Сині оксфорди з патиною після реставрації' } },
  { id: 'remintsi', master: 'lisovskyi', category: 'remintsi', title: 'Ремінці для годинників', text: 'Виготовлення під ваш годинник і рідну застібку, реставрація старих ремінців.', article: 'dohliad-za-shkirianym-remintsem-hodynnyka', image: { local: strapBrown, alt: 'Коричневий ремінець зі шкіри крокодила на годиннику' } },
  { id: 'ekzotyka', master: 'lisovskyi', category: 'remintsi', title: 'Крокодил і пітон', text: 'Ремінці та дрібні вироби з екзотичної шкіри: класичні й яскраві кольори.', article: 'remintsi-z-krokodyla-i-pitona', image: { local: strapRed, alt: 'Червоний ремінець зі шкіри крокодила' } },

  { id: 'paika', master: 'eduard', category: 'smartfony', title: 'Складна пайка плат', text: 'Мікропайка під мікроскопом: заміна мікросхем живлення, зарядки, аудіо, підсвітки, відновлення доріжок, перекатка BGA.', article: 'vidnovlennia-danykh-z-telefona', image: { unsplash: 'svc-paika' } },
  { id: 'ne-vmykaietsia', master: 'eduard', category: 'smartfony', title: 'Телефон не вмикається', text: 'Діагностика ланцюгів живлення, пошук короткого замикання, ремонт плати замість її заміни.', image: { unsplash: 'svc-ne-vmykaietsia' } },
  { id: 'pislia-vody', master: 'eduard', category: 'smartfony', title: 'Після води', text: 'Розбирання, чистка плати від окислів і солей, заміна пошкоджених компонентів.', article: 'telefon-vpav-u-vodu', image: { unsplash: 'svc-pislia-vody' } },
  { id: 'dani', master: 'eduard', category: 'smartfony', title: 'Відновлення даних', text: 'Відновлення плати до завантаження, щоб скопіювати фото, контакти й переписки. Потрібен ваш код-пароль.', article: 'vidnovlennia-danykh-z-telefona', image: { unsplash: 'svc-dani' } },
  { id: 'zariadka', master: 'eduard', category: 'smartfony', title: 'Не заряджається', text: 'Роз\'єм, контролер зарядки, ланцюг живлення — від чистки до заміни мікросхеми.', image: { unsplash: 'svc-zariadka' } },
  { id: 'batareia', master: 'eduard', category: 'smartfony', title: 'Батарея', text: 'Заміна зношеної або здутої батареї з перевіркою зарядки після складання.', article: 'zdutyi-akumuliator-telefona', image: { unsplash: 'svc-batareia' } },

  { id: 'gen-remont', master: 'dmytro', category: 'heneratory', title: 'Ремонт бензинових генераторів', text: 'Не запускається, глохне під навантаженням, не видає напругу або «плаває» напруга — діагностика і ремонт.', article: 'obsluhovuvannia-heneratora', image: { unsplash: 'svc-gen-remont' } },
  { id: 'gen-invertor', master: 'dmytro', category: 'heneratory', title: 'Інверторні генератори', text: 'Діагностика і ремонт компактних інверторних генераторів для дому й квартири.', article: 'henerator-invertor-chy-zariadna-stantsiia', image: { unsplash: 'bezpeka-heneratora-chadnyi-haz' } },
  { id: 'gen-to', master: 'dmytro', category: 'heneratory', title: 'Обслуговування генератора', text: 'Заміна масла, свічки й фільтрів, перевірка перед сезоном відключень — щоб генератор завівся, коли треба.', article: 'obsluhovuvannia-heneratora', image: { unsplash: 'svc-gen-to' } },
  { id: 'karbiurator', master: 'dmytro', category: 'heneratory', title: 'Чистка і налаштування карбюратора', text: 'Найчастіша причина, чому техніка не заводиться після простою зі старим пальним.', article: 'yak-zberihaty-benzotekhniku-mizh-sezonamy', image: { unsplash: 'svc-karbiurator' } },
  { id: 'benzopyly', master: 'dmytro', category: 'benzotekhnika', title: 'Бензопили', text: 'Не заводиться, втрачає потужність, проблеми з подачею мастила на ланцюг.', article: 'yak-zberihaty-benzotekhniku-mizh-sezonamy', image: { unsplash: 'svc-benzopyly' } },
  { id: 'trymery', master: 'dmytro', category: 'benzotekhnika', title: 'Тримери і мотокоси', text: 'Запуск, карбюратор, редуктор, котушка — ремонт і підготовка до сезону.', article: 'yak-zberihaty-benzotekhniku-mizh-sezonamy', image: { unsplash: 'svc-trymery' } },
  { id: 'hazonokosarky', master: 'dmytro', category: 'benzotekhnika', title: 'Бензинові газонокосарки', text: 'Двигун, привід, ніж — діагностика і ремонт.', image: { unsplash: 'svc-hazonokosarky' } },
  { id: 'insha', master: 'dmytro', category: 'benzotekhnika', title: 'Інша бензотехніка', text: 'Мотоблоки, культиватори, мотопомпи — уточнюйте телефоном, чи візьме майстер вашу модель.', image: { unsplash: 'svc-motobloky' } },
];

export const servicesOf = (master: string) => services.filter((s) => s.master === master);
export const servicesIn = (c: CategoryKey) => services.filter((s) => s.category === c);
