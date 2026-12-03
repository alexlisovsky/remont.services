/**
 * remont.services — бекенд заявок «Замовити дзвінок».
 * Google Apps Script, прив'язаний до таблиці «remont.services — заявки».
 *
 * Що робить doPost:
 *   1) перевіряє заявку (телефон, довжина, антиспам);
 *   2) записує рядок у лист «Заявки»;
 *   3) надсилає лист майстру (MailApp, з акаунта власника таблиці);
 *   4) надсилає повідомлення в Telegram майстру (якщо підключено).
 *
 * Налаштування — Project Settings → Script properties (секрети НЕ в коді):
 *   TG_TOKEN  — токен бота від @BotFather (вводить власник)
 *   MASTERS   — JSON, напр.:
 *     {"lisovskyi":{"name":"Творча майстерня Лісовського","email":"oleg.lisovsky@gmail.com","tg":[]},
 *      "eduard":{"name":"Майстер Едуард","email":"","tg":[]}}
 *   tg заповнюється функцією linkTelegram() після того, як майстер натисне Start у боті
 *   за посиланням https://t.me/<бот>?start=<ключ майстра>.
 */

const SHEET_NAME = 'Заявки';
const HEADERS = ['Дата', 'Майстер', 'Послуга', 'Сторінка', 'Телефон клієнта', 'Запит', 'Email', 'Telegram', 'Статус'];
const DEFAULT_MASTERS = {
  lisovskyi: { name: 'Творча майстерня Лісовського', email: 'oleg.lisovsky@gmail.com', tg: [] },
  eduard: { name: 'Майстер Едуард', email: '', tg: [] },
  dmytro: { name: 'Майстер Дмитро (генератори і бензотехніка)', email: '', tg: [] },
};

function props_() { return PropertiesService.getScriptProperties(); }
function masters_() {
  const raw = props_().getProperty('MASTERS');
  return raw ? JSON.parse(raw) : DEFAULT_MASTERS;
}
function saveMasters_(m) { props_().setProperty('MASTERS', JSON.stringify(m)); }

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

/** Захист від формул у таблиці: значення, що починаються з = + - @, екрануємо апострофом. */
function cell_(v) {
  v = String(v == null ? '' : v).slice(0, 1000);
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function normalizePhone_(p) {
  const digits = String(p || '').replace(/\D/g, '');
  if (digits.length === 10 && digits[0] === '0') return '+38' + digits;      // 0XXXXXXXXX
  if (digits.length === 12 && digits.indexOf('380') === 0) return '+' + digits; // 380XXXXXXXXX
  if (digits.length >= 9 && digits.length <= 15) return '+' + digits;        // інші країни
  return null;
}

function message_(phone, request, service) {
  const q = (service ? '[' + service + '] ' : '') + request;
  return 'Замовлення з сайту remont.services\n' +
    'Передзвоніть будь ласка за телефоном \n' +
    phone + '\n' +
    'запит: ' + q + '\n\n' +
    'Дякуємо за співпрацю!';
}

function sheet_() {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(SHEET_NAME);
  if (!sh) {
    sh = ss.getSheets()[0];
    sh.setName(SHEET_NAME);
  }
  if (sh.getLastRow() === 0) sh.appendRow(HEADERS);
  return sh;
}

function doGet() {
  return json_({ ok: true, service: 'remont.services leads' });
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  // Антиспам: приховане поле має бути порожнім, форма — заповнюватись довше 2,5 с.
  if (p.website) return json_({ ok: true });
  if (Number(p.t || 0) < 2500) return json_({ ok: false, error: 'too_fast' });

  const phone = normalizePhone_(p.phone);
  const request = String(p.request || '').trim().slice(0, 500);
  const masterKey = String(p.master || '').trim();
  const service = String(p.service || '').trim().slice(0, 120);
  const page = String(p.page || '').trim().slice(0, 300);
  if (!phone) return json_({ ok: false, error: 'phone' });
  if (request.length < 3) return json_({ ok: false, error: 'request' });

  const all = masters_();
  const m = all[masterKey];
  if (!m) return json_({ ok: false, error: 'master' });

  // Обмеження частоти: 1 заявка з номера на 60 с, до 40 заявок на годину загалом.
  const cache = CacheService.getScriptCache();
  if (cache.get('ph:' + phone)) return json_({ ok: false, error: 'rate' });
  const hour = Number(cache.get('hour') || 0);
  if (hour > 40) return json_({ ok: false, error: 'rate' });
  cache.put('ph:' + phone, '1', 60);
  cache.put('hour', String(hour + 1), 3600);

  const text = message_(phone, request, service);
  let mailStatus = m.email ? 'ok' : 'немає адреси';
  let tgStatus = (m.tg && m.tg.length) ? 'ok' : 'не підключено';

  if (m.email) {
    try {
      MailApp.sendEmail({ to: m.email, subject: 'Замовлення дзвінка' + (service ? ': ' + service : '') + ' — remont.services', body: text, name: 'remont.services' });
    } catch (err) { mailStatus = 'помилка: ' + err.message; }
  }
  const token = props_().getProperty('TG_TOKEN');
  if (token && m.tg && m.tg.length) {
    m.tg.forEach(function (chatId) {
      try {
        const r = UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
          method: 'post', contentType: 'application/json', muteHttpExceptions: true,
          payload: JSON.stringify({ chat_id: chatId, text: text }),
        });
        if (r.getResponseCode() !== 200) tgStatus = 'помилка ' + r.getResponseCode();
      } catch (err) { tgStatus = 'помилка: ' + err.message; }
    });
  } else if (!token) {
    tgStatus = 'немає токена';
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_().appendRow([new Date(), cell_(m.name), cell_(service), cell_(page), cell_(phone), cell_(request), cell_(mailStatus), cell_(tgStatus), 'нова']);
  } finally { lock.releaseLock(); }

  return json_({ ok: true });
}

/**
 * Підключення Telegram: майстер відкриває https://t.me/<бот>?start=<ключ> і натискає Start,
 * після цього власник запускає цю функцію в редакторі (Run). Chat ID збережеться в MASTERS.
 */
function linkTelegram() {
  const token = props_().getProperty('TG_TOKEN');
  if (!token) throw new Error('Додайте TG_TOKEN у Script properties');
  const res = JSON.parse(UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/getUpdates').getContentText());
  const all = masters_();
  const linked = [];
  (res.result || []).forEach(function (u) {
    const msg = u.message;
    if (!msg || !msg.text) return;
    const m = msg.text.match(/^\/start\s+([\w-]+)/);
    if (!m || !all[m[1]]) return;
    const key = m[1];
    all[key].tg = all[key].tg || [];
    if (all[key].tg.indexOf(msg.chat.id) === -1) {
      all[key].tg.push(msg.chat.id);
      linked.push(key + ' → ' + msg.chat.id);
      UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
        method: 'post', contentType: 'application/json',
        payload: JSON.stringify({ chat_id: msg.chat.id, text: 'Готово! Заявки з remont.services для «' + all[key].name + '» надходитимуть сюди.' }),
      });
    }
  });
  saveMasters_(all);
  Logger.log(linked.length ? 'Підключено: ' + linked.join(', ') : 'Нових підключень немає. Майстер має натиснути Start за посиланням з ?start=<ключ>.');
}

/** Ручна перевірка: надсилає тестову заявку майстру lisovskyi. */
function testLead() {
  const r = doPost({ parameter: { phone: '+380000000000', request: 'Тестова заявка, ігноруйте', master: 'lisovskyi', service: 'Тест', page: '/test/', t: '5000' } });
  Logger.log(r.getContent());
}

/** Перший запуск: створює лист і зберігає MASTERS за замовчуванням. */
function setup() {
  sheet_();
  if (!props_().getProperty('MASTERS')) saveMasters_(DEFAULT_MASTERS);
  Logger.log('Готово. Додайте TG_TOKEN у Script properties.');
}
