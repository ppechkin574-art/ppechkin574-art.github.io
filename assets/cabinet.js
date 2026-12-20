/* Кабинет блогера daiynbol.kz/cabinet/ — без сборки, как весь сайт.
   Вход тем же номером и паролем, что в приложении (POST /auth/login). Заголовок
   X-Device-Id НЕ отправляем: иначе вход на сайте выкинул бы блогера из приложения
   (ENT-backend src/auth/active_session.py). Токен доступа — только в памяти,
   refresh-токен — в localStorage. Режим ?mock=1 — данные из cabinet-mock.js
   для проверки вёрстки без сервера. */
(function () {
  'use strict';

  var LANG = document.documentElement.lang === 'kk' ? 'kk' : 'ru';
  var API = (document.querySelector('meta[name="api-base"]') || {}).content || 'https://api.daiynbol.kz';
  var SITE = 'https://daiynbol.kz';
  var SUPPORT = 'https://t.me/aima_support1';
  var OFFER = LANG === 'kk' ? '/blogger-offer-kk.html' : '/blogger-offer.html';
  var RT_KEY = 'blogger_rt';
  var MOCK = /[?&]mock=1/.test(location.search);

  // ─── тексты ───────────────────────────────────────────────────────────
  var T = {
    ru: {
      cabinet: 'Кабинет блогера', forBloggers: 'Для блогеров',
      loginSub: 'Войдите тем же номером и паролем, что в приложении Daiyn Bol',
      phone: 'Номер телефона', password: 'Пароль', login: 'Войти',
      forgot: 'Забыли пароль?', noAccount: 'Нет аккаунта?', register: 'Зарегистрироваться',
      steps: [['Войдите', 'по номеру телефона и придумайте промокод'], ['Поделитесь', 'кодом и ссылкой с подписчиками'], ['Получайте 50\u00a0%', 'с первой оплаты каждого подписчика']],
      regTitle: 'Регистрация', regSub: 'Код подтверждения пришлём по SMS на этот номер',
      sendCode: 'Получить код', codeLabel: 'Код из SMS', sentManual: 'Пришлём SMS с кодом в течение дня. Страницу можно закрыть — заявку запомним', noCodeYet: 'Код не пришёл за сутки?', askSupport: 'Напишите в поддержку', otherPhone: 'Другой номер',
      next: 'Далее', yourName: 'Ваше имя', newPass: 'Придумайте пароль', passHelp: '8–24 знака, латинские буквы и цифры', createAccount: 'Создать аккаунт',
      resetTitle: 'Восстановление пароля', newPassword: 'Новый пароль', savePassword: 'Сохранить пароль', backLogin: 'Вернуться ко входу',
      acceptSub: 'Примите условия партнёрской программы, чтобы открыть кабинет', openCabinet: 'Открыть кабинет', otherAccount: 'Войти с другим номером',
      acceptUpdatedSub: 'Условия программы обновились. Примите новые условия, чтобы открыть кабинет',
      resetNote: 'После смены пароля приложение попросит войти заново.',
      oauthHint: 'Входите в приложение через Google или Apple? Зарегистрируйтесь здесь по номеру телефона.',
      paused: '<b>Программа на паузе:</b> подписчики пока не получают дни по промокоду.',
      cabinetNo: function (n) { return 'Кабинет №' + n; },
      noCode: 'Промокод ещё не придуман', makeCode: 'Придумать промокод', makeCodeSub: 'Придумайте код — подписчики будут вводить его в приложении',
      saveCode: 'Сохранить промокод', codeHelp: 'Латинские буквы и цифры, от 4 до 16 знаков',
      codeFree: '✓ Свободен', codeTaken: 'Такой промокод уже занят', codeInvalid: 'Только латинские буквы и цифры, от 4 до 16 знаков', codeReserved: 'Этот промокод нельзя занять',
      codeOnce: 'Промокод у вас будет один. Сменить его самостоятельно нельзя — только через поддержку.',
      giftTitle: function (d) { return 'Подписчик получит +' + d + ' ' + days(d) + ' бесплатно'; },
      giftSub: function (n) { return 'Вместе с пробной неделей — ' + n + ' ' + days(n) + '. Только для новых пользователей.'; },
      accept: function (link) { return 'Принимаю ' + link; }, acceptLink: 'условия партнёрской программы',
      nav: { overview: 'Обзор', code: 'Мой промокод', money: 'Доход' }, logout: 'Выйти',
      periods: { '7d': '7 дней', '30d': '30 дней', all: 'Всё время' },
      earnedFor: { '7d': 'Заработано за 7 дней', '30d': 'Заработано за 30 дней', all: 'Заработано за всё время' },
      pending: 'Ожидает', toPay: function (d) { return 'К выплате ' + d; },
      visits: 'Перешли по ссылке', redeemed: 'Ввели промокод', purchased: 'Купили подписку', conversion: 'Конверсия в покупку',
      vsPrev: { '7d': 'к прошлым 7 дням', '30d': 'к прошлым 30 дням' },
      purchasedHint: 'из тех, кто ввёл ваш промокод', convHint: function (v) { return 'из тех, кто ввёл код · ' + v + ' от переходов'; },
      pathTitle: 'Путь подписчика', pathSub: 'Сколько людей дошло до каждого шага',
      path: [['Перешли по ссылке', 'открыли страницу'], ['Ввели промокод', 'в приложении'], ['Купили подписку', 'первая оплата']], ofPrev: 'от шага выше',
      dailyTitle: 'Ввели промокод по дням', dailySub: 'Наведите на столбик', dailyTip: 'ввели код',
      tariffsTitle: 'Что купили', thTariff: 'Тариф', thBought: 'Купили', thEarned: 'Заработано', noPurchases: 'Покупок за этот период пока нет.',
      tariff: { 7: '1 неделя', 30: '1 месяц', 90: '3 месяца', 180: '6 месяцев' }, tariffOther: 'Подписка', pendingPrice: 'уточняется',
      codeTitle: 'Мой промокод', codeSub: 'Поделитесь кодом или ссылкой с подписчиками', codeLbl: 'Промокод',
      copyLink: 'Копировать ссылку', copyCode: 'Копировать код', copied: 'Скопировано',
      giftCodeTitle: function (d) { return '+' + d + ' ' + days(d) + ' бесплатно для подписчика'; },
      giftCodeSub: function (n) { return 'Вместе с пробной неделей — ' + n + ' ' + days(n); },
      ruleNew: 'Для новых пользователей', ruleShare: 'Вы получаете 50\u00a0% с первой оплаты подписчика',
      changeCode: function (n) { return 'Сменить промокод можно через поддержку — назовите номер кабинета\u00a0№' + n; }, writeSupport: 'Написать в поддержку', allTime: 'За всё время',
      moneyTitle: 'Доход и выплаты', moneySub: '50\u00a0% с первой оплаты подписчиков, которые ввели ваш промокод',
      bannerReq: function (sum, d) { return '<b>Укажите реквизиты</b>, чтобы получить ' + sum + ' ' + d + '. Без них деньги копятся.'; },
      bannerBtn: 'Указать реквизиты', pendingHint: 'станет доступно через 30 дней после оплаты', paidTotal: 'Уже выплачено',
      paymentsTitle: 'Оплаты подписчиков', thDate: 'Дата', thSub: 'Подписчик', thIncome: 'Ваш доход', thStatus: 'Статус',
      subscriberNo: function (n) { return 'Подписчик №' + n; },
      status: { pending: function (d) { return 'Ожидает до ' + d; }, available: function () { return 'К выплате'; }, paid: function (d) { return 'Выплачено ' + d; }, reversed: function () { return 'Возврат'; } },
      noPayments: 'Оплат пока нет. Они появятся, когда подписчики купят подписку.',
      howTitle: 'Как платим', howText: 'Раз в 2 недели, от 5 000 ₸. ИП получает всю сумму, физлицо — за вычетом налогов, которые мы платим за вас.',
      reqTitle: 'Реквизиты', reqNone: 'Не указаны.', reqType: { ip: 'ИП', person: 'Физлицо' },
      taxId: { ip: 'БИН или ИИН', person: 'ИИН' }, holder: { ip: 'Название ИП', person: 'ФИО' }, iban: 'IBAN',
      save: 'Сохранить', edit: 'Изменить', specify: 'Указать', cancel: 'Отмена', reqSaved: 'Реквизиты сохранены',
      reqPassword: 'Пароль от кабинета', reqPasswordHelp: 'Нужен, чтобы реквизиты не сменил посторонний. О смене придёт уведомление в приложение.',
      codePending: 'На проверке — обычно до суток', codePendingNote: 'Промокод начнёт действовать после проверки. Делиться им можно сразу после одобрения.',
      codeRejected: function (c) { return 'Промокод ' + c + ' отклонён. Придумайте другой.'; },
      blockedTitle: 'Кабинет заблокирован', blockedText: 'Напишите в поддержку, чтобы узнать подробности.',
      loading: 'Загружаем…',
      err: {
        network: 'Нет связи. Проверьте интернет и попробуйте ещё раз', generic: 'Что-то пошло не так. Попробуйте ещё раз',
        login: 'Неверный номер или пароль', tooMany: 'Слишком много попыток. Попробуйте позже', locked: 'Слишком много неверных попыток. Подождите минуту и попробуйте ещё раз', phone: 'Введите номер телефона Казахстана',
        badCode: 'Неверный код', codeBurned: 'Код введён неверно три раза и больше не действует. Запросите новый код', phoneTaken: 'Этот номер уже зарегистрирован — войдите с ним', password: 'Пароль: 8–24 знака, латинские буквы и цифры', name: 'Имя: от 2 до 20 знаков',
        code_taken: 'Такой промокод уже занят', code_invalid: 'Только латинские буквы и цифры, от 4 до 16 знаков', code_reserved: 'Этот промокод нельзя занять',
        offer_not_accepted: 'Отметьте согласие с условиями программы', offer_outdated: 'Условия программы обновились. Обновите страницу',
        already_blogger: 'Кабинет уже открыт', cabinet_unavailable: 'Не удалось открыть кабинет. Попробуйте позже',
        code_already_set: 'Промокод уже выбран. Сменить его можно через поддержку', requisites_invalid_tax_id: 'Проверьте ИИН/БИН — 12 цифр',
        requisites_invalid_iban: 'Проверьте IBAN — KZ и ещё 18 знаков', requisites_invalid_holder_name: 'Проверьте имя или название',
        requisites_unavailable: 'Реквизиты сейчас нельзя сохранить. Попробуйте позже', requisites_wrong_password: 'Неверный пароль', fillAll: 'Заполните все поля'
      }
    },
    kk: {
      cabinet: 'Блогер кабинеті', forBloggers: 'Блогерлерге',
      loginSub: 'Daiyn Bol қосымшасындағы нөмір мен құпиясөзбен кіріңіз',
      phone: 'Телефон нөмірі', password: 'Құпиясөз', login: 'Кіру',
      forgot: 'Құпиясөзді ұмыттыңыз ба?', noAccount: 'Аккаунтыңыз жоқ па?', register: 'Тіркелу',
      steps: [['Кіріңіз', 'телефон нөмірімен және промокод ойлап табыңыз'], ['Бөлісіңіз', 'кодпен және сілтемемен жазылушыларыңызбен'], ['50\u00a0% алыңыз', 'әр жазылушының бірінші төлемінен']],
      regTitle: 'Тіркелу', regSub: 'Растау кодын осы нөмірге SMS арқылы жібереміз',
      sendCode: 'Код алу', codeLabel: 'SMS-тағы код', sentManual: 'Кодты SMS арқылы бір күн ішінде жібереміз. Бетті жабуға болады — өтінішіңіз сақталады', noCodeYet: 'Код бір күн ішінде келмеді ме?', askSupport: 'Қолдау қызметіне жазыңыз', otherPhone: 'Басқа нөмір',
      next: 'Әрі қарай', yourName: 'Атыңыз', newPass: 'Құпиясөз ойлап табыңыз', passHelp: '8–24 таңба, латын әріптері мен цифрлар', createAccount: 'Аккаунт ашу',
      resetTitle: 'Құпиясөзді қалпына келтіру', newPassword: 'Жаңа құпиясөз', savePassword: 'Құпиясөзді сақтау', backLogin: 'Кіруге оралу',
      acceptSub: 'Кабинетті ашу үшін серіктестік бағдарламаның шарттарын қабылдаңыз', openCabinet: 'Кабинетті ашу', otherAccount: 'Басқа нөмірмен кіру',
      acceptUpdatedSub: 'Бағдарлама шарттары жаңарды. Кабинетті ашу үшін жаңа шарттарды қабылдаңыз',
      resetNote: 'Құпиясөзді ауыстырған соң қосымша қайта кіруді сұрайды.',
      oauthHint: 'Қосымшаға Google немесе Apple арқылы кіресіз бе? Мұнда телефон нөмірімен тіркеліңіз.',
      paused: '<b>Бағдарлама тоқтатылған:</b> жазылушылар әзірге промокод бойынша күн алмайды.',
      cabinetNo: function (n) { return 'Кабинет №' + n; },
      noCode: 'Промокод әлі ойлап табылмаған', makeCode: 'Промокод ойлап табу', makeCodeSub: 'Код ойлап табыңыз — жазылушылар оны қосымшада енгізеді',
      saveCode: 'Промокодты сақтау', codeHelp: 'Латын әріптері мен цифрлар, 4-тен 16 таңбаға дейін',
      codeFree: '✓ Бос', codeTaken: 'Бұл промокод бос емес', codeInvalid: 'Тек латын әріптері мен цифрлар, 4–16 таңба', codeReserved: 'Бұл промокодты алуға болмайды',
      codeOnce: 'Промокодыңыз біреу ғана болады. Оны өзіңіз өзгерте алмайсыз — тек қолдау қызметі арқылы.',
      giftTitle: function (d) { return 'Жазылушы +' + d + ' күн тегін алады'; },
      giftSub: function (n) { return 'Сынақ аптасымен бірге — ' + n + ' күн. Тек жаңа пайдаланушыларға.'; },
      accept: function (link) { return link + ' қабылдаймын'; }, acceptLink: 'Серіктестік бағдарламаның шарттарын',
      nav: { overview: 'Шолу', code: 'Менің промокодым', money: 'Табыс' }, logout: 'Шығу',
      periods: { '7d': '7 күн', '30d': '30 күн', all: 'Барлық уақыт' },
      earnedFor: { '7d': '7 күндегі табыс', '30d': '30 күндегі табыс', all: 'Барлық уақыттағы табыс' },
      pending: 'Күтуде', toPay: function (d) { return 'Төлемге: ' + d; },
      visits: 'Сілтеме арқылы өткендер', redeemed: 'Промокод енгізгендер', purchased: 'Жазылым сатып алғандар', conversion: 'Сатып алуға конверсия',
      vsPrev: { '7d': 'өткен 7 күнмен салыстырғанда', '30d': 'өткен 30 күнмен салыстырғанда' },
      purchasedHint: 'промокодыңызды енгізгендердің ішінен', convHint: function (v) { return 'код енгізгендердің ішінен · өткендердің ' + v; },
      pathTitle: 'Жазылушының жолы', pathSub: 'Әр қадамға қанша адам жетті',
      path: [['Сілтеме арқылы өтті', 'бетті ашты'], ['Промокод енгізді', 'қосымшада'], ['Жазылым сатып алды', 'бірінші төлем']], ofPrev: 'алдыңғы қадамнан',
      dailyTitle: 'Промокод енгізу күндер бойынша', dailySub: 'Бағанның үстіне апарыңыз', dailyTip: 'код енгізді',
      tariffsTitle: 'Не сатып алынды', thTariff: 'Тариф', thBought: 'Сатып алды', thEarned: 'Табыс', noPurchases: 'Бұл кезеңде әзірге сатып алу жоқ.',
      tariff: { 7: '1 апта', 30: '1 ай', 90: '3 ай', 180: '6 ай' }, tariffOther: 'Жазылым', pendingPrice: 'нақтыланады',
      codeTitle: 'Менің промокодым', codeSub: 'Кодпен немесе сілтемемен жазылушыларыңызбен бөлісіңіз', codeLbl: 'Промокод',
      copyLink: 'Сілтемені көшіру', copyCode: 'Кодты көшіру', copied: 'Көшірілді',
      giftCodeTitle: function (d) { return 'Жазылушыға +' + d + ' күн тегін'; },
      giftCodeSub: function (n) { return 'Сынақ аптасымен бірге — ' + n + ' күн'; },
      ruleNew: 'Жаңа пайдаланушыларға', ruleShare: 'Жазылушының бірінші төлемінен 50\u00a0% аласыз',
      changeCode: function (n) { return 'Промокодты қолдау қызметі арқылы өзгертуге болады — кабинет нөмірін айтыңыз:\u00a0№' + n; }, writeSupport: 'Қолдау қызметіне жазу', allTime: 'Барлық уақытта',
      moneyTitle: 'Табыс және төлемдер', moneySub: 'Промокодыңызды енгізген жазылушылардың бірінші төлемінен 50\u00a0%',
      bannerReq: function (sum, d) { return d + ' күні ' + sum + ' алу үшін <b>деректемелерді көрсетіңіз</b>. Оларсыз ақша жинала береді.'; },
      bannerBtn: 'Деректемелерді көрсету', pendingHint: 'төлемнен 30 күн өткен соң қолжетімді болады', paidTotal: 'Төленді',
      paymentsTitle: 'Жазылушылардың төлемдері', thDate: 'Күні', thSub: 'Жазылушы', thIncome: 'Сіздің табысыңыз', thStatus: 'Мәртебесі',
      subscriberNo: function (n) { return 'Жазылушы №' + n; },
      status: { pending: function (d) { return d + ' дейін күтуде'; }, available: function () { return 'Төлемге'; }, paid: function (d) { return d + ' төленді'; }, reversed: function () { return 'Қайтарылды'; } },
      noPayments: 'Әзірге төлемдер жоқ. Жазылушылар жазылым сатып алғанда пайда болады.',
      howTitle: 'Қалай төлейміз', howText: '2 аптада бір рет, 5 000 ₸-ден бастап. ЖК соманы толық алады, жеке тұлға — біз сіз үшін төлейтін салықтарды шегергенде.',
      reqTitle: 'Деректемелер', reqNone: 'Көрсетілмеген.', reqType: { ip: 'ЖК', person: 'Жеке тұлға' },
      taxId: { ip: 'БСН немесе ЖСН', person: 'ЖСН' }, holder: { ip: 'ЖК атауы', person: 'Аты-жөні' }, iban: 'IBAN',
      save: 'Сақтау', edit: 'Өзгерту', specify: 'Көрсету', cancel: 'Болдырмау', reqSaved: 'Деректемелер сақталды',
      reqPassword: 'Кабинет құпиясөзі', reqPasswordHelp: 'Деректемелерді бөгде адам өзгертпеуі үшін қажет. Өзгеріс туралы қолданбаға хабарлама келеді.',
      codePending: 'Тексеруде — әдетте бір тәулікке дейін', codePendingNote: 'Промокод тексерілгеннен кейін іске қосылады. Мақұлданған соң бірден бөлісуге болады.',
      codeRejected: function (c) { return c + ' промокоды қабылданбады. Басқасын ойлап табыңыз.'; },
      blockedTitle: 'Кабинет бұғатталған', blockedText: 'Толығырақ білу үшін қолдау қызметіне жазыңыз.',
      loading: 'Жүктелуде…',
      err: {
        network: 'Байланыс жоқ. Интернетті тексеріп, қайталап көріңіз', generic: 'Бірдеңе дұрыс болмады. Қайталап көріңіз',
        login: 'Нөмір немесе құпиясөз қате', tooMany: 'Әрекет тым көп. Кейінірек қайталап көріңіз', locked: 'Қате әрекет тым көп. Бір минут күтіп, қайталап көріңіз', phone: 'Қазақстан телефон нөмірін енгізіңіз',
        badCode: 'Код қате', codeBurned: 'Код үш рет қате енгізілді, енді жарамсыз. Жаңа код сұраңыз', phoneTaken: 'Бұл нөмір тіркелген — сол нөмірмен кіріңіз', password: 'Құпиясөз: 8–24 таңба, латын әріптері мен цифрлар', name: 'Аты: 2-ден 20 таңбаға дейін',
        code_taken: 'Бұл промокод бос емес', code_invalid: 'Тек латын әріптері мен цифрлар, 4–16 таңба', code_reserved: 'Бұл промокодты алуға болмайды',
        offer_not_accepted: 'Бағдарлама шарттарымен келісуді белгілеңіз', offer_outdated: 'Бағдарлама шарттары жаңарды. Бетті жаңартыңыз',
        already_blogger: 'Кабинет ашылып қойған', cabinet_unavailable: 'Кабинетті ашу мүмкін болмады. Кейінірек қайталап көріңіз',
        code_already_set: 'Промокод таңдалып қойған. Оны қолдау қызметі арқылы өзгертуге болады', requisites_invalid_tax_id: 'ЖСН/БСН тексеріңіз — 12 цифр',
        requisites_invalid_iban: 'IBAN тексеріңіз — KZ және тағы 18 таңба', requisites_invalid_holder_name: 'Атын немесе атауын тексеріңіз',
        requisites_unavailable: 'Деректемелерді қазір сақтау мүмкін емес. Кейінірек қайталап көріңіз', requisites_wrong_password: 'Құпиясөз қате', fillAll: 'Барлық өрістерді толтырыңыз'
      }
    }
  }[LANG];

  function days(n) {
    var m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return 'день';
    if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'дня';
    return 'дней';
  }

  // ─── мелочи ───────────────────────────────────────────────────────────
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name) { return '<svg class="i" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  var NUM = new Intl.NumberFormat('ru-RU');
  function money(v) { return v == null ? T.pendingPrice : NUM.format(Math.round(Number(v))) + ' ₸'; }
  function num(v) { return NUM.format(v); }
  function pct(v) { return v == null ? '—' : String(v).replace('.', ',') + ' %'; }
  var DATE = new Intl.DateTimeFormat(LANG === 'kk' ? 'kk-KZ' : 'ru-RU', { day: 'numeric', month: 'long' });
  var SHORT = new Intl.DateTimeFormat(LANG === 'kk' ? 'kk-KZ' : 'ru-RU', { day: '2-digit', month: '2-digit' });
  function dateLong(s) { return DATE.format(new Date(s.length === 10 ? s + 'T12:00:00' : s)); }
  function dateShort(s) { return SHORT.format(new Date(s)); }
  function tariff(d) { return T.tariff[d] || T.tariffOther; }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function toast(text) {
    var el = document.createElement('div');
    el.className = 'toast'; el.textContent = text;
    document.body.appendChild(el);
    setTimeout(function () { el.remove(); }, 1800);
  }
  function copy(text) {
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(
      function () { toast(T.copied); },
      function () { window.prompt('', text); }
    );
  }
  function normPhone(raw) {
    var d = String(raw).replace(/\D/g, '');
    if (d.length === 11 && (d[0] === '8' || d[0] === '7')) d = '7' + d.slice(1);
    else if (d.length === 10) d = '7' + d;
    return /^7\d{10}$/.test(d) ? '+' + d : null;
  }
  function errText(e) {
    if (!e || e.network) return T.err.network;
    if (e.code && T.err[e.code]) return T.err[e.code];
    if (e.status === 429) return T.err.tooMany;
    // 423 — вход временно закрыт после серии неверных паролей; у сервера текст английский.
    if (e.status === 423) return T.err.locked;
    if (typeof e.detail === 'string' && e.detail) return e.detail;
    return T.err.generic;
  }

  // ─── API ──────────────────────────────────────────────────────────────
  var access = null;

  function request(path, opts) {
    opts = opts || {};
    if (MOCK && window.CABINET_MOCK) return window.CABINET_MOCK(path, opts);
    var headers = { 'Content-Type': 'application/json', 'Accept-Language': LANG };
    if (opts.auth !== false && access) headers.Authorization = 'Bearer ' + access;
    return fetch(API + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined
    }).then(function (res) {
      if (res.status === 204) return null;
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (res.ok) return data;
        throw { status: res.status, code: data.code || res.headers.get('X-Error-Code'), detail: data.detail };
      });
    }, function () { throw { network: true }; });
  }

  function refresh() {
    var rt = localStorage.getItem(RT_KEY);
    if (!rt) return Promise.reject({ status: 401 });
    return request('/auth/refresh-token', { method: 'POST', body: { refresh_token: rt }, auth: false }).then(saveTokens);
  }

  function api(path, opts) {
    return request(path, opts).catch(function (e) {
      if (e.status === 401 && (!opts || opts.auth !== false)) {
        return refresh().then(function () { return request(path, opts); }, function () { logout(); throw e; });
      }
      throw e;
    });
  }

  function saveTokens(tokens) {
    access = tokens.access_token;
    if (tokens.refresh_token) localStorage.setItem(RT_KEY, tokens.refresh_token);
    return tokens;
  }

  function logout() {
    var rt = localStorage.getItem(RT_KEY);
    // /auth/logout защищён: без токена сервер отвечает 401 и сессия в Keycloak остаётся жить.
    if (rt && !MOCK) request('/auth/logout', { method: 'POST', body: { refresh_token: rt } }).catch(function () {});
    localStorage.removeItem(RT_KEY);
    access = null; state.me = null;
    go('login');
  }

  // ─── состояние и маршруты ─────────────────────────────────────────────
  var state = { me: null, period: '30d' };
  var main = $('#cab');

  function go(route) {
    if (location.hash !== '#' + route) location.hash = route;
    else render();
  }

  function render() {
    var route = (location.hash || '#').slice(1);
    var publicRoutes = { login: renderLogin, register: renderRegister, reset: renderReset };
    if (publicRoutes[route]) { pausedNotice(false); setChrome(false); return publicRoutes[route](); }
    if (!access && !localStorage.getItem(RT_KEY)) return go('login');
    ensureMe().then(function (me) {
      // Сессия есть, а кабинета нет (вошли через сброс пароля): согласие ещё не дано.
      pausedNotice(false);
      if (!me.is_blogger) { setChrome(false); return renderAccept(me); }
      if (me.profile.status !== 'active') { setChrome(true); return renderBlocked(); }
      // Оферта обновилась — сначала согласие с новой редакцией (Б5-А, 14.11.2026).
      if (me.profile.offer_version !== me.current_offer_version) { setChrome(false); return renderAccept(me, true); }
      setChrome(true, route);
      pausedNotice(me.program_enabled === false);
      ({ code: renderCode, money: renderMoney }[route] || renderOverview)();
    }, function (e) {
      if (e && e.status === 401) return go('login');
      main.innerHTML = '<p class="form-error">' + esc(errText(e)) + '</p>';
    });
  }

  function ensureMe(force) {
    if (state.me && !force) return Promise.resolve(state.me);
    var ready = access ? Promise.resolve() : refresh();
    return ready.then(function () { return api('/blogger/me'); }).then(function (me) { state.me = me; return me; });
  }

  function setChrome(inside, route) {
    var nav = $('#cab-nav'), who = $('#cab-who');
    nav.hidden = !inside; who.hidden = !inside;
    $('#cab-tag').hidden = inside;
    if (!inside || !state.me || !state.me.profile) return;
    var p = state.me.profile;
    nav.innerHTML = ['overview', 'code', 'money'].map(function (r) {
      return '<a href="#' + r + '"' + (r === (route || 'overview') ? ' aria-current="page"' : '') + '>' + T.nav[r] + '</a>';
    }).join('');
    who.innerHTML = '<div class="ava" aria-hidden="true">№</div><div>' + T.cabinetNo(p.number) +
      (p.code ? '<small>' + esc(p.code) + '</small>' : '') + '</div><button type="button" id="logout">' + T.logout + '</button>';
    $('#logout').onclick = logout;
  }

  function loading() { main.innerHTML = '<p class="loading">' + T.loading + '</p>'; }

  // Программа выключена — плашка над кабинетом: подписчики сейчас не получают
  // дни по коду (решение владельца 14.11.2026, Б4-В).
  function pausedNotice(show) {
    var box = document.getElementById('cab-paused');
    if (!show) { if (box) box.remove(); return; }
    if (box) return;
    box = document.createElement('div');
    box.id = 'cab-paused';
    box.className = 'wrap cab-paused';
    box.innerHTML = '<div class="banner"><span>' + icon('alert') + '<span>' + T.paused + '</span></span></div>';
    main.parentNode.insertBefore(box, main);
  }

  // QUIET — ошибка уже показана под своим полем, общая плашка не нужна.
  var QUIET = {};

  function bindForm(form, handler) {
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var btn = $('button[type=submit]', form), box = $('.form-error', form);
      box.hidden = true; btn.disabled = true;
      Promise.resolve().then(handler).catch(function (e) {
        if (e === QUIET) return;
        box.textContent = typeof e === 'string' ? e : errText(e);
        box.hidden = false;
      }).then(function () { btn.disabled = false; });
    });
  }

  // ─── вход, регистрация, сброс пароля ─────────────────────────────────
  function authShell(title, sub, body) {
    return '<div class="auth"><div class="auth-head"><img class="logo-big" src="/assets/img/logo.webp" alt="">' +
      '<h1 class="cab-h1">' + title + '</h1><p class="sub">' + sub + '</p></div>' + body + '</div>';
  }

  // Согласие с офертой — в формах входа и регистрации (решение владельца 12.11.2026).
  function offerField() {
    return '<div class="offer"><label class="check"><input type="checkbox" id="ok" aria-describedby="ok-err"><span>' +
      T.accept('<a href="' + OFFER + '" target="_blank" rel="noopener">' + T.acceptLink + '</a>') + '</span></label>' +
      '<p class="bad" id="ok-err" hidden>' + T.err.offer_not_accepted + '</p></div>';
  }
  function bindOffer() {
    $('#ok').addEventListener('change', function () { if (this.checked) $('#ok-err').hidden = true; });
  }
  function offerChecked() {
    var ok = $('#ok').checked;
    $('#ok-err').hidden = ok;
    return ok;
  }

  // Открыть кабинет: номер выдаётся сразу, промокод блогер придумает внутри.
  function openCabinet(me) {
    return api('/blogger/register', { method: 'POST', body: { accept_offer: true, offer_version: me.current_offer_version } })
      .catch(function (e) { if (e.code === 'already_blogger') return ensureMe(true); throw e; })
      .then(function (fresh) { state.me = fresh; go('overview'); });
  }

  // После входа: кабинет есть — заходим; нет — открываем сразу, согласие уже отмечено в форме.
  function enterCabinet() {
    return ensureMe(true).then(function (me) { return me.is_blogger ? go('overview') : openCabinet(me); });
  }

  function renderLogin() {
    main.innerHTML = authShell(T.cabinet, T.loginSub,
      '<form class="card form" id="f-login" novalidate>' +
      '<div class="field"><label for="ph">' + T.phone + '</label><input class="input" id="ph" type="tel" autocomplete="tel" placeholder="+7 700 000 00 00"></div>' +
      '<div class="field"><label for="pw">' + T.password + '</label><input class="input" id="pw" type="password" autocomplete="current-password"></div>' +
      offerField() +
      '<p class="form-error" hidden></p><button class="btn btn-primary btn-block" type="submit">' + T.login + '</button>' +
      '<p class="help">' + T.oauthHint + '</p></form>' +
      '<p class="links"><a class="link-btn" href="#reset">' + T.forgot + '</a><br>' + T.noAccount + ' <a class="link-btn" href="#register">' + T.register + '</a></p>' +
      '<div class="steps3">' + T.steps.map(function (s, i) { return '<div><b>' + (i + 1) + '. ' + s[0] + '</b>' + s[1] + '</div>'; }).join('') + '</div>');
    bindOffer();
    bindForm($('#f-login'), function () {
      var phone = normPhone($('#ph').value), agreed = offerChecked();
      if (!phone) throw T.err.phone;
      if (!agreed) throw QUIET;
      return request('/auth/login', { method: 'POST', auth: false, body: { login: phone, password: $('#pw').value } })
        .catch(function (e) { if (e.status === 401 || e.status === 400 || e.status === 404) throw T.err.login; throw e; })
        .then(saveTokens).then(enterCabinet);
    });
  }

  // Код по SMS вручную (решение владельца 12.11.2026): шаг 1 — номер, шаг 2 — код, шаг 3 — завершение.
  // Код не отправляется автоматически: заявка встаёт в очередь админки «Блогеры → Коды для SMS»,
  // SMS приходит в течение дня. Заявку помним сутки (столько живёт код), чтобы можно было
  // закрыть страницу и вернуться, когда придёт SMS.
  var PENDING_KEY = 'cab-code-request', PENDING_TTL = 24 * 3600 * 1000;
  function pendingRequest(action) {
    try {
      var p = JSON.parse(localStorage.getItem(PENDING_KEY) || 'null');
      if (p && p.action === action && p.vid && p.phone && Date.now() - p.at < PENDING_TTL) return p;
    } catch (e) {}
    return null;
  }
  function savePending(action, phone, vid) {
    try { localStorage.setItem(PENDING_KEY, JSON.stringify({ action: action, phone: phone, vid: vid, at: Date.now() })); } catch (e) {}
  }
  function clearPending() { try { localStorage.removeItem(PENDING_KEY); } catch (e) {} }
  // Сервер сжигает код после трёх неверных попыток и дальше отвечает просто valid:false —
  // считаем ошибки рядом с заявкой, чтобы не держать мёртвую заявку сутки.
  function countFail(action) {
    var p = pendingRequest(action);
    if (!p) return 0;
    p.fails = (p.fails || 0) + 1;
    try { localStorage.setItem(PENDING_KEY, JSON.stringify(p)); } catch (e) {}
    return p.fails;
  }

  function codeFlow(opts) {
    var verification = null;
    main.innerHTML = authShell(opts.title, T.regSub,
      '<form class="card form" id="f-code" novalidate>' +
      '<div class="field"><label for="ph">' + T.phone + '</label><input class="input" id="ph" type="tel" autocomplete="tel" placeholder="+7 700 000 00 00"></div>' +
      '<div class="field" id="code-field" hidden><label for="otp">' + T.codeLabel + '</label><input class="input" id="otp" inputmode="numeric" maxlength="6" autocomplete="one-time-code">' +
      '<p class="ok" id="sent"></p><span class="small">' + T.noCodeYet + ' <a class="link-btn small" href="' + SUPPORT + '" target="_blank" rel="noopener">' + T.askSupport + '</a></span> · <button class="link-btn small" type="button" id="other-phone">' + T.otherPhone + '</button></div>' +
      '<div id="finish" hidden>' + opts.finishFields + '</div>' +
      '<p class="form-error" hidden></p><button class="btn btn-primary btn-block" type="submit">' + T.sendCode + '</button></form>' +
      '<p class="links"><a class="link-btn" href="#login">' + T.backLogin + '</a></p>');
    var form = $('#f-code'), submit = $('button[type=submit]', form), step = 1, phone = null;

    function waitForCode(vid) {
      verification = vid;
      $('#ph').value = phone; $('#ph').readOnly = true;
      $('#sent').textContent = T.sentManual;
      $('#code-field').hidden = false;
      submit.textContent = T.next; step = 2;
    }
    function sendCode() {
      phone = normPhone($('#ph').value);
      if (!phone) return Promise.reject(T.err.phone);
      return request('/auth/code/request', { method: 'POST', auth: false, body: { contact: phone, platform: 'manual', action: opts.action } })
        .then(function (r) {
          savePending(opts.action, phone, r.verification_id);
          waitForCode(r.verification_id);
        }, function (e) { if (e.status === 409) throw T.err.phoneTaken; throw e; });
    }
    // «Запросить новый код» убран: при ручной SMS новая заявка даёт тот же код
    // и только включает паузу до суток (решение владельца 14.11.2026, Б1-А).
    function backToPhone(keepPhone) {
      clearPending(); verification = null; step = 1;
      $('#ph').readOnly = false; $('#ph').value = keepPhone ? phone : ''; $('#otp').value = '';
      $('#code-field').hidden = true; $('.form-error', form).hidden = true;
      submit.textContent = T.sendCode;
    }
    $('#other-phone').onclick = function () { backToPhone(false); $('#ph').focus(); };
    var pending = pendingRequest(opts.action);
    if (pending) { phone = pending.phone; waitForCode(pending.vid); }

    bindForm(form, function () {
      if (step === 1) return sendCode();
      if (step === 2) {
        return request('/auth/code/check', { method: 'POST', auth: false, body: { verification_id: verification, code: $('#otp').value.trim(), action: opts.action } })
          .then(function (r) {
            if (!r.valid) {
              if (countFail(opts.action) >= 3) { backToPhone(true); throw T.err.codeBurned; }
              throw T.err.badCode;
            }
            $('#finish').hidden = false; $('#code-field').hidden = true;
            submit.textContent = opts.finishLabel; step = 3;
          }, function (e) { if (e.status === 400 || e.status === 422) throw T.err.badCode; throw e; });
      }
      var pass = $('#np').value;
      if (!/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d\W_]{8,24}$/.test(pass)) throw T.err.password;
      return opts.finish(verification, pass);
    });
  }

  function passwordField(label, note) {
    return '<div class="field"><label for="np">' + label + '</label><input class="input" id="np" type="password" autocomplete="new-password"><p class="help">' + T.passHelp + (note ? '. ' + note : '') + '</p></div>';
  }

  function renderRegister() {
    codeFlow({
      title: T.regTitle, action: 'register', finishLabel: T.createAccount,
      finishFields: '<div class="form"><div class="field"><label for="nm">' + T.yourName + '</label><input class="input" id="nm" maxlength="20" autocomplete="given-name"></div>' + passwordField(T.newPass) + offerField() + '</div>',
      finish: function (verification, pass) {
        var name = $('#nm').value.trim(), agreed = offerChecked();
        if (name.length < 2) return Promise.reject(T.err.name);
        if (!agreed) return Promise.reject(QUIET);
        return request('/auth/registration/complete', { method: 'POST', auth: false, body: { verification_id: verification, password: pass, name: name } })
          .then(saveTokens).then(function () { clearPending(); return enterCabinet(); });
      }
    });
    bindOffer();
  }

  function renderReset() {
    codeFlow({
      title: T.resetTitle, action: 'reset_password', finishLabel: T.savePassword,
      // Сброс завершает все входы — предупреждаем (Б3-А, 14.11.2026).
      finishFields: passwordField(T.newPassword, T.resetNote),
      // Без галочки: после сброса кабинет откроет экран согласия, если его ещё нет.
      finish: function (verification, pass) {
        return request('/auth/password-reset/complete', { method: 'POST', auth: false, body: { verification_id: verification, new_password: pass } })
          .then(saveTokens).then(function () { clearPending(); state.me = null; go('overview'); });
      }
    });
  }

  // ─── согласие для уже вошедшего ──────────────────────────────────────
  // Новая редакция оферты у действующего блогера (Б5-А, 14.11.2026).
  function acceptNewOffer(me) {
    return api('/blogger/offer', { method: 'POST', body: { accept_offer: true, offer_version: me.current_offer_version } })
      .then(function (fresh) { state.me = fresh; render(); });
  }

  function renderAccept(me, updated) {
    main.innerHTML = authShell(T.cabinet, updated ? T.acceptUpdatedSub : T.acceptSub,
      '<form class="card form" id="f-accept" novalidate>' + offerField() +
      '<p class="form-error" hidden></p><button class="btn btn-primary btn-block" type="submit">' + T.openCabinet + '</button></form>' +
      '<p class="links"><button class="link-btn" type="button" id="other">' + T.otherAccount + '</button></p>');
    bindOffer();
    $('#other').onclick = logout;
    bindForm($('#f-accept'), function () {
      if (!offerChecked()) throw QUIET;
      return updated ? acceptNewOffer(me) : openCabinet(me);
    });
  }

  function renderBlocked() {
    main.innerHTML = '<div class="card" style="max-width:560px;margin:20px auto;text-align:center"><h1 class="cab-h2">' + T.blockedTitle + '</h1>' +
      '<p class="sub">' + T.blockedText + '</p><a class="btn btn-ghost mt" href="' + SUPPORT + '" target="_blank" rel="noopener">' + icon('chat') + T.writeSupport + '</a></div>';
  }

  // ─── обзор ───────────────────────────────────────────────────────────
  function change(v, period) {
    if (v == null) return '';
    var sign = v > 0 ? '+' : '';
    return '<span class="' + (v >= 0 ? 'up' : 'down') + '">' + sign + pct(v) + '</span> ' + T.vsPrev[period];
  }

  function renderOverview() {
    loading();
    api('/blogger/overview?period=' + state.period).then(function (o) {
      var b = o.balance, p = state.me.profile;
      var steps = [o.visits, o.redeemed, o.purchased], max = Math.max(o.visits, 1);
      main.innerHTML =
        '<div class="page-head"><div><h1 class="cab-h1">' + T.nav.overview + '</h1>' +
        (p.code ? '<p class="sub">' + T.codeLbl + ' ' + esc(p.code) + '</p>' :
          '<p class="sub">' + T.noCode + '</p><a class="btn btn-primary btn-sm head-btn" href="#code">' + T.makeCode + '</a>') + '</div>' +
        '<div class="chips" role="group">' + ['7d', '30d', 'all'].map(function (k) {
          return '<button type="button" data-p="' + k + '" aria-pressed="' + (k === state.period) + '">' + T.periods[k] + '</button>';
        }).join('') + '</div></div>' +
        '<div class="card hero-card"><div><p class="hero-label">' + T.earnedFor[o.period] + '</p><p class="hero-num">' + money(o.earned_kzt) + '</p></div>' +
        '<div class="hero-side"><p>' + T.pending + '<b>' + money(b.pending_kzt) + '</b></p><p>' + T.toPay(dateLong(b.next_payout_date)) + '<b>' + money(b.available_kzt) + '</b></p></div></div>' +
        '<div class="grid g4 mt">' +
        tile(T.visits, num(o.visits), change(o.visits_change_pct, o.period)) +
        tile(T.redeemed, num(o.redeemed), change(o.redeemed_change_pct, o.period)) +
        tile(T.purchased, num(o.purchased), T.purchasedHint) +
        tile(T.conversion, pct(o.conversion_from_code), T.convHint(pct(o.conversion_from_visits))) +
        '</div><div class="grid g2 mt"><div class="card"><h2 class="cab-h2">' + T.pathTitle + '</h2><p class="muted small" style="margin:4px 0 0">' + T.pathSub + '</p><div class="funnel">' +
        steps.map(function (v, i) {
          var prev = i ? (steps[i - 1] ? Math.round(v / steps[i - 1] * 1000) / 10 : null) : null;
          return '<div class="f-row"><div class="nm">' + T.path[i][0] + '<small class="muted" style="display:block;font-weight:500;font-size:12px">' + T.path[i][1] + '</small></div>' +
            '<div class="f-track"><div class="f-bar" style="width:' + Math.max(v / max * 100, 0.6) + '%"></div></div>' +
            '<div class="n">' + num(v) + (i && prev != null ? '<small>' + pct(prev) + ' ' + T.ofPrev + '</small>' : '') + '</div></div>';
        }).join('') + '</div></div>' +
        '<div class="card"><h2 class="cab-h2">' + T.dailyTitle + '</h2><p class="muted small" style="margin:4px 0 0">' + T.dailySub + '</p>' +
        '<div class="bars" id="bars"><div class="tip" id="tip"></div></div><div class="bars-x" id="bars-x"></div></div></div>' +
        '<div class="card mt"><h2 class="cab-h2" style="margin-bottom:8px">' + T.tariffsTitle + '</h2>' +
        (o.tariffs.length ? '<div class="table-wrap"><table><thead><tr><th>' + T.thTariff + '</th><th class="r">' + T.thBought + '</th><th class="r">' + T.thEarned + '</th></tr></thead><tbody>' +
          o.tariffs.map(function (t) { return '<tr><td>' + tariff(t.period_days) + '</td><td class="r">' + num(t.purchases) + '</td><td class="r"><b>' + money(t.earned_kzt) + '</b></td></tr>'; }).join('') +
          '</tbody></table></div>' : '<p class="empty">' + T.noPurchases + '</p>') + '</div>';

      $all('.chips button').forEach(function (btn) { btn.onclick = function () { state.period = btn.dataset.p; renderOverview(); }; });
      drawBars(o.daily_redeemed);
    }, showError);
  }

  function tile(label, value, hint) {
    return '<div class="card tile"><p class="lbl">' + label + '</p><p class="val">' + value + '</p>' + (hint ? '<p class="hint">' + hint + '</p>' : '') + '</div>';
  }

  function drawBars(series) {
    var bars = $('#bars'), tip = $('#tip'), max = Math.max.apply(null, series.map(function (d) { return d.count; }).concat([1]));
    series.forEach(function (d) {
      var bar = document.createElement('i');
      bar.style.height = (d.count / max * 100) + '%';
      var label = dateLong(d.day);
      bar.setAttribute('aria-label', label + ': ' + d.count);
      bar.onmouseenter = function () {
        tip.textContent = label + ' · ' + T.dailyTip + ': ' + d.count; tip.style.display = 'block';
        tip.style.left = (bar.offsetLeft + bar.offsetWidth / 2) + 'px'; tip.style.top = (bars.offsetHeight - bar.offsetHeight) + 'px';
      };
      bar.onmouseleave = function () { tip.style.display = 'none'; };
      bars.appendChild(bar);
    });
    var mid = series[Math.floor(series.length / 2)];
    $('#bars-x').innerHTML = [series[0], mid, series[series.length - 1]].map(function (d) { return '<span>' + dateLong(d.day) + '</span>'; }).join('');
  }

  // ─── мой промокод ────────────────────────────────────────────────────
  function renderCode() {
    if (!state.me.profile.code) return renderMakeCode();
    loading();
    api('/blogger/overview?period=all').then(function (o) {
      var p = state.me.profile, d = state.me.bonus_days, link = SITE + '/b/' + p.code.toLowerCase();
      main.innerHTML =
        '<div class="page-head"><div><h1 class="cab-h1">' + T.codeTitle + '</h1><p class="sub">' + T.codeSub + '</p></div></div>' +
        '<div class="grid g2"><div class="card"><p class="muted small" style="margin:0;font-weight:600">' + T.codeLbl + '</p><p class="code-big">' + esc(p.code) + '</p>' +
        // Код ждёт проверки владельцем (14.11.2026): в приложении ещё не действует — делиться рано.
        (p.code_status === 'pending'
          ? '<p style="margin:10px 0 0"><span class="tag-review">' + T.codePending + '</span></p><div class="warn">' + icon('alert') + '<span>' + T.codePendingNote + '</span></div>'
          : '<div class="row-btns"><button class="btn btn-primary btn-sm" type="button" id="cp-link">' + icon('link') + T.copyLink + '</button>' +
            '<button class="btn btn-ghost btn-sm" type="button" id="cp-code">' + icon('copy') + T.copyCode + '</button></div>') +
        '<div class="gift-row" style="margin-top:22px"><div class="ic">' + icon('gift') + '</div><div><b>' + T.giftCodeTitle(d) + '</b><small>' + T.giftCodeSub(7 + d) + '</small></div></div>' +
        '<ul class="rules"><li>' + T.ruleNew + '</li><li>' + T.ruleShare + '</li></ul>' +
        '<div class="support"><span>' + T.changeCode(p.number) + '</span><a class="btn btn-ghost btn-sm" href="' + SUPPORT + '" target="_blank" rel="noopener">' + icon('chat') + T.writeSupport + '</a></div></div>' +
        '<div class="card"><h2 class="cab-h2">' + T.allTime + '</h2><div class="grid" style="margin-top:14px">' +
        tile(T.visits, num(o.visits)) + tile(T.redeemed, num(o.redeemed)) + tile(T.purchased, num(o.purchased)) + '</div></div></div>';
      if ($('#cp-link')) $('#cp-link').onclick = function () { copy(link); };
      if ($('#cp-code')) $('#cp-code').onclick = function () { copy(p.code); };
      $all('.grid .card.tile', main).forEach(function (el) { el.classList.remove('card'); });
    }, showError);
  }

  // Промокода ещё нет: придумать один раз, сменить — только через поддержку.
  function renderMakeCode() {
    var d = state.me.bonus_days;
    main.innerHTML =
      '<div class="page-head"><div><h1 class="cab-h1">' + T.codeTitle + '</h1><p class="sub">' + T.makeCodeSub + '</p></div></div>' +
      '<form class="card form narrow" id="f-code" novalidate>' +
      (state.me.profile.code_rejected ? '<div class="warn" style="margin:0 0 14px">' + icon('alert') + '<span>' + esc(T.codeRejected(state.me.profile.code_rejected)) + '</span></div>' : '') +
      '<div class="field"><label for="cd">' + T.codeLbl + '</label><input class="input code-in" id="cd" maxlength="16" autocapitalize="characters" autocomplete="off" spellcheck="false" aria-describedby="cd-state">' +
      '<p class="help" id="cd-state" aria-live="polite">' + T.codeHelp + '</p><div class="warn">' + icon('alert') + '<span>' + T.codeOnce + '</span></div></div>' +
      '<div class="gift-row"><div class="ic">' + icon('gift') + '</div><div><b>' + T.giftTitle(d) + '</b><small>' + T.giftSub(7 + d) + '</small></div></div>' +
      '<div><button class="btn btn-primary" type="submit">' + T.saveCode + '</button></div></form>';

    var timer = null, input = $('#cd'), hint = $('#cd-state'), btn = $('#f-code button[type=submit]');
    function say(cls, text) { hint.className = cls; hint.textContent = text; input.setAttribute('aria-invalid', cls === 'bad'); }
    input.addEventListener('input', function () {
      clearTimeout(timer);
      var code = input.value.trim().toUpperCase();
      say('help', T.codeHelp);
      if (!code) return;
      if (!/^[A-Z0-9]{4,16}$/.test(code)) return say('bad', T.codeInvalid);
      timer = setTimeout(function () {
        api('/blogger/code-check?code=' + encodeURIComponent(code)).then(function (r) {
          if (input.value.trim().toUpperCase() !== code) return;
          if (r.available) say('ok', T.codeFree);
          else say('bad', { taken: T.codeTaken, reserved: T.codeReserved }[r.reason] || T.codeInvalid);
        }).catch(function () {});
      }, 350);
    });

    $('#f-code').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var code = input.value.trim().toUpperCase();
      if (!/^[A-Z0-9]{4,16}$/.test(code)) { say('bad', T.codeInvalid); input.focus(); return; }
      clearTimeout(timer); btn.disabled = true;
      api('/blogger/code', { method: 'PUT', body: { code: code } }).then(function (fresh) {
        state.me = fresh; render();
      }, function (e) {
        if (e && e.status === 401) return go('login');
        btn.disabled = false; say('bad', errText(e)); input.focus();
      });
    });
  }

  // ─── доход и выплаты ─────────────────────────────────────────────────
  function renderMoney() {
    loading();
    Promise.all([api('/blogger/overview?period=all'), api('/blogger/earnings?limit=100'), api('/blogger/requisites')]).then(function (r) {
      var b = r[0].balance, page = r[1], req = r[2], payDate = dateLong(b.next_payout_date);
      var hasReq = !!req.iban_masked;
      main.innerHTML =
        '<div class="page-head"><div><h1 class="cab-h1">' + T.moneyTitle + '</h1><p class="sub">' + T.moneySub + '</p></div></div>' +
        (!hasReq && Number(b.available_kzt) + Number(b.pending_kzt) > 0 ?
          '<div class="banner"><span>' + icon('card') + '<span>' + T.bannerReq(money(b.available_kzt), payDate) + '</span></span><button class="btn btn-primary btn-sm" type="button" id="to-req">' + T.bannerBtn + '</button></div>' : '') +
        '<div class="grid g3">' +
        tile(T.pending, money(b.pending_kzt), T.pendingHint) + tile(T.toPay(payDate), money(b.available_kzt)) + tile(T.paidTotal, money(b.paid_total_kzt)) +
        '</div><div class="card mt"><h2 class="cab-h2" style="margin-bottom:8px">' + T.paymentsTitle + '</h2>' +
        (page.items.length ? '<div class="table-wrap"><table class="pay-table"><thead><tr><th>' + T.thDate + '</th><th>' + T.thSub + '</th><th>' + T.thTariff + '</th><th class="r">' + T.thIncome + '</th><th>' + T.thStatus + '</th></tr></thead><tbody>' +
          page.items.map(function (e) {
            var when = e.status === 'pending' ? dateShort(e.available_at) : (e.payout_paid_at ? dateShort(e.payout_paid_at) : '');
            var share = e.status === 'reversed' && e.share_kzt != null ? '−' + money(e.share_kzt) : money(e.share_kzt);
            return '<tr><td>' + dateShort(e.paid_at) + '</td><td>' + T.subscriberNo(e.subscriber_no) + '</td><td>' + tariff(e.period_days) + '</td>' +
              '<td class="r"><b>' + share + '</b></td><td><span class="st ' + e.status + '">' + T.status[e.status](when) + '</span></td></tr>';
          }).join('') + '</tbody></table></div>' : '<p class="empty">' + T.noPayments + '</p>') + '</div>' +
        '<div class="grid g2 mt"><div class="card"><h2 class="cab-h2">' + T.howTitle + '</h2><p class="muted" style="margin:8px 0 0">' + T.howText + '</p></div>' +
        '<div class="card" id="req-card"></div></div>';
      renderRequisites(req);
      if ($('#to-req')) $('#to-req').onclick = function () { renderRequisitesForm(req); $('#req-card').scrollIntoView({ behavior: 'smooth' }); };
    }, showError);
  }

  function renderRequisites(req) {
    var box = $('#req-card');
    box.innerHTML = '<h2 class="cab-h2">' + T.reqTitle + '</h2>' + (req.iban_masked ?
      '<p class="muted" style="margin:8px 0 0">' + T.reqType[req.payout_type] + ' · ' + esc(req.holder_name) + '<br>' + esc(req.tax_id_masked) + '<br>' + esc(req.iban_masked) + '</p>' :
      '<p class="muted" style="margin:8px 0 0">' + T.reqNone + '</p>') +
      '<button class="btn btn-ghost btn-sm mt" type="button" id="req-edit">' + (req.iban_masked ? T.edit : T.specify) + '</button>';
    $('#req-edit').onclick = function () { renderRequisitesForm(req); };
  }

  function renderRequisitesForm(req) {
    var type = req.payout_type || 'person', box = $('#req-card');
    function draw() {
      box.innerHTML = '<h2 class="cab-h2">' + T.reqTitle + '</h2><form class="form mt" id="f-req" novalidate>' +
        '<div class="seg" role="group">' + ['person', 'ip'].map(function (k) { return '<button type="button" data-t="' + k + '" aria-pressed="' + (k === type) + '">' + T.reqType[k] + '</button>'; }).join('') + '</div>' +
        '<div class="field"><label for="tx">' + T.taxId[type] + '</label><input class="input" id="tx" inputmode="numeric" maxlength="14"></div>' +
        '<div class="field"><label for="hn">' + T.holder[type] + '</label><input class="input" id="hn" maxlength="255"></div>' +
        '<div class="field"><label for="ib">' + T.iban + '</label><input class="input" id="ib" maxlength="34" placeholder="KZ…" spellcheck="false" style="text-transform:uppercase"></div>' +
        // Без пароля реквизиты не меняются (14.11.2026): одного входа в кабинет мало.
        '<div class="field"><label for="rq-pw">' + T.reqPassword + '</label><input class="input" id="rq-pw" type="password" autocomplete="current-password" maxlength="128"><p class="help">' + T.reqPasswordHelp + '</p></div>' +
        '<p class="form-error" hidden></p><div class="row-btns"><button class="btn btn-primary btn-sm" type="submit">' + T.save + '</button><button class="btn btn-ghost btn-sm" type="button" id="req-cancel">' + T.cancel + '</button></div></form>';
      $all('.seg button', box).forEach(function (b) { b.onclick = function () { type = b.dataset.t; draw(); }; });
      $('#req-cancel').onclick = function () { renderRequisites(req); };
      bindForm($('#f-req'), function () {
        var body = { payout_type: type, tax_id: $('#tx').value, holder_name: $('#hn').value, iban: $('#ib').value, password: $('#rq-pw').value };
        if (!body.tax_id.trim() || !body.holder_name.trim() || !body.iban.trim() || !body.password) throw T.err.fillAll;
        return api('/blogger/requisites', { method: 'PUT', body: body }).then(function (saved) {
          toast(T.reqSaved); req = saved; renderMoney();
        });
      });
    }
    draw();
  }

  function showError(e) {
    if (e && e.status === 401) return go('login');
    main.innerHTML = '<p class="form-error">' + esc(errText(e)) + '</p>';
  }

  // ─── старт ───────────────────────────────────────────────────────────
  function start() {
    window.addEventListener('hashchange', render);
    render();
  }
  if (MOCK) {
    var s = document.createElement('script');
    s.src = '/assets/cabinet-mock.js';
    s.onload = function () { access = 'mock'; start(); };
    document.head.appendChild(s);
  } else {
    start();
  }
})();
