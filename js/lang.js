/* Английска версия. Речникът е D (български: английски, {} пази място за число или име).
   Българският сайт не се променя: преводът се пуска само при избран английски.
   Адрес с ?lang=en отваря направо английската версия, ?lang=bg българската. */
(() => {
const KEY = 'lang:maratonki', ANCHORS = [["header.hd > .bag", "before"]], NAME = 'бяг', AT = [];
const D = {
"Основно меню":"Main menu",
"Меню":"Menu",
"Затвори количката":"Close the cart",
"Затвори менюто":"Close the menu",
"Към съдържанието":"Skip to content",
"Въпроси":"Questions",
"Количка":"Cart",
"Колко струва доставката?":"How much is delivery?",
"Доставка и връщане":"Delivery and returns",
"Общо":"Total",
"Към поръчката":"Go to checkout",
"Доставка":"Delivery",
"Примерен проект на Elunex. Условията са примерни.":"A sample project by Elunex. The terms are examples.",
"Плащане":"Payment",
"Плащаш на куриера при получаване, в брой или с карта. Онлайн плащане няма.":"You pay the courier on delivery, in cash or by card. There is no online payment.",
"Връщане":"Returns",
"Завърши поръчката си.":"Complete your order.",
"Поръчка":"Order",
"Това е демонстрация. Нищо не се изпраща и не се плаща, а данните остават само в тази страница.":"This is a demo. Nothing is sent and nothing is paid, and your details stay on this page only.",
"За кого е":"Who is it for",
"Име и фамилия":"Full name",
"Телефон":"Phone",
"Куриерът звъни на него.":"The courier will call this number.",
"До адрес":"To an address",
"Бележка към поръчката (по желание)":"Note for the order (optional)",
"Твоята поръчка":"Your order",
"Поръчай":"Place order",
"С ДДС. Плащаш на куриера, в брой или с карта.":"VAT included. You pay the courier, in cash or by card.",
"Количката е празна.":"Your cart is empty.",
"· {} бр.":"· {} pcs",
"безплатна":"free",
"Напиши име и фамилия.":"Enter your full name.",
"Провери номера: 0888 123 456 или +359…":"Check the number: 0888 123 456 or +359…",
"Напиши телефон за куриера.":"Enter a phone number for the courier.",
"Напиши град или село.":"Enter a town or village.",
"Напиши улица и номер.":"Enter a street and number.",
"Улица, номер, вход, етаж":"Street, number, entrance, floor",
"Записваме…":"Saving…",
"Номер":"Number",
"Плащаш на куриера":"You pay the courier",
"Демонстрация: истинска поръчка няма и никой няма да ти звънне.":"This is a demo: there is no real order and nobody will call you.",
"Към началото":"Back to the start",
"{}, поръчката ти е записана.":"{}, your order is in.",
"Примерен проект на Elunex":"A sample project by Elunex",
"Количка, {} {}":"Cart, {} {}",
"По-малко: {}":"Fewer: {}",
"Повече: {}":"More: {}",
"Махни":"Remove",
"Най-много {} в една поръчка":"{} at most in one order",
"Още е празна.":"Still empty.",
"Още {} и доставката е безплатна.":"{} more for free delivery.",
"Доставката е безплатна.":"Delivery is free.",
"{}, {}: добавено в количката.":"{}, {}: added to the cart.",
"Другите два":"The other two",
"Модели":"Models",
"Избери номер":"Choose a size",
"Град":"Town",
"Вечер":"Night",
"Цени и срокове за доставка.":"Delivery prices and times.",
"Отпред":"Front",
"Отзад":"Back",
"Обувки":"Shoes",
"Три модела маратонки, всички номера от 39 до 45 и смяна до 14 дни.":"Three sneaker models, every size from 39 to 45 and exchanges within 14 days.",
"Бяг: маратонки за града, вечерта и залата":"Byag: sneakers for the city, the evening and the gym",
"Бяг, начало":"Byag, home",
"Моделите":"The models",
"Предишен модел":"Previous model",
"Следващ модел":"Next model",
"Паваж, отзад":"Pavazh, back",
"Паваж, отгоре":"Pavazh, top",
"Неон, отзад":"Neon, back",
"Неон, отгоре":"Neon, top",
"Опора, отзад":"Opora, back",
"Опора, отгоре":"Opora, top",
"За къде са":"Where they go",
"Бяг":"Byag",
"Кой номер съм":"What’s my size",
"Бяг: маратонки":"Byag: sneakers",
"Обуй ги":"Put them on",
"и тръгвай.":"and go.",
"Паваж":"Pavazh",
"Бяло, сиво и тюркоаз":"White, grey and turquoise",
"Неон":"Neon",
"Корал, жълто и лайм":"Coral, yellow and lime",
"Опора":"Opora",
"Светлосиньо и тъмнозелено":"Light blue and dark green",
"За цял ден по плочки":"For a whole day on paving stones",
"Дебелата подметка поема бордюрите вместо теб, а мрежата отгоре пуска въздух.":"The thick sole takes the kerbs for you, and the mesh on top lets the air in.",
"За когато ще те гледат":"For when they’ll be looking",
"Преливат от корал през жълто до лайм, а черните линии държат формата. Облечи нещо просто и ги остави да говорят.":"They fade from coral through yellow to lime, and the black lines hold the shape. Wear something simple and let them talk.",
"Зала":"Gym",
"За клякане и скокове":"For squats and jumps",
"Петата е широка и твърда, за да стоиш стабилно под щангата. Отпред се огъват, когато скачаш.":"The heel is wide and firm, so you stand steady under the bar. The front bends when you jump.",
"Три чифта, без лутане":"Three pairs, no guesswork",
"Кой номер съм?":"What’s my size?",
"Стъпи на лист, отбележи петата и най-дългия пръст и измери между тях.":"Stand on a sheet of paper, mark your heel and your longest toe, and measure between them.",
"Дължина на стъпалото:":"Foot length:",
"26,0 см":"26.0 cm",
"Запомни 41 за всички модели":"Remember 41 for every model",
"Сметката е ориентировъчна. Ако стъпалото ти е широко, вземи един номер нагоре.":"This is an estimate. If your foot is wide, go one size up.",
"Преди да ги обуеш":"Before you put them on",
"Верни ли са на номера?":"Are they true to size?",
"Горе-долу. Измери стъпалото си в „Кой номер съм“ и ако си между два номера, вземи по-големия.":"More or less. Measure your foot in “What’s my size” and if you’re between two sizes, take the bigger one.",
"Мога ли да сменя номера?":"Can I change the size?",
"Да, до 14 дни, ако не са носени навън. Пробвай ги вкъщи, на килим.":"Yes, within 14 days, if you haven’t worn them outside. Try them at home, on a carpet.",
"Кога пристигат?":"When do they arrive?",
"За един до два работни дни. Поръчките до обяд тръгват същия ден.":"In one to two working days. Orders placed before noon leave the same day.",
"4,90 €. Над 200,00 € е безплатна, а ако минеш да ги вземеш, не плащаш нищо.":"€4.90. Free over €200.00, and if you pick them up you pay nothing.",
"Как плащам?":"How do I pay?",
"На куриера, в брой или с карта. Първо отваряш кутията и гледаш.":"The courier, in cash or by card. You open the box and look first.",
"© 2026 Бяг":"© 2026 Byag",
"Примерен проект на Elunex. Марката, моделите и цените са измислени.":"A sample project by Elunex. The brand, the models and the prices are made up.",
"Доставка: Бяг":"Delivery: Byag",
"До адрес струва 4,90 €. Над 200,00 € е безплатна. Поръчките до обяд тръгват същия ден и пристигат за един до два работни дни. Ако минеш да ги вземеш, не плащаш доставка.":"Delivery to an address costs €4.90. Free over €200.00. Orders placed before noon leave the same day and arrive in one to two working days. If you pick them up, there is no delivery charge.",
"Имаш 14 дни да ги върнеш или да смениш номера, ако не са носени навън. Пробвай ги вкъщи, на килим.":"You have 14 days to return them or change the size, if you haven’t worn them outside. Try them at home, on a carpet.",
"За когато ще те гледат. Преливат от корал през жълто до лайм, а черните линии държат формата. Облечи нещо просто и ги остави да говорят.":"For when they’ll be looking. They fade from coral through yellow to lime, and the black lines hold the shape. Wear something simple and let them talk.",
"Неон: Бяг":"Neon: Byag",
"Неон, отстрани":"Neon, side",
"Неон, отпред":"Neon, front",
"Виж ги отвсякъде":"See them from every side",
"Неон отблизо: платът и линиите":"Neon up close: the fabric and the lines",
"Неон отблизо: връзките":"Neon up close: the laces",
"Отстрани":"Side",
"Отгоре":"Top",
"С ДДС. Смяна на номера до 14 дни.":"VAT included. Size exchange within 14 days.",
"Преливащ цвят от пръстите към петата":"Colour that fades from toe to heel",
"Черни линии, които стягат отстрани":"Black lines that hold the sides tight",
"Подметка с остри ръбове":"A sole with sharp edges",
"За клякане и скокове. Петата е широка и твърда, за да стоиш стабилно под щангата. Отпред се огъват, когато скачаш.":"For squats and jumps. The heel is wide and firm, so you stand steady under the bar. The front bends when you jump.",
"Опора: Бяг":"Opora: Byag",
"Опора, отстрани":"Opora, side",
"Опора, отпред":"Opora, front",
"Опора отблизо: плетката":"Opora up close: the knit",
"Опора отблизо: петата":"Opora up close: the heel",
"Широка и твърда пета":"A wide, firm heel",
"Гъвкава предна част с дълбоки прорези":"A flexible front with deep grooves",
"Халка отзад, за да се обуват бързо":"A loop at the back to pull them on fast",
"За цял ден по плочки. Дебелата подметка поема бордюрите вместо теб, а мрежата отгоре пуска въздух.":"For a whole day on paving stones. The thick sole takes the kerbs for you, and the mesh on top lets the air in.",
"Паваж: Бяг":"Pavazh: Byag",
"Паваж, отстрани":"Pavazh, side",
"Паваж отблизо: мрежата и кожата":"Pavazh up close: the mesh and the leather",
"Паваж отблизо: петата и подметката":"Pavazh up close: the heel and the sole",
"Висока подметка от пяна":"A tall foam sole",
"Кожени пластове върху мрежа":"Leather layers over mesh",
"Тюркоазени гайки за връзките":"Turquoise lace loops",
"Поръчка: Бяг":"Order: Byag",
"Връзвай връзките.":"Tie your laces.",
"Къде да ги пратим":"Where should we send them",
"Ще мина да ги взема":"I’ll pick them up",
"Избери си чифт.":"Choose a pair.",
"Виж моделите":"See the models",
"взимаш ги сам":"you pick them up",
"Взимаш ги от нас":"You pick them up from us",
"БГ":"BG",
"мрежата и кожата":"the mesh and the leather",
"петата и подметката":"the heel and the sole",
"платът и линиите":"the fabric and the lines",
"връзките":"the laces",
"плетката":"the knit",
"петата":"the heel",
"Номер {}":"Size {}",
"{} см":"{} cm",
"Толкова голям номер нямаме.":"We don’t have a size that big.",
"Най-малкият ни номер. Може да ти е голям.":"Our smallest size. It may be big on you.",
"Стига до {} см стъпало.":"Fits a foot up to {} cm.",
"Запомни {} за всички модели":"Remember {} for every model",
"Нямаме твоя номер":"We don’t have your size",
"Номер {} е избран навсякъде":"Size {} is chosen everywhere",
"Добави номер {}":"Add size {}",
"Първо избери номер.":"Choose a size first.",
"чифт":"pair",
"чифта":"pairs",
"януари":"January",
"февруари":"February",
"март":"March",
"април":"April",
"май":"May",
"юни":"Jun",
"юли":"Jul",
"август":"August",
"септември":"September",
"октомври":"October",
"ноември":"November",
"декември":"December",
"яну":"Jan",
"фев":"Feb",
"мар":"Mar",
"апр":"Apr",
"авг":"Aug",
"сеп":"Sep",
"окт":"Oct",
"ное":"Nov",
"дек":"Dec",
"понеделник":"Monday",
"вторник":"Tuesday",
"сряда":"Wednesday",
"четвъртък":"Thursday",
"петък":"Friday",
"събота":"Saturday",
"неделя":"Sunday",
"пн":"Mon",
"вт":"Tue",
"ср":"Wed",
"чт":"Thu",
"пт":"Fri",
"сб":"Sat",
"нд":"Sun",
"пон":"Mon",
"вто":"Tue",
"сря":"Wed",
"чет":"Thu",
"пет":"Fri",
"съб":"Sat",
"нед":"Sun",
"{} януари":"{} January",
"{} февруари":"{} February",
"{} март":"{} March",
"{} април":"{} April",
"{} май":"{} May",
"{} юни":"{} June",
"{} юли":"{} July",
"{} август":"{} August",
"{} септември":"{} September",
"{} октомври":"{} October",
"{} ноември":"{} November",
"{} декември":"{} December",
"изчерпан":"sold out",
"{} часа и {} мин":"{} hours and {} min",
"1 час и {} мин":"1 hour and {} min",
"Махни {}":"Remove {}",
"няма часове":"no free times",
"Гръб, врат и рамене, {} мин":"Back, neck and shoulders, {} min",
"Демо":"Demo",
", поръчката ти е записана.":", your order is in.",
"По-малко:":"Fewer:",
"Повече:":"More:",
"Добави номер":"Add size"
};
const html = document.documentElement, q = new URLSearchParams(location.search), want = q.get('lang');
const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
const write = (v) => { try { localStorage.setItem(KEY, v); return true; } catch { return false; } };
if (want === 'en' || want === 'bg') write(want);
const lang = (want === 'en' || want === 'bg' ? want : read()) === 'en' ? 'en' : 'bg', en = lang === 'en';

function go() {
  const next = en ? 'bg' : 'en', u = new URL(location.href);
  if (write(next)) u.searchParams.delete('lang'); else u.searchParams.set('lang', next);
  if (u.href === location.href || (u.hash && u.pathname + u.search === location.pathname + location.search)) location.reload();
  else location.replace(u.href);
}
// върнат от паметта на браузъра изглед може да е на стария език
addEventListener('pageshow', (e) => { if (e.persisted && read() && read() !== lang) location.reload(); });

/* превод */
const CYR = /[А-Яа-яЁё]/, flat = (s) => s.replace(/[\s\u00a0\u202f]+/g, ' ').trim();
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
let pats = null;
const memo = new Map();
const low = new Map(Object.keys(D).map((k) => [k.toLowerCase(), D[k]]));
const euro = (s) => s.replace(/(\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+(?:,\d{3}(?!\d))?)(?:[.,](\d{1,2}))?[ \u00a0\u202f]*€/g, (_, a, b) => '€' + a.replace(/[ \u00a0\u202f]/g, ',') + (b ? '.' + b : '')).replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
function look(s, deep) {
  if (Object.hasOwn(D, s)) return D[s];
  if (!CYR.test(s)) return euro(s);
  const l = low.get(s.toLowerCase());
  if (l) return s === s.toLowerCase() && !/^(January|February|March|April|May|June|July|August|September|October|November|December|(Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day|BIAB|French)\b/.test(l) && !/^[A-Z][A-Z]/.test(l) ? l[0].toLowerCase() + l.slice(1) : l[0].toUpperCase() + l.slice(1);
  pats ||= Object.keys(D).filter((k) => k.includes('{}')).sort((a, b) => b.length - a.length)
    .map((k) => [new RegExp('^' + k.split('{}').map(esc).join('(.*?)') + '$'), D[k]]);
  if (deep < 4) for (const [re, out] of pats) {
    const m = s.match(re); if (!m) continue;
    const got = m.slice(1).map((c) => (c.trim() ? c.replace(c.trim(), () => look(c.trim(), deep + 1) ?? c.trim()) : c));
    if (got.some((g) => CYR.test(g))) continue;
    let i = 0; return euro(out.replace(/\{\}/g, () => got[i++]));
  }
  // съставен текст: превежда частите между запетаи, точки и тирета
  for (const sep of [/(\. )/, /( · )/, /(: )/, /(, )/, /( [–+×/] )/, /( \()/]) {
    const p = s.split(sep); if (p.length < 3) continue;
    const got = p.map((x, i) => (i % 2 || !x ? x : look(x, deep + 1)));
    if (!got.includes(null)) return got.join('');
  }
  let m = s.match(/^(.*?)([.,:;!?)…]+)$/); if (m && m[1]) { const g = look(m[1], deep + 1); if (g !== null) return g + m[2]; }
  m = s.match(/^([\d.,:–+×%#№ €-]+)(\D.*)$/); if (m && m[2] !== s) { const g = look(m[2].trim(), deep + 1); if (g !== null) return euro(m[1]).trimEnd() + ' ' + g; }
  return null;
}
function tr(s) {
  if (!s || (!CYR.test(s) && !/€|\d,\d{1,2}(?!\d)/.test(s))) return s;
  if (memo.has(s)) return memo.get(s);
  const k = flat(s), r = look(k, 0), lead = s.match(/^\s*/)[0], tail = s.match(/\s*$/)[0];
  const out = r === null ? s : (lead && ' ') + r + (tail && ' ');
  if (memo.size > 4000) memo.clear();
  memo.set(s, out); return out;
}
const ATTR = ['alt', 'aria-label', 'placeholder', 'title', 'aria-valuetext', 'aria-roledescription', 'content', 'label', 'data-label', 'data-n'];
const SKIP = /^(SCRIPT|STYLE|NOSCRIPT)$/;
const wait = new Set();
const unfinished = (n) => { if (document.readyState !== 'loading') return false; for (let x = n; x && x !== html; x = x.parentNode) if (x.nextSibling) return false; return true; };
// останалият български текст (логото) пази българската форма на буквите
function keep(p, v) { if (CYR.test(v) && !p.closest('[lang=bg]')) { p.setAttribute('lang', 'bg'); p.dataset.bgText = 1; } }
function text(n) {
  const p = n.parentNode; if (!p || SKIP.test(p.nodeName) || p.className === 'lang-sw') return;
  if (unfinished(n)) return void wait.add(n);   // текстът още се чете от файла
  const v = n.data, at = AT.find(([s, w]) => w === flat(v) && p.matches(s)), t = at ? at[2] : tr(v); if (t === v) return keep(p, v);
  if (flat(v).toLowerCase() === NAME && p.closest('.logo,.brand,.home,.lg,.tab,.foot-logo,.wordmark')) return keep(p, v);   // логото остава същото
  if (p.nodeName === 'OPTION' && !p.hasAttribute('value')) p.setAttribute('value', flat(v));
  if (p.dataset?.bgText) { delete p.dataset.bgText; p.removeAttribute('lang'); }
  n.data = t;
}
function attrs(e) { for (const a of ATTR) { const v = e.getAttribute?.(a); if (v) { const t = tr(v); if (t !== v) e.setAttribute(a, t); } } }
function walk(n) {
  if (n.nodeType === 3) return text(n);
  if (n.nodeType !== 1 && n.nodeType !== 11) return;
  if (SKIP.test(n.nodeName)) return n.nodeType === 1 && attrs(n);
  attrs(n); if (n.nodeName === 'TEMPLATE') walk(n.content);
  for (let c = n.firstChild; c; c = c.nextSibling) walk(c);
}
if (en) {
  html.lang = 'en';
  const box = HTMLTextAreaElement.prototype, val = Object.getOwnPropertyDescriptor(box, 'value');
  Object.defineProperty(box, 'value', { ...val, set(v) { val.set.call(this, tr(String(v))); } });
  const swap = (l) => (l === undefined || /^bg/i.test(String(l)) ? 'en-GB' : l);
  for (const [C, names] of [[Date, ['toLocaleString', 'toLocaleDateString', 'toLocaleTimeString']], [Number, ['toLocaleString']]])
    for (const k of names) { const f = C.prototype[k]; C.prototype[k] = function (l, o) { return f.call(this, swap(l), o); }; }
  for (const k of ['DateTimeFormat', 'NumberFormat', 'PluralRules']) Intl[k] = new Proxy(Intl[k], { construct: (T, [l, o]) => new T(swap(l), o), apply: (T, _, [l, o]) => T(swap(l), o) });
  // изтеглените файлове (календар, таблица) също са на английски
  const B = window.Blob, cell = (s) => s.split(';').map((c) => tr(c)).join(';');
  const file = (s) => s.replace(/\r?\n[ \t]/g, '').split(/(\r?\n)/).map((l) => { if (!CYR.test(l)) return l; const w = tr(l); if (w !== l) return w; const m = l.match(/^([A-Z-]+(?:;[^:]*)?:)(.*)$/); return m ? m[1] + tr(m[2].replace(/\\([,;])/g, '$1')).replace(/([,;])/g, '\\$1') : cell(l); }).map((l) => (/^[A-Z-]+[:;]/.test(l) ? l.replace(/(.{70})(?=.)/g, '$1\r\n ') : l)).join('');
  window.Blob = new Proxy(B, { construct: (T, [parts, o]) => new T(/calendar|csv/.test(o?.type || '') ? parts.map((x) => (typeof x === 'string' ? file(x) : x)) : parts, o) });
  new MutationObserver((list) => {
    for (const m of list) {
      if (m.type === 'characterData') text(m.target);
      else if (m.type === 'attributes') { const v = m.target.getAttribute(m.attributeName); if (v) { const t = tr(v); if (t !== v) m.target.setAttribute(m.attributeName, t); } }
      else for (const n of m.addedNodes) walk(n);
    }
    if (wait.size) { const w = [...wait]; wait.clear(); w.forEach(text); }
  }).observe(document, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTR });
  document.addEventListener('DOMContentLoaded', () => { wait.clear(); walk(html); });
}

/* бутонът в горната лента */
const css = document.createElement('style');
css.textContent = `:root button.lang-sw.lang-sw{all:unset;box-sizing:border-box;position:relative;flex:none;display:inline-grid;place-items:center;min-width:44px;min-height:44px;padding:0 4px;color:inherit;font:inherit;font-size:14px;font-weight:600;line-height:1;letter-spacing:.02em;text-transform:none;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
button.lang-sw.lang-sw::before{content:"";position:absolute;inset:5px 1px;border:1px solid currentColor;border-radius:99px;opacity:.38;transition:opacity .2s}
button.lang-sw.lang-sw:active{transform:scale(.96)}
button.lang-sw.lang-sw:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:99px}
@media (hover:hover) and (pointer:fine){button.lang-sw.lang-sw:hover::before{opacity:1}}
@media (max-width:374px){:root button.lang-sw.lang-sw{min-width:36px;padding:0}button.lang-sw.lang-sw::before{inset:6px 0}button.lang-sw.lang-sw::after{content:"";position:absolute;inset:0 -4px}}
@media (max-width:374px){header.hd{gap:10px}:root button.lang-sw.lang-sw{margin-inline:-4px}}`;
document.head.append(css);
function put() {
  for (const [sel, where] of ANCHORS) for (const a of document.querySelectorAll(sel)) {
    if (a.closest('header,nav')?.querySelector('.lang-sw') || (where === 'prepend' || where === 'append' ? a : a.parentNode).querySelector(':scope > .lang-sw')) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'lang-sw'; b.textContent = en ? 'БГ' : 'EN'; b.lang = en ? 'bg' : 'en';
    b.setAttribute('aria-label', en ? 'Български' : 'English'); b.onclick = go;
    a[where](b);
  }
}
new MutationObserver(put).observe(document, { subtree: true, childList: true });
document.addEventListener('DOMContentLoaded', put);
})();
