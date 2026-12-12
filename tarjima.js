// ===== tarjima.js — barcha tillar shu yerda =====

// Yangi alifbo: faqat Ö ö, Ğ ğ, Ş ş, Ç ç oʻzgaradi
function yangiAlifbo(text){
  return String(text).split(/(<[^>]*>)/).map(part => {
    if(part.startsWith('<')) return part;               // teg va havolalarga tegmaydi
    return part
      .replace(/([Oo])[ʻ'‘`]/g, (m,c)=> c==='O' ? 'Ö' : 'ö')
      .replace(/([Gg])[ʻ'‘`]/g, (m,c)=> c==='G' ? 'Ğ' : 'ğ')
      .replace(/sh/gi, m => m[0]==='S' ? 'Ş' : 'ş')
      .replace(/ch/gi, m => m[0]==='C' ? 'Ç' : 'ç');
  }).join('');
}
const _deep = v => typeof v === 'string'
  ? yangiAlifbo(v)
  : Object.fromEntries(Object.entries(v).map(([k,x]) => [k, _deep(x)]));   // kalitlar oʻzgarmaydi

const I18N = {
 uz:{ tagline:'Kichik narsalarni toping, istalgan joyda', aboutTitle:'YÖldosh haqida', aboutDescription:'YÖldosh kundalik hayot uchun kerakli kichik joylarni xaritadan topishga yordam beradi.', howTitle:'Qanday foydalaniladi?', helpSearch:'Shahar yoki manzilni qidiruvga yozing va Enter bosing.', helpCategories:'Kategoriya yoki tayyor toʻplamni tanlab, kerakli joylarni xaritada koʻring.', helpLocation:'“Men” saqlangan joyga olib boradi; hali joy tanlanmagan boʻlsa, xaritani bosib belgilang. Belgini ustiga olib boring, oʻchirish tugmasi chiqadi.', helpAdd:'“Joy qoʻshish” uchun avval kategoriya tanlang, keyin xaritadagi joyni bosing.', helpShare:'“Ulashish” xaritaning joriy havolasini nusxalaydi.', aboutCredit:'Xarita maʼlumotlari OpenStreetMap hissadorlaridan olinadi.', close:'Yopish', search_ph:'Shahar yoki manzil qidiring…', search:'Qidirish',
  me:'Men', share:'Ulashish', add:'Joy qoʻshish', loc_t:'Belgilangan joyga borish yoki yangi joy tanlash', pickPoint:'Belgilamoqchi boʻlgan joyingizni xaritada bosing.', cancelPoint:'Belgilash bekor qilindi.', markedPoint:'Joy belgilandi.', deletePoint:'Joyni oʻchirish', savePointFailed:'Joy saqlanmadi. Brauzer xotirasiga ruxsatni tekshiring.', deletePointFailed:'Joyni oʻchirib boʻlmadi.', share_t:'Ushbu koʻrinishni ulashish', add_t:'Xaritaga oʻz joyingizni qoʻshing',
  presets:'Tayyor toʻplamlar', cats:'Kategoriyalar', status0:'Xaritani siljiting — nuqtalar avtomatik yuklanadi.',
  foot:'Xarita maʼlumotlari © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap hissadorlari</a> (ODbL). Nuqtalar OpenStreetMapʼda qanday belgilangan boʻlsa, shunday koʻrsatiladi. Xato yoki yetishmayotgan joy? <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">Xaritani tuzating</a>. Reklamasiz, hisobsiz, kuzatuvsiz.',
  cat:{toilets:'Hojatxona',water:'Ichimlik suvi',playground:'Oʻyin maydoni',cafe:'Kafe',fuel:'Yoqilgʻi quyish',charging:'Zaryad stansiyasi',parking:'Toʻxtash joyi',atm:'Bankomat',post:'Pochta qutisi',recycling:'Qayta ishlash',viewpoint:'Manzara nuqtasi',picnic:'Piknik joyi',mosque:'Masjid',bin:'Axlat qutisi',shelter:'Panohgoh',bench:'Skameyka',gym:'Ochiq sport maydoni',bank:'Bank',pharmacy:'Dorixona'},
  pre:{'Hammasi':'Hammasi','Toshkent yoʻli':'Toshkent yoʻli','Oila':'Oila','Yoʻl safari':'Yoʻl safari','Kemping':'Kemping','Tashqarida':'Tashqarida','Ibodat':'Ibodat','Yumushlar':'Yumushlar'},
  hidden:'"{0}" yashirildi.', pickOne:'Kamida bitta kategoriyani tanlang.', loading:'Yuklanmoqda: {0}…',
  partial:'{0} ta belgi (koʻrinib turgan hudud). Butun Toshkent yuklanmoqda…', done:'Toshkent boʻyicha {0} ta belgi. Xaritani siljitsangiz ham belgilar joyida turadi.', none:'Bu kategoriyada belgilar topilmadi.',
  failPart:'Butun Toshkentni yuklab boʻlmadi, faqat koʻrinib turgan hudud koʻrsatilmoqda.', failAll:'Nuqtalar serveriga ulanib boʻlmadi (internet yoki VPN tekshiring).', retry:'Tugmani oʻchirib-yoqib koʻring.',
  noStatic:'Kafe maʼlumoti joylar.js da yoʻq. yuklash.html ni ochib, joylar.js ni yangilang.',
  searching:'Qidirilmoqda…', addrFound:'Manzil topildi.', addrPopup:'Manzil', notFound:'Joy topilmadi.', searchFail:'Qidiruv ishlamadi.',
  noGeo:'Brauzer joylashuvni qoʻllamaydi.', geoDenied:'Joylashuvga ruxsat berilmadi.', copied:'Havola nusxalandi.', copyPrompt:'Havolani nusxalang:',
  mine:'mening joyim', del:'Oʻchirish', addrLoading:'Manzil aniqlanmoqda…', addrNone:'Manzil topilmadi', fee:'Toʻlov', yes:'bor', no:'yoʻq', wc:'Mos', wcNo:'Mos emas', route:'Yoʻnalish →',
  pickCat:'Avval kategoriyani tanlang.', clickAdd:'Xaritada joyni bosing — "{0}" qoʻshiladi.', nameQ:'{0} nomi (ixtiyoriy):', added:'Joy qoʻshildi.' },

 ru:{ tagline:'Находите мелочи, где угодно', aboutTitle:'О YÖldosh', aboutDescription:'YÖldosh помогает находить на карте полезные места для повседневной жизни.', howTitle:'Как пользоваться?', helpSearch:'Введите город или адрес в поиск и нажмите Enter.', helpCategories:'Выберите категорию или готовый набор, чтобы увидеть места на карте.', helpLocation:'«Я» ведёт к сохранённому месту; если его ещё нет, нажмите на карту, чтобы отметить. Наведите курсор на метку, чтобы удалить её.', helpAdd:'Чтобы добавить место, выберите категорию и нажмите на нужное место на карте.', helpShare:'«Поделиться» копирует ссылку на текущий вид карты.', aboutCredit:'Данные карты предоставлены участниками OpenStreetMap.', close:'Закрыть', search_ph:'Найдите город или адрес…', search:'Поиск',
  me:'Я', share:'Поделиться', add:'Добавить место', loc_t:'Перейти к отмеченному месту или выбрать новое', pickPoint:'Нажмите на карте, чтобы отметить место.', cancelPoint:'Выбор места отменён.', markedPoint:'Место отмечено.', deletePoint:'Удалить место', savePointFailed:'Не удалось сохранить место. Проверьте доступ к хранилищу браузера.', deletePointFailed:'Не удалось удалить место.', share_t:'Поделиться этим видом', add_t:'Добавьте своё место на карту',
  presets:'Готовые наборы', cats:'Категории', status0:'Двигайте карту — точки загрузятся автоматически.',
  foot:'Данные карты © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">участники OpenStreetMap</a> (ODbL). Точки показаны так, как отмечены в OpenStreetMap. Ошибка или нет места? <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">Исправьте карту</a>. Без рекламы, аккаунтов и слежки.',
  cat:{toilets:'Туалет',water:'Питьевая вода',playground:'Детская площадка',cafe:'Кафе',fuel:'АЗС',charging:'Зарядная станция',parking:'Парковка',atm:'Банкомат',post:'Почтовый ящик',recycling:'Переработка',viewpoint:'Смотровая точка',picnic:'Место для пикника',mosque:'Мечеть',bin:'Урна',shelter:'Навес',bench:'Скамейка',gym:'Спортплощадка',bank:'Банк',pharmacy:'Аптека'},
  pre:{'Hammasi':'Всё','Toshkent yoʻli':'Дорога по Ташкенту','Oila':'Семья','Yoʻl safari':'В пути','Kemping':'Кемпинг','Tashqarida':'На природе','Ibodat':'Молитва','Yumushlar':'Дела'},
  hidden:'«{0}» скрыто.', pickOne:'Выберите хотя бы одну категорию.', loading:'Загрузка: {0}…',
  partial:'{0} меток (видимая область). Загружается весь Ташкент…', done:'{0} меток по Ташкенту. Метки остаются на месте при движении карты.', none:'В этой категории меток не найдено.',
  failPart:'Не удалось загрузить весь Ташкент, показана только видимая область.', failAll:'Не удалось подключиться к серверу точек (проверьте интернет или VPN).', retry:'Попробуйте выключить и включить кнопку.',
  noStatic:'Данных о кафе нет в joylar.js. Откройте yuklash.html и обновите joylar.js.',
  searching:'Поиск…', addrFound:'Адрес найден.', addrPopup:'Адрес', notFound:'Место не найдено.', searchFail:'Поиск не сработал.',
  noGeo:'Браузер не поддерживает геолокацию.', geoDenied:'Доступ к местоположению не разрешён.', copied:'Ссылка скопирована.', copyPrompt:'Скопируйте ссылку:',
  mine:'моё место', del:'Удалить', addrLoading:'Определяется адрес…', addrNone:'Адрес не найден', fee:'Плата', yes:'есть', no:'нет', wc:'Доступно', wcNo:'Недоступно', route:'Маршрут →',
  pickCat:'Сначала выберите категорию.', clickAdd:'Нажмите на карте — добавится «{0}».', nameQ:'Название ({0}), необязательно:', added:'Место добавлено.' },

 en:{ tagline:'Find the little things, anywhere', aboutTitle:'About YÖldosh', aboutDescription:'YÖldosh helps you find useful everyday places on the map.', howTitle:'How to use it', helpSearch:'Enter a city or address in search and press Enter.', helpCategories:'Choose a category or preset to see places on the map.', helpLocation:'“Me” goes to your saved place; if none is set, click the map to mark one. Hover over the marker to delete it.', helpAdd:'To add a place, choose a category, then click the desired spot on the map.', helpShare:'“Share” copies a link to the current map view.', aboutCredit:'Map data is provided by OpenStreetMap contributors.', close:'Close', search_ph:'Search a city or address…', search:'Search',
  me:'Me', share:'Share', add:'Add place', loc_t:'Go to the marked place or choose a new one', pickPoint:'Click the map to mark a place.', cancelPoint:'Place selection cancelled.', markedPoint:'Place marked.', deletePoint:'Delete place', savePointFailed:'Place could not be saved. Check browser storage permissions.', deletePointFailed:'Place could not be deleted.', share_t:'Share this view', add_t:'Add your own place to the map',
  presets:'Ready-made sets', cats:'Categories', status0:'Move the map — points load automatically.',
  foot:'Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> (ODbL). Points are shown as tagged in OpenStreetMap. Mistake or missing place? <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">Fix the map</a>. No ads, no accounts, no tracking.',
  cat:{toilets:'Toilets',water:'Drinking water',playground:'Playground',cafe:'Café',fuel:'Fuel station',charging:'Charging station',parking:'Parking',atm:'ATM',post:'Post box',recycling:'Recycling',viewpoint:'Viewpoint',picnic:'Picnic site',mosque:'Mosque',bin:'Waste bin',shelter:'Shelter',bench:'Bench',gym:'Outdoor gym',bank:'Bank',pharmacy:'Pharmacy'},
  pre:{'Hammasi':'All','Toshkent yoʻli':'Tashkent route','Oila':'Family','Yoʻl safari':'Road trip','Kemping':'Camping','Tashqarida':'Outdoors','Ibodat':'Worship','Yumushlar':'Errands'},
  hidden:'"{0}" hidden.', pickOne:'Select at least one category.', loading:'Loading: {0}…',
  partial:'{0} markers (visible area). Loading all of Tashkent…', done:'{0} markers across Tashkent. Markers stay in place when you move the map.', none:'No markers found in this category.',
  failPart:'Could not load all of Tashkent, showing the visible area only.', failAll:'Could not reach the points server (check internet or VPN).', retry:'Try toggling the button off and on.',
  noStatic:'No café data in joylar.js. Open yuklash.html and regenerate joylar.js.',
  searching:'Searching…', addrFound:'Address found.', addrPopup:'Address', notFound:'Place not found.', searchFail:'Search failed.',
  noGeo:'Your browser does not support geolocation.', geoDenied:'Location permission denied.', copied:'Link copied.', copyPrompt:'Copy the link:',
  mine:'my place', del:'Delete', addrLoading:'Finding address…', addrNone:'Address not found', fee:'Fee', yes:'yes', no:'no', wc:'Accessible', wcNo:'Not accessible', route:'Directions →',
  pickCat:'Select a category first.', clickAdd:'Click on the map — "{0}" will be added.', nameQ:'{0} name (optional):', added:'Place added.' }
};

// Özbekça (Yangi) — oʻzbekcha matndan avtomatik: oʻ→ö, gʻ→ğ, sh→ş, ch→ç
I18N.tr = _deep(I18N.uz);

// ===== Joriy til va yordamchilar =====
let LANG = new URLSearchParams(location.search).get('lang') || localStorage.getItem('yoldosh_lang') || 'uz';
if(!I18N[LANG]) LANG = 'uz';
const T = (k,...a)=>{ let s = I18N[LANG][k] ?? I18N.uz[k] ?? k; a.forEach((v,i)=>s = s.replace('{'+i+'}',v)); return s; };
const catName = k => I18N[LANG].cat[k];




// ===== Til almashtirgich =====
function applyLang(){
  document.documentElement.lang = LANG === 'tr' ? 'uz' : LANG;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    if(el.id === 'status') return;              // holat matniga tegmaymiz
    el.textContent = T(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el=>el.placeholder = T(el.dataset.i18nPh));
  document.querySelectorAll('[data-i18n-title]').forEach(el=>{
    el.dataset.tooltip = T(el.dataset.i18nTitle);
    el.removeAttribute('title');
  });
  const foot = document.getElementById('foot'); if(foot) foot.innerHTML = T('foot');
  document.querySelectorAll('#langMenu li').forEach(li=>li.classList.toggle('on', li.dataset.lang === LANG));
  try{
    renderChips();
    if(Object.keys(store).length) updateStatus();
  }catch(e){ console.warn(e); }
}

function setMenu(open){
  const menu = document.getElementById('langMenu'), box = document.getElementById('lang'), btn = document.getElementById('langBtn');
  if(!menu) return;
  menu.hidden = !open;
  box.classList.toggle('open', open);
  btn.setAttribute('aria-expanded', open);
}

document.addEventListener('click', e=>{
  const menu = document.getElementById('langMenu');
  if(e.target.closest('#langBtn')){ setMenu(menu.hidden); return; }
  const item = e.target.closest('#langMenu li');
  if(item){
    LANG = item.dataset.lang;
    try{ localStorage.setItem('yoldosh_lang', LANG); }catch{}
    applyLang(); setMenu(false);
    return;
  }
  setMenu(false);                                  // boshqa joy bosilsa menyu yopiladi
});

applyLang();