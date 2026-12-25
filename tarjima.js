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
 uz:{ tagline:'Kichik, lekin kerakli joylar bitta xaritada', aboutTitle:'YÖldosh haqida', aboutDescription:'YÖldosh kundalik hayot uchun kerakli kichik joylarni xaritadan topishga yordam beradi.', howTitle:'Qanday foydalaniladi?', helpSearch:'Shahar yoki manzilni qidiruvga yozing va Enter bosing.', helpCategories:'Kategoriya yoki tayyor toʻplamni tanlab, kerakli joylarni xaritada koʻring.', helpLocation:'“Men” tugmasini bosing va brauzerda joylashuvga ruxsat bering — xarita hozirgi joylashuvingizni ko‘rsatadi.', helpAdd:'“Joy qoʻshish” uchun avval kategoriya tanlang, keyin xaritadagi joyni bosing.', helpShare:'“Ulashish” xaritaning joriy havolasini nusxalaydi.', aboutCredit:'Xarita maʼlumotlari OpenStreetMap hissadorlari va Geoapify’dan olinadi.', telegramChannel:'Telegram kanalimiz', close:'Yopish', search_ph:'Shahar yoki manzil qidiring…', search:'Qidirish',
  me:'Men', share:'Ulashish', add:'Joy qoʻshish', loc_t:'Hozirgi geolokatsiyani yoqish', pickPoint:'Belgilamoqchi boʻlgan joyingizni xaritada bosing.', cancelPoint:'Belgilash bekor qilindi.', markedPoint:'Joy belgilandi.', deletePoint:'Joyni oʻchirish', savePointFailed:'Joy saqlanmadi. Brauzer xotirasiga ruxsatni tekshiring.', deletePointFailed:'Joyni oʻchirib boʻlmadi.', share_t:'Ushbu koʻrinishni ulashish', add_t:'Xaritaga oʻz joyingizni qoʻshing',
  presets:'Tayyor toʻplamlar', cats:'Kategoriyalar', status0:'Xaritani siljiting — nuqtalar avtomatik yuklanadi.',
  profileTitle:'Profil', profileDescription:'Ism, familiya va profil rasmini kiriting. Maʼlumotlar faqat shu qurilmada saqlanadi.', profileGoogleSignInCount:'Jami Google kirishlari', profilePhoto:'Profil rasmi tanlash', profileAvatar:'Avatardan tanlash', firstName:'Ism', lastName:'Familiya', profileGoogleLogin:'Google bilan kirish', profileGoogleSigningIn:'Google hisobiga ulanmoqda…', profileGoogleSignedIn:'Google hisobiga kirdingiz.', profileGoogleFailed:'Google orqali kirib boʻlmadi. Qayta urinib koʻring.', profileGoogleDomain:'Sayt domenini Firebase ruxsat etilgan domenlariga va Google OAuth ruxsat etilgan JavaScript origins roʻyxatiga qoʻshing. Sayt HTTPS’da ochilishi kerak.', profileGooglePromptUnavailable:'One Tap oynasi ochilmadi. Pastdagi Google tugmasi orqali kirib koʻring.', profileGoogleInvalidKey:'Firebase API kaliti notoʻgʻri. Web app sozlamasidagi apiKey ni tekshiring.', profileGoogleProviderDisabled:'Firebase’da Google orqali kirish yoqilmagan.', profileGoogleUnavailable:'Google kirish xizmati ulanmagan. Internetni tekshirib, sahifani qayta yuklang.', profileGoogleNameMissing:'Google profilidan ism olinmadi. Ism va familiyani qoʻlda kiriting.', profileGoogleSignOutFailed:'Google hisobidan chiqib boʻlmadi.', saveProfile:'Saqlash', exitProfile:'Chiqish', profileSaving:'Saqlanmoqda…', profileSaved:'Profil shu qurilmada saqlandi.', profileCleared:'Profil maʼlumotlari oʻchirildi.', profileNameRequired:'Ism va familiyani kiriting.', profilePhotoType:'JPG, PNG yoki WebP formatidagi rasm tanlang.', profilePhotoSize:'Rasm hajmi 5 MB dan kichik boʻlishi kerak.', profilePhotoRead:'Rasmni oʻqib boʻlmadi.', profilePhotoPrepare:'Rasmni tayyorlab boʻlmadi.', profilePhotoWait:'Rasm tayyor boʻlishini kuting.', profileStorageFull:'Brauzer xotirasi toʻlib qolgan. Kichikroq rasm tanlang.', profileSaveFailed:'Profilni saqlab boʻlmadi.',
  foot:'Xarita maʼlumotlari © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap hissadorlari</a> (ODbL). Kafe, notarius va zaryad stansiyalari maʼlumotlari <a href="https://www.geoapify.com/" target="_blank" rel="noopener">Geoapify</a> orqali olinadi. Xato yoki yetishmayotgan joy? <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">Xaritani tuzating</a>. Reklamasiz, hisobsiz, kuzatuvsiz.',
  cat:{toilets:'Hojatxona',water:'Ichimlik suvi',playground:'Oʻyin maydoni',cafe:'Kafe',fuel:'Yoqilgʻi quyish',charging:'Zaryad stansiyasi',parking:'Toʻxtash joyi',post:'Pochta qutisi',recycling:'Qayta ishlash',viewpoint:'Manzara nuqtasi',picnic:'Piknik joyi',mosque:'Masjid',bin:'Axlat qutisi',shelter:'Panohgoh',bench:'Skameyka',gym:'Ochiq sport maydoni',bank:'Bank',pharmacy:'Dorixona',notary:'Notarius'},
  pre:{'Hammasi':'Hammasi','Toshkent yoʻli':'Toshkent yoʻli','Oila':'Oila','Yoʻl safari':'Yoʻl safari','Kemping':'Kemping','Tashqarida':'Tashqarida','Ibodat':'Ibodat','Yumushlar':'Yumushlar'},
  hidden:'"{0}" yashirildi.', pickOne:'Kamida bitta kategoriyani tanlang.', loading:'Yuklanmoqda: {0}…',
  partial:'{0} ta belgi (koʻrinib turgan hudud). Butun Toshkent yuklanmoqda…', done:'Toshkent boʻyicha {0} ta belgi. Xaritani siljitsangiz ham belgilar joyida turadi.', none:'Bu kategoriyada belgilar topilmadi.', categoryFail:'Yuklab boʻlmadi: {0}. Server vaqtincha ishlamayotgan boʻlishi mumkin.',
  failPart:'Butun Toshkentni yuklab boʻlmadi, faqat koʻrinib turgan hudud koʻrsatilmoqda.', failAll:'Nuqtalar serveriga ulanib boʻlmadi (internet yoki VPN tekshiring).', retry:'Tugmani oʻchirib-yoqib koʻring.',
  noStatic:'Kafe maʼlumoti joylar.js da yoʻq. yuklash.html ni ochib, joylar.js ni yangilang.',
  categoryIssuesTitle:'Kategoriyalar holati', categoryIssuesEmpty:'Hozircha muammo aniqlanmadi. Kategoriya tanlanganda tekshiriladi.',
  categoryMissingStatic:'{0}: statik maʼlumot joylar.js da yoʻq.', categoryNoResults:'{0}: OSM da joy topilmadi.', categoryFetchFailed:'{0}: serverdan maʼlumot olinmadi.',
  searching:'Qidirilmoqda…', addrFound:'Manzil topildi.', addrPopup:'Manzil', notFound:'Joy topilmadi.', searchFail:'Qidiruv ishlamadi.',
  noGeo:'Brauzer joylashuvni qoʻllamaydi.', noGeoHelp:'Bu brauzer joylashuvni qoʻllamaydi.', geoDenied:'Joylashuvga ruxsat berilmadi.', geoDeniedHelp:'Brauzer sozlamalarida sayt uchun joylashuv ruxsatini yoqing.', locationRequestHelp:'Soʻrov chiqqanda brauzerda joylashuvga ruxsat bering.', locationUnavailable:'Telefon joylashuvi aniqlanmadi.', locationUnavailableHelp:'Tezkor sozlamalardan GPS/joylashuvni yoqing. Kuzatuv davom etadi va xarita joylashuvingizni avtomatik koʻrsatadi.', locationTimeout:'Joylashuvni aniqlash vaqti tugadi.', locationTimeoutHelp:'GPS/joylashuvni yoqing yoki signalni tekshiring. Kuzatuv davom etadi va xarita oʻzi yangilanadi.', gpsStopped:'Joylashuv kuzatuvi oʻchirildi.', copied:'Havola nusxalandi.', copyPrompt:'Havolani nusxalang:',
  mine:'mening joyim', del:'Oʻchirish', addrLoading:'Manzil aniqlanmoqda…', addrNone:'Manzil topilmadi', fee:'Toʻlov', yes:'bor', no:'yoʻq', wc:'Mos', wcNo:'Mos emas', route:'Yoʻnalish →',
  pickCat:'Avval kategoriyani tanlang.', clickAdd:'Xaritada joyni bosing — "{0}" qoʻshiladi.', nameQ:'{0} nomi (ixtiyoriy):', added:'Joy qoʻshildi.' },

 ru:{ tagline:'Находите мелочи, где угодно', aboutTitle:'О YÖldosh', aboutDescription:'YÖldosh помогает находить на карте полезные места для повседневной жизни.', howTitle:'Как пользоваться?', helpSearch:'Введите город или адрес в поиск и нажмите Enter.', helpCategories:'Выберите категорию или готовый набор, чтобы увидеть места на карте.', helpLocation:'Нажмите «Я» и разрешите браузеру доступ к геолокации — карта покажет ваше текущее местоположение.', helpAdd:'Чтобы добавить место, выберите категорию и нажмите на нужное место на карте.', helpShare:'«Поделиться» копирует ссылку на текущий вид карты.', aboutCredit:'Данные карты предоставлены участниками OpenStreetMap и Geoapify.', telegramChannel:'Наш Telegram-канал', close:'Закрыть', search_ph:'Найдите город или адрес…', search:'Поиск',
  me:'Я', share:'Поделиться', add:'Добавить место', loc_t:'Включить текущее местоположение', pickPoint:'Нажмите на карте, чтобы отметить место.', cancelPoint:'Выбор места отменён.', markedPoint:'Место отмечено.', deletePoint:'Удалить место', savePointFailed:'Не удалось сохранить место. Проверьте доступ к хранилищу браузера.', deletePointFailed:'Не удалось удалить место.', share_t:'Поделиться этим видом', add_t:'Добавьте своё место на карту',
  presets:'Готовые наборы', cats:'Категории', status0:'Двигайте карту — точки загрузятся автоматически.',
  profileTitle:'Профиль', profileDescription:'Укажите имя, фамилию и фото профиля. Данные хранятся только на этом устройстве.', profileGoogleSignInCount:'Всего входов через Google', profilePhoto:'Выбрать фото профиля', profileAvatar:'Выбрать аватар', firstName:'Имя', lastName:'Фамилия', profileGoogleLogin:'Войти через Google', profileGoogleSigningIn:'Выполняется вход через Google…', profileGoogleSignedIn:'Вы вошли через Google.', profileGoogleFailed:'Не удалось войти через Google. Попробуйте ещё раз.', profileGoogleDomain:'Добавьте домен сайта в список разрешённых доменов Firebase и JavaScript origins в Google OAuth. Сайт должен открываться по HTTPS.', profileGooglePromptUnavailable:'Окно One Tap не открылось. Попробуйте войти через кнопку Google ниже.', profileGoogleInvalidKey:'Неверный API-ключ Firebase. Проверьте apiKey в настройках веб-приложения.', profileGoogleProviderDisabled:'Вход через Google не включён в Firebase.', profileGoogleUnavailable:'Сервис входа Google недоступен. Проверьте интернет и перезагрузите страницу.', profileGoogleNameMissing:'Не удалось получить имя из профиля Google. Введите имя и фамилию вручную.', profileGoogleSignOutFailed:'Не удалось выйти из аккаунта Google.', saveProfile:'Сохранить', exitProfile:'Удалить профиль', profileSaving:'Сохранение…', profileSaved:'Профиль сохранён на этом устройстве.', profileCleared:'Данные профиля удалены.', profileNameRequired:'Укажите имя и фамилию.', profilePhotoType:'Выберите изображение в формате JPG, PNG или WebP.', profilePhotoSize:'Размер изображения должен быть меньше 5 МБ.', profilePhotoRead:'Не удалось прочитать изображение.', profilePhotoPrepare:'Не удалось обработать изображение.', profilePhotoWait:'Дождитесь обработки изображения.', profileStorageFull:'Хранилище браузера заполнено. Выберите изображение поменьше.', profileSaveFailed:'Не удалось сохранить профиль.',
  foot:'Данные карты © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">участники OpenStreetMap</a> (ODbL). Данные кафе, нотариусов и зарядных станций предоставляются через <a href="https://www.geoapify.com/" target="_blank" rel="noopener">Geoapify</a>. Ошибка или нет места? <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">Исправьте карту</a>. Без рекламы, аккаунтов и слежки.',
  cat:{toilets:'Туалет',water:'Питьевая вода',playground:'Детская площадка',cafe:'Кафе',fuel:'АЗС',charging:'Зарядная станция',parking:'Парковка',post:'Почтовый ящик',recycling:'Переработка',viewpoint:'Смотровая точка',picnic:'Место для пикника',mosque:'Мечеть',bin:'Урна',shelter:'Навес',bench:'Скамейка',gym:'Спортплощадка',bank:'Банк',pharmacy:'Аптека',notary:'Нотариус'},
  pre:{'Hammasi':'Всё','Toshkent yoʻli':'Дорога по Ташкенту','Oila':'Семья','Yoʻl safari':'В пути','Kemping':'Кемпинг','Tashqarida':'На природе','Ibodat':'Молитва','Yumushlar':'Дела'},
  hidden:'«{0}» скрыто.', pickOne:'Выберите хотя бы одну категорию.', loading:'Загрузка: {0}…',
  partial:'{0} меток (видимая область). Загружается весь Ташкент…', done:'{0} меток по Ташкенту. Метки остаются на месте при движении карты.', none:'В этой категории меток не найдено.', categoryFail:'Не удалось загрузить: {0}. Возможно, сервер временно недоступен.',
  failPart:'Не удалось загрузить весь Ташкент, показана только видимая область.', failAll:'Не удалось подключиться к серверу точек (проверьте интернет или VPN).', retry:'Попробуйте выключить и включить кнопку.',
  noStatic:'Данных о кафе нет в joylar.js. Откройте yuklash.html и обновите joylar.js.',
  categoryIssuesTitle:'Состояние категорий', categoryIssuesEmpty:'Проблем пока нет. Категории проверяются при выборе.',
  categoryMissingStatic:'{0}: в joylar.js нет статических данных.', categoryNoResults:'{0}: в OSM места не найдены.', categoryFetchFailed:'{0}: не удалось получить данные с сервера.',
  searching:'Поиск…', addrFound:'Адрес найден.', addrPopup:'Адрес', notFound:'Место не найдено.', searchFail:'Поиск не сработал.',
  noGeo:'Браузер не поддерживает геолокацию.', noGeoHelp:'Этот браузер не поддерживает геолокацию.', geoDenied:'Доступ к местоположению не разрешён.', geoDeniedHelp:'Разрешите сайту доступ к геолокации в настройках браузера.', locationRequestHelp:'Разрешите доступ к местоположению в запросе браузера.', locationUnavailable:'Не удалось определить местоположение телефона.', locationUnavailableHelp:'Включите геолокацию в быстрых настройках телефона. Отслеживание продолжится, и карта автоматически покажет ваше местоположение.', locationTimeout:'Не удалось определить местоположение вовремя.', locationTimeoutHelp:'Включите геолокацию или проверьте сигнал. Отслеживание продолжится, и карта обновится автоматически.', gpsStopped:'Отслеживание местоположения отключено.', copied:'Ссылка скопирована.', copyPrompt:'Скопируйте ссылку:',
  mine:'моё место', del:'Удалить', addrLoading:'Определяется адрес…', addrNone:'Адрес не найден', fee:'Плата', yes:'есть', no:'нет', wc:'Доступно', wcNo:'Недоступно', route:'Маршрут →',
  pickCat:'Сначала выберите категорию.', clickAdd:'Нажмите на карте — добавится «{0}».', nameQ:'Название ({0}), необязательно:', added:'Место добавлено.' },

 en:{ tagline:'Find the little things, anywhere', aboutTitle:'About YÖldosh', aboutDescription:'YÖldosh helps you find useful everyday places on the map.', howTitle:'How to use it', helpSearch:'Enter a city or address in search and press Enter.', helpCategories:'Choose a category or preset to see places on the map.', helpLocation:'Press “Me” and allow location access in your browser — the map will show your current location.', helpAdd:'To add a place, choose a category, then click the desired spot on the map.', helpShare:'“Share” copies a link to the current map view.', aboutCredit:'Map data is provided by OpenStreetMap contributors and Geoapify.', telegramChannel:'Our Telegram channel', close:'Close', search_ph:'Search a city or address…', search:'Search',
  me:'Me', share:'Share', add:'Add place', loc_t:'Enable current geolocation', pickPoint:'Click the map to mark a place.', cancelPoint:'Place selection cancelled.', markedPoint:'Place marked.', deletePoint:'Delete place', savePointFailed:'Place could not be saved. Check browser storage permissions.', deletePointFailed:'Place could not be deleted.', share_t:'Share this view', add_t:'Add your own place to the map',
  presets:'Ready-made sets', cats:'Categories', status0:'Move the map — points load automatically.',
  profileTitle:'Profile', profileDescription:'Enter your first name, last name, and profile photo. Your data stays on this device only.', profileGoogleSignInCount:'Total Google sign-ins', profilePhoto:'Choose profile photo', profileAvatar:'Choose an avatar', firstName:'First name', lastName:'Last name', profileGoogleLogin:'Sign in with Google', profileGoogleSigningIn:'Signing in with Google…', profileGoogleSignedIn:'Signed in with Google.', profileGoogleFailed:'Could not sign in with Google. Try again.', profileGoogleDomain:'Add the site domain to Firebase Authorized domains and Google OAuth Authorized JavaScript origins. The site must use HTTPS.', profileGooglePromptUnavailable:'One Tap did not appear. Try the Google sign-in button below.', profileGoogleInvalidKey:'Firebase API key is invalid. Check apiKey in your Firebase web app settings.', profileGoogleProviderDisabled:'Google sign-in is not enabled in Firebase.', profileGoogleUnavailable:'Google sign-in is unavailable. Check your internet connection and reload the page.', profileGoogleNameMissing:'Could not get a name from the Google profile. Enter your name manually.', profileGoogleSignOutFailed:'Could not sign out of the Google account.', saveProfile:'Save', exitProfile:'Remove profile', profileSaving:'Saving…', profileSaved:'Profile saved on this device.', profileCleared:'Profile data removed.', profileNameRequired:'Enter your first and last name.', profilePhotoType:'Choose a JPG, PNG, or WebP image.', profilePhotoSize:'Image must be smaller than 5 MB.', profilePhotoRead:'Could not read the image.', profilePhotoPrepare:'Could not process the image.', profilePhotoWait:'Wait for the image to finish processing.', profileStorageFull:'Browser storage is full. Choose a smaller image.', profileSaveFailed:'Could not save the profile.',
  foot:'Map data © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap contributors</a> (ODbL). Cafe, notary, and charging station data are provided via <a href="https://www.geoapify.com/" target="_blank" rel="noopener">Geoapify</a>. Mistake or missing place? <a href="https://www.openstreetmap.org/fixthemap" target="_blank" rel="noopener">Fix the map</a>. No ads, no accounts, no tracking.',
  cat:{toilets:'Toilets',water:'Drinking water',playground:'Playground',cafe:'Café',fuel:'Fuel station',charging:'Charging station',parking:'Parking',post:'Post box',recycling:'Recycling',viewpoint:'Viewpoint',picnic:'Picnic site',mosque:'Mosque',bin:'Waste bin',shelter:'Shelter',bench:'Bench',gym:'Outdoor gym',bank:'Bank',pharmacy:'Pharmacy',notary:'Notary'},
  pre:{'Hammasi':'All','Toshkent yoʻli':'Tashkent route','Oila':'Family','Yoʻl safari':'Road trip','Kemping':'Camping','Tashqarida':'Outdoors','Ibodat':'Worship','Yumushlar':'Errands'},
  hidden:'"{0}" hidden.', pickOne:'Select at least one category.', loading:'Loading: {0}…',
  partial:'{0} markers (visible area). Loading all of Tashkent…', done:'{0} markers across Tashkent. Markers stay in place when you move the map.', none:'No markers found in this category.', categoryFail:'Could not load: {0}. The data server may be temporarily unavailable.',
  failPart:'Could not load all of Tashkent, showing the visible area only.', failAll:'Could not reach the points server (check internet or VPN).', retry:'Try toggling the button off and on.',
  noStatic:'No café data in joylar.js. Open yuklash.html and regenerate joylar.js.',
  categoryIssuesTitle:'Category status', categoryIssuesEmpty:'No issues found yet. Categories are checked when selected.',
  categoryMissingStatic:'{0}: static data is missing from joylar.js.', categoryNoResults:'{0}: no places found in OSM.', categoryFetchFailed:'{0}: could not fetch data from the server.',
  searching:'Searching…', addrFound:'Address found.', addrPopup:'Address', notFound:'Place not found.', searchFail:'Search failed.',
  noGeo:'Your browser does not support geolocation.', noGeoHelp:'This browser does not support geolocation.', geoDenied:'Location permission denied.', geoDeniedHelp:'Allow location access for this site in your browser settings.', locationRequestHelp:'Allow location access when your browser asks.', locationUnavailable:'Phone location is unavailable.', locationUnavailableHelp:'Turn on Location/GPS in your phone’s quick settings. Tracking will continue and the map will show your location automatically.', locationTimeout:'Location could not be found in time.', locationTimeoutHelp:'Turn on Location/GPS or check the signal. Tracking will continue and the map will update automatically.', gpsStopped:'Location tracking stopped.', copied:'Link copied.', copyPrompt:'Copy the link:',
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
  if(typeof window.applySettingsLanguage==='function') window.applySettingsLanguage(LANG);
  document.querySelectorAll('#langMenu li').forEach(li=>li.classList.toggle('on', li.dataset.lang === LANG));
  try{
    if(typeof renderChips === 'function') renderChips();
    if(typeof store !== 'undefined' && typeof updateStatus === 'function' && Object.keys(store).length) updateStatus();
  }catch(e){ console.warn('Til elementlarini yangilab bo‘lmadi.', e); }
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
    const oldLang = LANG;
    LANG = item.dataset.lang;
    try{ localStorage.setItem('yoldosh_lang', LANG); }catch{}
    if(LANG !== oldLang){
      setMenu(false);
      location.reload();
    }else{
      applyLang(); setMenu(false);
    }
    return;
  }
  setMenu(false);                                  // boshqa joy bosilsa menyu yopiladi
});
