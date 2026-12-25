// Всичко за магазина на едно място: ползват го и страниците (build.mjs), и магазинът. Цените са в центове.
export const BRAND={name:'Бяг',code:'БГ',credit:'Примерен проект на Elunex',url:'https://antonioburgov.github.io/maratonki/',key:'byag-cart'};
export const MAX=5,FREE=20000,SHIP=490,SIZES=[39,40,41,42,43,44,45],FOOT=[245,250,260,265,275,280,290];
export const FL=[
 {id:'pavazh',n:'Паваж',c:'#0a4bd8',p:18900,col:'Бяло, сиво и тюркоаз',w:'Град',s:'За цял ден по плочки',t:'Дебелата подметка поема бордюрите вместо теб, а мрежата отгоре пуска въздух.',d:['Висока подметка от пяна','Кожени пластове върху мрежа','Тюркоазени гайки за връзките'],a:{side:'Отстрани',back:'Отзад',top:'Отгоре'},z:['мрежата и кожата','петата и подметката']},
 {id:'neon',n:'Неон',c:'#cf1029',p:20900,col:'Корал, жълто и лайм',w:'Вечер',s:'За когато ще те гледат',t:'Преливат от корал през жълто до лайм, а черните линии държат формата. Облечи нещо просто и ги остави да говорят.',d:['Преливащ цвят от пръстите към петата','Черни линии, които стягат отстрани','Подметка с остри ръбове'],a:{side:'Отстрани',front:'Отпред',back:'Отзад',top:'Отгоре'},z:['платът и линиите','връзките']},
 {id:'opora',n:'Опора',c:'#0a7350',p:14900,col:'Светлосиньо и тъмнозелено',w:'Зала',s:'За клякане и скокове',t:'Петата е широка и твърда, за да стоиш стабилно под щангата. Отпред се огъват, когато скачаш.',d:['Широка и твърда пета','Гъвкава предна част с дълбоки прорези','Халка отзад, за да се обуват бързо'],a:{side:'Отстрани',front:'Отпред',back:'Отзад',top:'Отгоре'},z:['плетката','петата']}];
export const shot=(id,a)=>a==='side'?id:id+'-'+a;
export const IM={"neon-back": [1331, 910], "neon-back-s": [420, 287], "neon-front": [1347, 922], "neon-front-s": [420, 287], "neon": [1453, 600], "neon-s": [420, 173], "neon-top": [1427, 542], "neon-top-s": [420, 160], "opora-back": [1361, 952], "opora-back-s": [420, 294], "opora-front": [1379, 918], "opora-front-s": [420, 280], "opora": [1448, 632], "opora-s": [420, 183], "opora-top": [1427, 560], "opora-top-s": [420, 165], "pavazh-back": [1203, 921], "pavazh-back-s": [420, 322], "pavazh": [1454, 721], "pavazh-s": [420, 208], "pavazh-top": [1424, 576], "pavazh-top-s": [420, 170]};
export const fl=id=>FL.find(f=>f.id===id);
export const parse=id=>{const [k,v,...r]=String(id).split('-');return !r.length&&fl(k)&&SIZES.includes(+v)&&String(+v)===v?{f:fl(k),v:+v}:null};
export const price=id=>parse(id).f.p;
export const eur=c=>(c/100).toFixed(2).replace('.',',')+' €';
export const title=id=>parse(id).f.n;
export const describe=id=>'Номер '+parse(id).v;
export const img=(k,o='')=>`<img src="assets/img/${k}.webp" alt="" width="${IM[k][0]}" height="${IM[k][1]}" draggable="false"${o}>`;
export const thumb=id=>{const f=parse(id).f;return `<span class="th" style="--c:${f.c}">${img(f.id)}</span>`};
