// Реєстр послуг: майстер × категорія. Фото — локальне (роботи майстра) або Unsplash (ключ у src/data/unsplash.json).
import type { ImageMetadata } from 'astro';
import type { CategoryKey } from './categories';
import brogues from '../assets/remont-vzuttia/brogues-restavratsiia.jpg';
import oxfords from '../assets/remont-vzuttia/oxfords-patyna-syni.jpg';
import strapBrown from '../assets/remont-vzuttia/remeshok-krokodyl-korychnevyi.jpg';
import strapRed from '../assets/remont-vzuttia/remeshok-krokodyl-chervonyi.jpg';
import atriumVitryna from '../assets/maistry/atrium-pro-vitryna.jpg';
import atriumOfis from '../assets/maistry/atrium-pro-ofis.jpg';

export type Service = {
  id: string; master: string; category: CategoryKey; title: string; text: string;
  article?: string; // id статті-поради
  price?: string; // підпис замість «ціна після діагностики»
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

  { id: 'heneratory', master: 'dmytro', category: 'heneratory', title: 'Ремонт генераторів', text: 'Бензинові та інверторні генератори: не запускається, глохне під навантаженням, не видає напругу. Обслуговування, чистка карбюратора.', article: 'henerator-hlokhne-abo-ne-daie-strumu', image: { unsplash: 'bezpeka-heneratora-chadnyi-haz' } },
  { id: 'benzokosy', master: 'dmytro', category: 'benzotekhnika', title: 'Ремонт бензокос (тримерів)', text: 'Запуск, карбюратор, редуктор, котушка — ремонт і підготовка до сезону.', article: 'yak-zapravyty-volosin-u-trymer', image: { unsplash: 'svc-trymery' } },
  { id: 'hazonokosarky', master: 'dmytro', category: 'benzotekhnika', title: 'Ремонт газонокосарок', text: 'Бензинові газонокосарки: двигун, привід, ніж.', article: 'zamina-masla-v-hazonokosartsi', image: { unsplash: 'svc-hazonokosarky' } },
  { id: 'motobury', master: 'dmytro', category: 'benzotekhnika', title: 'Ремонт мотобурів', text: 'Двигун, запуск, редуктор — діагностика і ремонт бензинових мотобурів.', article: 'motobur-bezpeka-i-dohliad', image: { unsplash: 'svc-motobury' } },
  { id: 'benzopyly', master: 'dmytro', category: 'benzotekhnika', title: 'Ремонт бензопил', text: 'Не заводиться, втрачає потужність, проблеми з подачею мастила на ланцюг.', article: 'benzopyla-ne-zavodytsia', image: { unsplash: 'svc-benzopyly' } },
  { id: 'prodazh', master: 'dmytro', category: 'benzotekhnika', title: 'Продаж б/в техніки з Європи', text: 'Якісна вживана бензотехніка з Європи, перевірена майстром.', price: 'наявність і ціни — телефоном', image: { unsplash: 'svc-prodazh' } },

  { id: 'zapravka', master: 'atrium', category: 'pryntery', title: 'Заправка лазерних картриджів', text: 'Чорно-білі картриджі HP, Canon, Samsung, Xerox, Brother, Kyocera та інших: розбирання, чистка від відпрацьованого тонера, тонер під модель, тестовий друк. Зазвичай до 2 днів.', article: 'zapravka-chy-vidnovlennia-kartrydzha', price: 'ціна — за моделлю картриджа', image: { local: atriumVitryna, alt: 'Вітрина з тонерами і картриджами в офісі Атріум-ПРО' } },
  { id: 'zapravka-kolorova', master: 'atrium', category: 'pryntery', title: 'Заправка кольорових картриджів', text: 'Кольорові лазерні картриджі CMYK — усі чотири разом або окремо, лише ті, що закінчились.', article: 'resurs-kartrydzha-skilky-storinok', price: 'ціна — за моделлю картриджа', image: { unsplash: 'svc-zapravka-kolorova' } },
  { id: 'vidnovlennia', master: 'atrium', category: 'pryntery', title: 'Відновлення картриджів', text: 'Заміна зношених деталей: фотобарабан, ракель, дозуючий ракель, магнітний вал, вал заряду, чип. Міняють лише те, що зносилось. Гарантія на відновлений картридж — 4 заправки.', article: 'zapravka-chy-vidnovlennia-kartrydzha', price: 'ціна — за моделлю картриджа', image: { unsplash: 'svc-vidnovlennia' } },
  { id: 'remont-prynteriv', master: 'atrium', category: 'pryntery', title: 'Ремонт лазерних і LED-принтерів', text: 'Смуги, блідий друк, не бере або жує папір, хибне застрягання, помилки, після розлитого чаю чи кави. Діагностика, ремонт якісними запчастинами, тестовий друк. Гарантія на роботи — 1 місяць.', article: 'smuhy-i-blidyi-druk-lazernoho-pryntera', image: { unsplash: 'svc-remont-prynteriv' } },
  { id: 'remont-mfu', master: 'atrium', category: 'pryntery', title: 'Ремонт МФУ (БФП) і копірів', text: 'Настільні МФУ A4, кольорові МФУ A3, копіювальні системи і підлогові апарати: подача паперу, фінішер, вузли друку. Підлогову техніку перевозить власний транспорт.', article: 'prynter-zhuie-papir-abo-ne-bere', image: { unsplash: 'svc-remont-mfu' } },
  { id: 'proshyvka', master: 'atrium', category: 'pryntery', title: 'Прошивка принтерів і МФУ', text: 'Окремі серії Samsung, Xerox, HP і Dell. Модель, якої немає у списку, можна передати на перевірку.', article: 'chyp-kartrydzha-i-proshyvka-pryntera', image: { unsplash: 'svc-proshyvka' } },
  { id: 'obsluhovuvannia', master: 'atrium', category: 'pryntery', title: 'Обслуговування техніки для офісів і мереж', text: 'ТО за графіком, облік кожного картриджа й апарата в електронній системі (заправки, замінені деталі, витрати), рахунки і закривальні документи для бухгалтерії.', article: 'obsluhovuvannia-ofisnykh-prynteriv', price: 'умови — за запитом', image: { local: atriumOfis, alt: 'Приймальня сервісного центру Атріум-ПРО в Києві' } },
  { id: 'kurier', master: 'atrium', category: 'pryntery', title: 'Кур\'єр по Києву', text: 'Забирає порожні картриджі чи техніку з офісу або дому і привозить готові. Можна обміном: віддаєте порожні — отримуєте заправлені.', article: 'yak-peredaty-kartrydzh-na-zapravku', price: 'умови — телефоном', image: { unsplash: 'svc-kurier-kartrydzhi' } },
  { id: 'pidbir', master: 'atrium', category: 'pryntery', title: 'Підбір і продаж техніки', text: 'Допоможуть обрати принтер чи МФУ під ваш обсяг друку і вартість сторінки.', article: 'lazernyi-chy-strumenevyi-prynter', price: 'ціни — за запитом', image: { unsplash: 'svc-pidbir-prynteriv' } },
];

export const servicesOf = (master: string) => services.filter((s) => s.master === master);
export const servicesIn = (c: CategoryKey) => services.filter((s) => s.category === c);
