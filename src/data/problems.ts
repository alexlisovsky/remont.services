// «Що сталося?» — техніка → несправність → типова причина.
// Один запис = пристрій одного майстра. Текст причини — коротка пряма відповідь (AEO), без обіцянок ціни.
import type { CategoryKey } from '../lib/categories';

export type Problem = { id: string; label: string; cause: string; article?: string };
export type Device = { id: string; label: string; master: string; category: CategoryKey; problems: Problem[] };

const other = (what: string): Problem => ({
  id: 'inshe', label: 'Інше',
  cause: `Опишіть своїми словами, що сталося з ${what}, — майстер передзвонить і скаже, чи візьметься.`,
});

export const devices: Device[] = [
  // ── Майстерня Лісовського
  {
    id: 'vzuttia', label: 'Взуття', master: 'lisovskyi', category: 'vzuttia',
    problems: [
      { id: 'nabiiky', label: 'Стерлися набійки', cause: 'Набійки міняють, поки не стерся сам каблук: тоді ремонт швидкий і недорогий. Якщо вже видно пластик каблука — не відкладайте.', article: 'koly-minyaty-nabiiky' },
      { id: 'pidoshva', label: 'Протерлася або відклеїлась підошва', cause: 'Підошву підклеюють, прошивають або міняють повністю — на якісному взутті це майже завжди вигідніше за нову пару.', article: 'remont-chy-nove-vzuttia' },
      { id: 'kovzaie', label: 'Ковзає шкіряна підошва', cause: 'Допомагає профілактика: тонка гумова накладка на підошву. Вона ще й береже шкіру від зносу і вологи.', article: 'remont-chy-nove-vzuttia' },
      { id: 'blyskavka', label: 'Зламалась блискавка', cause: 'Якщо зуби цілі, часто досить замінити бігунок. Якщо розійшлася стрічка або бракує зубців — замок міняють повністю.', article: 'yak-polahodyty-blyskavku-na-vzutti' },
      { id: 'shkira', label: 'Подряпини, вицвіла шкіра', cause: 'Подряпини й вигорання прибирає реставрація: шкіру відновлюють і фарбують, за бажання — з патиною.', article: 'yak-dohliadaty-za-shkirianym-vzuttiam' },
      other('взуттям'),
    ],
  },
  {
    id: 'krosivky', label: 'Кросівки', master: 'lisovskyi', category: 'vzuttia',
    problems: [
      { id: 'pidoshva', label: 'Відклеїлась підошва', cause: 'Підошву кросівок підклеюють, а де треба — прошивають. Не клейте суперклеєм удома: він твердне і заважає потім зробити ремонт.', article: 'yak-chystyty-krosivky' },
      { id: 'zadnyky', label: 'Протерлися задники', cause: 'Протерту підкладку задника відновлюють латками зі шкіри чи текстилю — кросівки служать далі.' },
      { id: 'zapakh', label: 'Неприємний запах', cause: 'Запах дають бактерії у вологій устілці. Спершу просушіть і замініть устілки — у більшості випадків цього досить.', article: 'yak-prybraty-zapakh-u-vzutti' },
      other('кросівками'),
    ],
  },
  {
    id: 'remintsi', label: 'Ремінець годинника', master: 'lisovskyi', category: 'remintsi',
    problems: [
      { id: 'znosyvsia', label: 'Тріснув або зносився', cause: 'Шкіряний ремінець тріскається біля отворів і застібки від поту й вологи. Майстер зробить новий під ваш годинник і рідну застібку.', article: 'dohliad-za-shkirianym-remintsem-hodynnyka' },
      { id: 'novyi', label: 'Потрібен новий ремінець', cause: 'Ремінець шиють під ширину вушок і вашу руку. Візьміть годинник із собою — так точніше.' },
      { id: 'ekzotyka', label: 'Хочу з крокодила чи пітона', cause: 'Ремінці з екзотичної шкіри бувають у класичних і яскравих кольорах — колір і текстуру обирають разом із майстром.', article: 'remintsi-z-krokodyla-i-pitona' },
      other('ремінцем'),
    ],
  },

  // ── Едуард (Нова Пошта)
  {
    id: 'smartfon', label: 'Смартфон', master: 'eduard', category: 'smartfony',
    problems: [
      { id: 'ne-vmykaietsia', label: 'Не вмикається', cause: 'Часто винна плата: коротке замикання або мікросхема живлення. Діагностика покаже, чи можна відремонтувати плату замість заміни.' },
      { id: 'ne-zariadzhaietsia', label: 'Не заряджається', cause: 'Від простого до складного: забитий роз\'єм, сам роз\'єм, контролер зарядки. Спершу спробуйте інший кабель і блок.', article: 'yak-prodovzhyty-zhyttia-batarei-smartfona' },
      { id: 'voda', label: 'Впав у воду', cause: 'Вимкніть телефон і не заряджайте. Рис не допомагає: окисли на платі з\'являються за години, тому віддавайте на чистку якнайшвидше.', article: 'telefon-vpav-u-vodu' },
      { id: 'batareia', label: 'Здулась батарея', cause: 'Здута батарея небезпечна: не заряджайте телефон і не тисніть на корпус. Батарею треба замінити.', article: 'zdutyi-akumuliator-telefona' },
      { id: 'ekran', label: 'Розбився екран', cause: 'Якщо зображення і сенсор працюють, іноді досить замінити скло. Якщо є смуги чи чорні плями — міняють дисплей.', article: 'zamina-ekrana-chy-skla' },
      { id: 'dani', label: 'Потрібні фото з мертвого телефона', cause: 'Плату відновлюють настільки, щоб телефон завантажився і дані можна було скопіювати. Знадобиться ваш код-пароль.', article: 'vidnovlennia-danykh-z-telefona' },
      other('телефоном'),
    ],
  },

  // ── Дмитро (Ірпінь)
  {
    id: 'henerator', label: 'Генератор', master: 'dmytro', category: 'heneratory',
    problems: [
      { id: 'ne-zavodytsia', label: 'Не заводиться', cause: 'Найчастіше — старе пальне, що залишило відкладення в карбюраторі, або свічка. Злийте старий бензин і не смикайте стартер десятки разів.', article: 'obsluhovuvannia-heneratora' },
      { id: 'hlokhne', label: 'Глохне під навантаженням', cause: 'Буває через забитий карбюратор чи повітряний фільтр або через перевантаження. Порахуйте потужність приладів: вона має бути з запасом.', article: 'henerator-hlokhne-abo-ne-daie-strumu' },
      { id: 'napruha', label: 'Працює, але немає напруги', cause: 'Двигун крутиться, а струму немає — проблема в електричній частині: автомат, регулятор напруги (AVR), щітки чи обмотки. Це діагностика у майстра.', article: 'henerator-hlokhne-abo-ne-daie-strumu' },
      { id: 'to', label: 'Потрібне ТО', cause: 'Заміна масла, свічки і фільтра, чистка карбюратора — за регламентом виробника або перед сезоном відключень.', article: 'obsluhovuvannia-heneratora' },
      other('генератором'),
    ],
  },
  {
    id: 'benzopyla', label: 'Бензопила', master: 'dmytro', category: 'benzotekhnika',
    problems: [
      { id: 'ne-zavodytsia', label: 'Не заводиться', cause: 'Часто це старе пальне, залита свічка або забитий карбюратор після зберігання. Пальну суміш краще готувати свіжу.', article: 'benzopyla-ne-zavodytsia' },
      { id: 'hlokhne', label: 'Глохне, не тримає оберти', cause: 'Типові причини — забитий повітряний фільтр, підсос повітря або налаштування карбюратора.', article: 'povitrianyi-filtr-benzotekhniky' },
      { id: 'mastylo', label: 'Не йде мастило на ланцюг', cause: 'Перевірте бак мастила і чистоту каналу на шині. Якщо там усе гаразд — у майстра дивляться масляний насос.', article: 'mastylo-dlia-lantsiuha-benzopyly' },
      { id: 'tiaha', label: 'Слабо пиляє', cause: 'Спершу — тупий ланцюг або його натяг. Якщо ланцюг гострий, а пила слабка, причина в двигуні чи карбюраторі.', article: 'yak-zatochyty-lantsiuh-benzopyly' },
      other('пилою'),
    ],
  },
  {
    id: 'trymer', label: 'Бензокоса (тример)', master: 'dmytro', category: 'benzotekhnika',
    problems: [
      { id: 'ne-zavodytsia', label: 'Не заводиться', cause: 'Найчастіше — пальне, що застоялося з минулого сезону, і карбюратор. Між сезонами бак краще спорожнити.', article: 'yak-zberihaty-benzotekhniku-mizh-sezonamy' },
      { id: 'hlokhne', label: 'Глохне при натисканні газу', cause: 'Типово — забитий фільтр або карбюратор, іноді підсос повітря. Чистку і налаштування робить майстер.', article: 'povitrianyi-filtr-benzotekhniky' },
      { id: 'kotushka', label: 'Не крутиться котушка або ніж', cause: 'Двигун працює, а котушка стоїть — причина в зчепленні, валу або редукторі.', article: 'zmashchennia-reduktora-trymera' },
      other('косою'),
    ],
  },
  {
    id: 'kosarka', label: 'Газонокосарка', master: 'dmytro', category: 'benzotekhnika',
    problems: [
      { id: 'ne-zavodytsia', label: 'Не заводиться', cause: 'Після зими це зазвичай старе пальне, свічка або карбюратор. Масло теж варто перевірити й замінити.', article: 'yak-zberihaty-benzotekhniku-mizh-sezonamy' },
      { id: 'hlokhne', label: 'Глохне в густій траві', cause: 'Перевірте, чи не забита дека травою і чи не тупий ніж. Якщо ні — у майстра дивляться фільтр і карбюратор.', article: 'chystka-hazonokosarky' },
      { id: 'nizh', label: 'Погано косить', cause: 'Тупий або погнутий ніж рве траву замість різати. Ніж заточують і балансують або міняють.', article: 'zatochuvannia-nozha-hazonokosarky' },
      { id: 'pryvid', label: 'Не їде сама', cause: 'Для самохідних косарок — привідний ремінь, трос або редуктор приводу.' },
      other('косаркою'),
    ],
  },
  {
    id: 'motobur', label: 'Мотобур', master: 'dmytro', category: 'benzotekhnika',
    problems: [
      { id: 'ne-zavodytsia', label: 'Не заводиться', cause: 'Як і з іншою бензотехнікою: старе пальне, свічка, карбюратор.', article: 'palyvna-sumish-dlia-dvotaktnykh-dvyhuniv' },
      { id: 'shnek', label: 'Шнек не крутиться або прослизає', cause: 'Причина зазвичай у зчепленні або редукторі. Не продовжуйте свердлити — так руйнується редуктор.', article: 'motobur-bezpeka-i-dohliad' },
      { id: 'potuzhnist', label: 'Втратив потужність', cause: 'Фільтр, карбюратор, знос поршневої групи — що саме, покаже діагностика.', article: 'povitrianyi-filtr-benzotekhniky' },
      other('мотобуром'),
    ],
  },
  // ── Атріум-ПРО
  {
    id: 'prynter', label: 'Принтер або МФУ', master: 'atrium', category: 'pryntery',
    problems: [
      { id: 'smuhy', label: 'Смуги на відбитку', cause: 'Найчастіше винен картридж: зношений фотобарабан чи ракель або закінчується тонер. Якщо смуги лишаються з іншим картриджем — причина в принтері (вузол закріплення, ролик переносу, лазер).', article: 'smuhy-i-blidyi-druk-lazernoho-pryntera' },
      { id: 'blidyi', label: 'Блідий друк', cause: 'Закінчується тонер, увімкнено економний режим або папір не підходить. Струсіть картридж і перевірте налаштування; якщо не допомогло — потрібна заправка чи діагностика.', article: 'smuhy-i-blidyi-druk-lazernoho-pryntera' },
      { id: 'ne-bere', label: 'Не бере папір або бере кілька аркушів', cause: 'Типова причина — зношені чи забруднені ролики подачі та гальмівна площадка. Також перевірте, чи папір сухий і не злиплий.', article: 'prynter-zhuie-papir-abo-ne-bere' },
      { id: 'zhuie', label: 'Жує папір, складає гармошкою', cause: 'Причина буває в стороньому предметі, зношених роликах, вузлі закріплення (термовузлі) або неправильному папері. Не тягніть аркуш силою проти ходу — можна пошкодити механізм.', article: 'prynter-zhuie-papir-abo-ne-bere' },
      { id: 'khybne-zastriahannia', label: 'Пише «застрягання», а паперу немає', cause: 'Хибне застрягання дає клаптик паперу всередині, датчик, що залип, або ролики, які не встигають подати аркуш. Огляньте тракт паперу; якщо помилка повертається — діагностика.', article: 'prynter-zhuie-papir-abo-ne-bere' },
      { id: 'pk-ne-bachyt', label: 'Комп\'ютер не бачить принтер', cause: 'Спершу кабель чи Wi-Fi, драйвер і служба друку Windows. Якщо принтер не видно з жодного комп\'ютера, а на екрані помилка — проблема в самому апараті.', article: 'kompiuter-ne-bachyt-prynter' },
      { id: 'dvoitsia', label: 'Двоїться або розмазується зображення', cause: 'Повтор зображення («привид») і тонер, що стирається пальцем, найчастіше пов\'язані з фотобарабаном картриджа або вузлом закріплення.', article: 'smuhy-i-blidyi-druk-lazernoho-pryntera' },
      { id: 'ridyna', label: 'Залили чаєм чи кавою', cause: 'Вимкніть принтер з розетки і не вмикайте, доки його не розберуть і не почистять: рідина на платі й вузлах може спричинити замикання.' },
      { id: 'shum', label: 'Скрипить, стукає, помилка не зникає', cause: 'Сторонні звуки — це зношені шестерні, ролики або підшипники. Помилку, що не скидається вимкненням, розшифровують за кодом під час діагностики.' },
      other('принтером'),
    ],
  },
  {
    id: 'kartrydzh', label: 'Картридж', master: 'atrium', category: 'pryntery',
    problems: [
      { id: 'zakinchyvsia', label: 'Закінчився тонер', cause: 'Лазерний картридж заправляють: чистять від відпрацьованого тонера і засипають тонер під модель. Якщо друк з дефектами — додатково міняють зношені деталі (відновлення).', article: 'zapravka-chy-vidnovlennia-kartrydzha' },
      { id: 'smuhy-pislia', label: 'Після заправки — смуги чи плями', cause: 'Зазвичай зносились фотобарабан або ракель — сама заправка їх не лікує. Потрібне відновлення картриджа із заміною цих деталей.', article: 'zapravka-chy-vidnovlennia-kartrydzha' },
      { id: 'chyp', label: 'Принтер не приймає картридж', cause: 'Принтер перевіряє чип картриджа. Після заправки може знадобитися заміна чипа, а для окремих моделей — прошивка принтера.', article: 'chyp-kartrydzha-i-proshyvka-pryntera' },
      { id: 'kolorovyi', label: 'Кольоровий лазерний картридж', cause: 'Кольорові картриджі CMYK заправляють разом або окремо — лише ті кольори, що закінчились.', article: 'resurs-kartrydzha-skilky-storinok' },
      { id: 'strumenevyi', label: 'Струменевий картридж', cause: 'Атріум-ПРО працює лише з лазерними картриджами, струменеві не заправляє. Порівняння двох технологій — у статті.', article: 'lazernyi-chy-strumenevyi-prynter' },
      other('картриджем'),
    ],
  },
];

export const devicesOf = (master: string) => devices.filter((d) => d.master === master);
export const devicesIn = (category: string) => devices.filter((d) => d.category === category);
