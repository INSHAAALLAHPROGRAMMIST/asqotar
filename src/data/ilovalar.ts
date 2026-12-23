// Har bir ilova haqidagi matn. Faktlar repodagi README va AndroidManifest.xml'dan olingan:
// ilova özgarsa, bu fayl ham yangilansin.

export interface FaylQoidasi {
  /** Release'dagi fayl nomiga mos naqş */
  namuna: RegExp;
  yorliq: string;
  izoh?: string;
  /** Eng yangi release'da bölmasa, oldingilaridan qidirilsin */
  eskidan?: boolean;
}

export interface Ilova {
  slug: string;
  nom: string;
  rang: string;
  platforma: 'Android' | 'Windows' | 'Linux';
  /** <title> va qidiruv uçun: eski yozilişi ham qöşilgan */
  sarlavha: string;
  tavsif: string;
  qisqa: string;
  /** Qidiruv uçun eski imlodagi bitta jumla: köp odam hali «o‘zbek» deb yozadi */
  eskiImlo: string;
  /** Şartlar sahifasidagi şu ilovaga xos bandlar */
  shartlar: string[];
  /** Davra: Telegram kodi asosida, litsenziyasi GPL-2.0 yoki keyingi versiya */
  gpl?: boolean;
  repo: string;
  /** Android: APK imzo sertifikatining SHA-256 barmoq izi (release CI'dagi apksigner chiqişidan) */
  imzo?: string;
  talab: string;
  /** Karuselda ilovalar soni toq bölişi şart: juft bölib qolsa, bittasi vaqtinça çetda turadi */
  karuseldaEmas?: boolean;
  imkoniyatlar: string[];
  chegaralar: string[];
  ogohlantirish?: string;
  mualliflik?: string;
  /** Yuklab oliş yöq bölsa, ilova «tez orada» bölib körinadi */
  release?: { teg: RegExp; fayllar: FaylQoidasi[] };
  /** Maxfiylik sahifasi bölmasa, yozilmaydi */
  maxfiylik?: {
    internet: string;
    saqlanadi: string;
    /** Umumiy «yiğmaymiz» va «öçiriş» matnlari mos kelmasa */
    yigiladi?: string;
    ochirish?: string;
    ruxsatlar: { nom: string; nega: string }[];
  };
  savollar: { savol: string; javob: string }[];
}

const nomalumManba = {
  savol: '«Nomaʼlum manbadan örnatiş» ogohlantirişi nega çiqadi?',
  javob:
    'Android Play Market’dan taşqaridan örnatilgan har qanday APK uçun şunday söraydi. Faylni faqat şu sahifadagi havoladan oling.',
};

const smartScreen = {
  savol: 'Windows SmartScreen nega ogohlantiradi?',
  javob:
    'EXE fayl raqamli imzo bilan imzolanmagan. Faylni faqat şu sahifadagi havoladan oling.',
};

export const ilovalar: Ilova[] = [
  {
    slug: 'pdf-korgich',
    nom: 'PDF Körgiç',
    rang: '#C2372D',
    platforma: 'Android',
    sarlavha: 'PDF Körgiç: offlayn PDF öquvçi (PDF ko’rgich)',
    tavsif:
      'Android uçun reklamasiz, internetsiz PDF körgiç va asboblar: nusxalaş, OCR, skaner, birlaştiriş, böliş, siqiş, parol.',
    qisqa: 'PDF oçadi, nusxalaydi, skanerlaydi, birlaştiradi va siqadi. Internetsiz.',
    eskiImlo: "PDF ko‘rgich — Android uchun bepul, reklamasiz va internetsiz ishlaydigan PDF o‘qish dasturi.",
    shartlar: [
      "Öqişga va ulaşişga haqqingiz bor hujjatlar bilan işlating: mualliflik huquqi uçun javobgarlik sizda.",
      "Matnni taniş (OCR) xato qilişi mumkin: muhim joyini asl sahifa bilan soliştiring.",
      "Ilova içidagi uçinçi tomon kutubxonalari öz litsenziyasida (repodagi NOTICE.md).",
    ],
    repo: 'pdf-korgich',
    imzo: '8904cafcf5126100cadc33c87d549e3a6780da6de268c8ac810a084d4fb08bfd',
    talab: 'Android 8.0 va undan yangi',
    imkoniyatlar: [
      'PDF, parolli fayllar ham; matn tanlaş, qidiriş, mundarija, qoronği rejim',
      'Sahifadagi rasmni asl ölçamida nusxalaş yoki ulaşiş',
      'Skanerlangan sahifadagi matnni internetsiz taniş (OCR): özbek eski lotin, kirill va yangi alifbo (ö ğ ş ç), rus, ingliz; tanilgan matnni yangi alifboga ögirib ulaşiş',
      'CSV, XLSX, ODS jadvallari, Markdown va matn fayllari',
      'Matnni belgilaş, qalam bilan çizma, sahifani aylantiriş va öçiriş; asl fayl özgarmaydi',
      'Taqdimot rejimi va ulaşiş tugmasi',
      'Asboblar (17 ta): birlaştiriş, böliş va ajratiş, sahifalar tartibi, qirqiş, siqiş, parol (AES-128 yoki AES-256), imzo, suv belgisi, sahifa raqami, matn va eslatma, qoraytiriş (yaşirin maʼlumotlari bilan), soliştiriş, tuzatiş',
      'Skaner: ilova içidagi kamera yoki rasmdan PDF, hujjat burçaklarini avtomatik topiş; rasmlardan PDF va PDF’dan rasm',
      'HTML, CSV va XLSX faylni PDF qiliş',
      'Toza körinişi va Toza nusxa: soyali va notekis yoritilgan skaner suratini tekislab, kulrang yoki qora-oq qiladi',
      'Kunduz va tun ranglari; oçilgan fayllar plitalar bölib körinadi',
    ],
    chegaralar: [
      'PDF içidagi mavjud matn va rasmni tahrirlab bölmaydi (yangi matn va eslatma qöşiladi)',
      'Yangi alifbo OCR’i ozarbayjon tili modeliga tayanadi: özbekça matnda aniqligi ölçanmagan',
      'Qoraytiriş biriktirilgan fayllarni tozalamaydi: ilova bu haqda ogohlantiradi',
      'OCR sekin (sahifasiga 5–30 soniya), aniqligi surat sifatiga boğliq',
      'Asboblar yangi: hozirça faqat muallifning telefonida sinalgan',
      'Toza nusxa tajribaviy: rasm va diagramma qora-oq rejimda buzilişi mumkin',
      'Hozirça sinov versiyasi',
    ],
    release: {
      teg: /^v\d/,
      fayllar: [
        { namuna: /universal\.apk$/, yorliq: 'APK yuklab oliş', izoh: 'hamma telefonga mos' },
        { namuna: /arm64-v8a\.apk$/, yorliq: 'arm64', izoh: '2017-yildan keyingi köp telefonlar' },
        { namuna: /armeabi-v7a\.apk$/, yorliq: 'armv7', izoh: 'eski 32 bitli telefonlar' },
      ],
    },
    maxfiylik: {
      internet:
        'Ilovada internet ruxsati yöq: u hujjatlaringizni heç qayerga yubora olmaydi. PDF içidagi havolani bossangiz, u brauzerda oçiladi.',
      saqlanadi:
        'Oçilgan fayllar röyxati va sozlamalar faqat telefoningizda turadi. Akkaunt, reklama va kuzatuv yöq.',
      ruxsatlar: [{ nom: 'Kamera (CAMERA)', nega: 'faqat Skaner uçun hujjatni suratga oliş; surat telefoningizda qoladi' }],
    },
    savollar: [
      {
        savol: 'Qaysi faylni yuklayman?',
        javob:
          'Bilmasangiz, universal faylni oling. arm64 va armv7 fayllari kiçikroq, lekin faqat öziga mos telefonda örnatiladi.',
      },
      nomalumManba,
    ],
  },
  {
    slug: 'sinov',
    nom: 'Sinov',
    rang: '#2159B5',
    platforma: 'Android',
    sarlavha: 'Sinov: internetsiz test ilovasi (offlayn test yeçiş)',
    tavsif:
      'Öqituvçi va öquvçilar uçun internetsiz test ilovasi: Word va Excel’dan savol yuklaş, maşq va imtihon rejimi, 5 ballik baho.',
    qisqa: 'Word yoki Excel’dagi savollardan test tuzadi va baholaydi.',
    eskiImlo: "Sinov — internetsiz test yechish va test tuzish ilovasi, o‘qituvchi va o‘quvchilar uchun bepul.",
    shartlar: [
      "Natija rasmiy baholaş hujjati emas: test faylida javoblar oçiq turadi. Muhim imtihonda qöşimça nazorat qiling.",
      "Öquvçilar natijasini yiğsangiz, ularning roziligi va maʼlumotini asraş sizning zimmangizda.",
      "Savollar matniga mualliflik huquqi uçun test tuzuvçi javob beradi.",
    ],
    repo: 'sinov',
    imzo: '81619dbc734320d0c3bfbbdd3d7f2739afd771f442bf4f88541f91ec2f6962d7',
    talab: 'Android 8.0 va undan yangi',
    imkoniyatlar: [
      'Bitta yoki bir neça javob, yozma javob, tartiblaş, moslaştiriş',
      'Maşq va imtihon rejimlari, umumiy vaqt, ekran rasmini taqiqlaş',
      'Savollarni Word (.docx), Excel (.xlsx), CSV yoki oddiy matndan yuklaş',
      '5 ballik baho, natijalar tarixi, köp xato qilingan savollar',
      'Test varaqasini javoblar kaliti bilan PDF qiliş',
    ],
    chegaralar: [
      'Savolga rasm yoki formula qöşib bölmaydi',
      'Test fayli parollanmaydi: uni olgan kişi javoblarni ham köradi',
      'Natijalar faqat şu telefonda saqlanadi',
      'Hozirça sinov versiyasi',
    ],
    release: {
      teg: /^v\d/,
      fayllar: [{ namuna: /^sinov-.*\.apk$/, yorliq: 'APK yuklab oliş' }],
    },
    maxfiylik: {
      internet: 'Ilovada internet ruxsati yöq: savol va natijalar heç qayerga yuborilmaydi.',
      saqlanadi:
        'Testlar va natijalar faqat telefoningizda turadi. Natijani faqat özingiz «Ulaşiş» orqali yuborsangiz, telefondan çiqadi.',
      ruxsatlar: [],
    },
    savollar: [
      {
        savol: 'Öquvçilar natijasi öqituvçiga özi keladimi?',
        javob: 'Yöq. Internet yöqligi uçun öquvçi natijani «Natijani yuboriş» tugmasi bilan özi yuboradi.',
      },
      nomalumManba,
    ],
  },
  {
    slug: 'soz',
    nom: 'Söz',
    rang: '#5A45C4',
    platforma: 'Android',
    sarlavha: 'Söz: yangi alifbodagi özbek klaviaturasi (o’zbek klaviatura)',
    tavsif:
      'Ö Ğ Ş Ç harfli özbek klaviaturasi: internetsiz söz tahmini, ovozli kiritiş, kirill–lotin almaştiriş. Internet ruxsati yöq.',
    qisqa: 'Yangi alifbodagi klaviatura: söz tahmini va ovozli kiritiş internetsiz.',
    eskiImlo: "Söz — Android uchun o‘zbek klaviaturasi: o‘zbekcha so‘z taxmini, ovozli yozish va kirill-lotin o‘girish.",
    shartlar: [
      "Söz tahmini va ovozli kiritiş xato qilişi mumkin: muhim matnni yuborişdan oldin öqib çiqing.",
      "Parollar ombori faqat telefonda turadi: telefon yöqolsa yoki kirişni unutsangiz, biz tiklab bera olmaymiz.",
      "Ovozli kiritiş modeli: Ovoz STT v1 220M (Apache-2.0), asosi GigaAM (MIT).",
    ],
    repo: 'alifbo-klaviatura',
    imzo: '5f232c4a02ed99929ee9bc02e35e270e83f373c8c0d2a7ae6960457dcafb17ab',
    talab: 'Android 8.0 va undan yangi',
    imkoniyatlar: [
      'Yangi özbek alifbosi (Ö Ğ Ş Ç, tutuq belgisi), tezkor va bir qöl maketlari',
      'Internetsiz söz tahmini, tuzatiş, tinişdan keyin probel va katta harf',
      'Ovozli kiritiş: «Ovozli APK»da model içida keladi, kiçik APK’ga alohida qöşiladi',
      'Kirill, yangi alifbo va eski imlo orasida almaştiriş',
      'Nusxalar tarixi, emoji, şifrlangan parollar ombori',
      'Brauzerda parolni avtotöldiriş (Android 9 va undan yangi): har saytning paroli alohida saqlanadi',
      'Saqlangan parollarni telefon qulfi bilan köriş va qidiriş, zaif va takrorlanganlarini belgilaş',
      'Parollarni Yandex Brauzer yoki Chrome’dan köçiriş: parolli arxiv (zip) yoki jadval (csv) telefonning özida öqiladi',
      'Bufer maxfiyroq: PIN maydonida taklif yöq; qadalmagan nusxalar 1/6/12/24 soatdan keyin öçadi (standart 24 soat); 4–8 xonali SMS kodlari va karta raqamlari buferga qöşilmaydi',
    ],
    chegaralar: [
      'Parol avtotöldirişi Chrome’da sinalgan, Yandex Brauzerda işlamadi',
      'Köçiriş Yandex Brauzerning parolli arxivi bilan telefonda sinalgan; Chrome’ning csv fayli bilan hali sinalmagan',
      'Bufer himoyasi testlardan ötgan, telefonda hali sinalmagan',
      'Ovozli APK katta, telefonda jami qariyb 450 MB joy oladi',
      'Tezkor maketga könikiş uçun bir neça hafta kerak böladi',
    ],
    mualliflik:
      'Ovozli kiritiş: Ovoz STT v1 220M (OvozAI, Apache-2.0), asos model GigaAM Multilingual (MIT).',
    release: {
      teg: /^soz-v\d/,
      fayllar: [
        { namuna: /^Soz-[\d.]+\.apk$/, yorliq: 'APK yuklab oliş', izoh: 'ovoz modelisiz' },
        { namuna: /^Soz-ovozli-[\d.]+\.apk$/, yorliq: 'Ovozli APK', izoh: 'ovoz modeli içida' },
        { namuna: /^soz-ovoz-model\.zip$/, yorliq: 'Ovoz modeli', izoh: 'kiçik APK’ga qöşiş uçun', eskidan: true },
      ],
    },
    maxfiylik: {
      internet:
        'Klaviaturada internet ruxsati yöq: yozganlaringiz telefondan çiqmaydi. Har bir yiğişda buni avtomatik tekşiriş ötadi.',
      saqlanadi:
        'Sozlamalar, nusxalar tarixi va parollar faqat telefoningizda turadi; parollar ombori şifrlanadi. Zaxira nusxaga (allowBackup) kirmaydi.',
      ruxsatlar: [
        { nom: 'Mikrofon (RECORD_AUDIO)', nega: 'faqat ovozli kiritiş uçun; birinçi işlatişda söraladi' },
        { nom: 'Biometriya (USE_BIOMETRIC)', nega: 'parollar omborini barmoq izi yoki PIN bilan oçiş uçun' },
      ],
    },
    savollar: [
      {
        savol: 'Örnatgandan keyin klaviatura qanday yoqiladi?',
        javob:
          'Ilovani oçing va körsatmalarga amal qiling: avval klaviaturani tizim sozlamalarida yoqasiz, keyin uni tanlaysiz.',
      },
      {
        savol: 'Android «yozganlaringizni yiğişi mumkin» deb ogohlantiradi. Bu nima?',
        javob:
          'Android bu ogohlantirişni keyin örnatilgan har qanday klaviatura uçun körsatadi. Söz’da internet ruxsati yöqligi uçun u maʼlumot yubora olmaydi.',
      },
      {
        savol: 'Brauzerda parol avtotöldirişi qanday yoqiladi?',
        javob:
          'Söz sozlamalarida Parollar → «Brauzerdagi parollar» bölimidan Söz’ni avtotöldiriş xizmati qilib tanlang. Keyin Chrome’ning öz sozlamalarida ham boşqa avtotöldiriş xizmatiga ruxsat bering («Autofill using another service»).',
      },
      {
        savol: 'Yandex Brauzer yoki Chrome’dagi parollarni Söz’ga qanday köçiraman?',
        javob:
          'Brauzer sozlamalarida parollarni faylga eksport qiling (Yandex’da arxivga parol qöyiş mumkin). Keyin Söz sozlamalari → Parollar → «Boşqa menejerdan köçiriş» ni bosib, faylni tanlang va arxiv parolini yozing. Söz’da avvaldan saqlangan parollar almaştirilmaydi. Köçirib bölgaç, eksport faylini telefondan va savatdan öçiring: unda hamma parolingiz bor.',
      },
      nomalumManba,
    ],
  },
  {
    slug: 'ovoz-studiyasi',
    nom: 'Ovoz Studiyasi',
    rang: '#B3306A',
    platforma: 'Android',
    sarlavha: 'Ovoz Studiyasi: matnni özbekça ovozga aylantiriş (offlayn)',
    tavsif:
      'Matn va şeʼrni internetsiz özbekça ovozga aylantiradigan Android ilovasi: ikki ovoz, bir neça uslub, WAV, M4A va subtitr.',
    qisqa: 'Matn va şeʼrni internetsiz ovozga aylantiradi.',
    eskiImlo: "Ovoz Studiyasi — matnni o‘zbekcha ovozga aylantirish dasturi, internetsiz matn o‘qib beradi.",
    shartlar: [
      "Ovozga aylantirilayotgan matnga haqqingiz borligi uçun javobgarlik sizda.",
      "Audio sunʼiy ovoz ekanini tinglovçiga bildiriş tavsiya etiladi.",
      "Ovoz modeli: Gapiring by Gapi, CC BY 4.0; audioni tarqatganda manbani körsating.",
    ],
    repo: 'ovoz-studiya-android',
    imzo: '8b6fa5438788987a0a5e59f20219eb365458c97b61fc31f5f26de260a7ddaff5',
    talab: 'Android 7.0 va undan yangi',
    imkoniyatlar: [
      'Ikki ovoz, bir neça uslub; bir matnda bir neça ovoz',
      'Har bölakni alohida eşitiş va boşqa variantini tanlaş',
      'ö ğ ş ç, kirill, raqam, sana va pul miqdorini öqişga tayyorlaş',
      'txt, pdf, docx oçiş; WAV, M4A va SRT saqlaş',
    ],
    chegaralar: [
      'Fayl katta, birinçi oçilişda model uçun yana qariyb 117 MB joy kerak',
      'Hozirça sinov versiyasi',
    ],
    mualliflik:
      'Ovoz: Gapiring by Gapi (https://gapi.uz), Kyutai Pocket TTS asosida, CC BY 4.0 litsenziyasi.',
    release: {
      teg: /^v\d/,
      fayllar: [{ namuna: /\.apk$/, yorliq: 'APK yuklab oliş' }],
    },
    maxfiylik: {
      internet: 'Ilovada internet ruxsati yöq: kiritgan matningiz va ovoz telefondan çiqmaydi.',
      saqlanadi: 'Loyiha va audio fayllar faqat telefoningizda turadi. 0.1.12 dan boşlab yozilgan matn Android zaxira nusxasiga (Google hisobiga) ham qöşilmaydi. Akkaunt, reklama va kuzatuv yöq.',
      ruxsatlar: [],
    },
    savollar: [
      {
        savol: 'Kompyuter uçun ham bormi?',
        javob:
          'Windows versiyasining kodi oçiq, lekin tayyor dastur hali eʼlon qilinmagan.',
      },
      nomalumManba,
    ],
  },
  {
    slug: 'toza-tel',
    nom: 'TozaTel',
    rang: '#A2520A',
    platforma: 'Android',
    sarlavha: 'TozaTel: reklamasiz telefon tozalagiç (telefon tozalash)',
    tavsif:
      'Internet ruxsatisiz Android tozalagiçi: çiqindi va katta fayllarni topadi, ilovalarni hajmi böyiça körsatadi.',
    qisqa: 'Çiqindi va katta fayllarni topadi, heç narsani özi öçirmaydi.',
    eskiImlo: "TozaTel — telefonni tozalash uchun reklamasiz dastur: keraksiz va katta fayllarni topadi.",
    shartlar: [
      "Öçirilgan fayl qaytmaydi: tasdiqlaşdan oldin röyxatni özingiz tekşiring, muhim fayllarni zaxiralang.",
      "Nima öçirilişini siz tanlaysiz va natijasiga özingiz javob berasiz.",
      "Dastlabki versiya: kutilmagan xato bölişi mumkin.",
    ],
    repo: 'toza-tel',
    imzo: '6cdde06ee8d0fc7d2d4fdd377a00c8c9bc1579c9b9fda2be557c7165c33c715d',
    talab: 'Android 8.0 va undan yangi',
    imkoniyatlar: [
      'Vaqtinçalik fayllar, eskizlar keşi, böş papkalar, çala yuklamalar',
      'Ilovalarni hajm, keş va işlatilgan sana böyiça saralaş',
      'Eng köp keş yiğgan ilovalar röyxati va tizim xotira oynasiga ötiş',
      '50 MB dan katta fayllar',
      'Ekran, SMS yoki bildirişnomalarni öqiy oladigan ilovalar haqida ogohlantiriş',
      'Har ilova qayerdan örnatilganini körsatiş: dökon, messenjer, brauzer, fayl menejeri yoki APK fayl',
    ],
    chegaralar: [
      'Boşqa ilovaning içki fayllariga tega olmaydi va uni majburan töxtata olmaydi',
      '«Telefonni tezlatiş» tugmasi ataylab yöq',
      'APK tizim oynasi orqali örnatilgan bölsa, qaysi ilovadan oçilgani körinmaydi',
      'Öçirilgan faylni qaytarib bölmaydi',
    ],
    ogohlantirish: 'Dastlabki versiya: muhim fayllarni avval zaxiralab oling.',
    release: {
      teg: /^v\d/,
      fayllar: [{ namuna: /\.apk$/, yorliq: 'APK yuklab oliş' }],
    },
    maxfiylik: {
      internet: 'Ilovada internet ruxsati yöq: fayllaringiz haqidagi maʼlumot heç qayerga yuborilmaydi.',
      saqlanadi: 'Öçirilgan fayllar jurnali va sozlamalar faqat telefoningizda turadi.',
      ruxsatlar: [
        { nom: 'Barça fayllarga kiriş (MANAGE_EXTERNAL_STORAGE; eski Android’da xotirani öqiş va yoziş)', nega: 'çiqindi va katta fayllarni topiş hamda siz tasdiqlaganini öçiriş uçun' },
        { nom: 'Foydalaniş statistikasi (PACKAGE_USAGE_STATS), ixtiyoriy', nega: 'ilovalarning töliq hajmi va oxirgi işlatilgan sanasi uçun' },
        { nom: 'Örnatilgan ilovalar röyxati (QUERY_ALL_PACKAGES)', nega: 'ilovalarni hajmi va huquqlari bilan körsatiş uçun' },
        { nom: 'Ilovani öçirişni söraş (REQUEST_DELETE_PACKAGES)', nega: 'siz tanlagan ilova uçun tizimning öçiriş oynasini oçiş' },
      ],
    },
    savollar: [nomalumManba],
  },
  {
    slug: 'toza-pc',
    nom: 'TozaPC',
    rang: '#0C6E8A',
    platforma: 'Windows',
    sarlavha: 'TozaPC: reklamasiz kompyuter tozalagiç (kompyuter tozalash dasturi)',
    tavsif:
      'Windows uçun internetsiz tozalagiç: vaqtinçalik fayllar, brauzer keşi, avtoyuklaniş, eskirgan reestr yozuvlari.',
    qisqa: 'Keş va avtoyuklanişni tozalaydi, har amaldan oldin söraydi.',
    eskiImlo: "TozaPC — kompyuterni tozalash dasturi: kesh, vaqtinchalik fayllar va avtoyuklanish.",
    shartlar: [
      "Administrator huquqi bilan işlaydi: faqat öz kompyuteringizda yoki egasining ruxsati bilan işlating.",
      "Tozalaşdan oldin röyxatni tekşiring; muhim kompyuterda tiklaş nuqtasini tayyorlang.",
      "Reestr yozuvlari zaxiralanadi, öçirilgan boşqa fayllar qaytmasligi mumkin.",
    ],
    repo: 'toza-pc',
    talab: 'Windows; administrator huquqi söraydi',
    imkoniyatlar: [
      'Vaqtinçalik fayllar, Windows yuklamalari, brauzerlar keşi, savat',
      'Avtoyuklanişni öçirib-yoqiş',
      'Eskirgan reestr yozuvlarini zaxira olib öçiriş va tiklaş',
      'Örnatilgan dasturlar röyxati',
      'Havola papkalarga (junction, symlink) kirmaydi: ularning ortidagi fayllar öçmaydi, har öçiriş oldidan manzil qayta tekşiriladi',
    ],
    chegaralar: [
      'Reestrni tozalaş kompyuterni tezlaştirmaydi',
      'EXE raqamli imzolanmagan',
    ],
    ogohlantirish: 'Muhim kompyuterda avval tiklaş nuqtasini tayyorlang.',
    release: {
      teg: /^v[\d.]+$/,
      fayllar: [
        { namuna: /\.exe$/, yorliq: 'EXE yuklab oliş', izoh: 'örnatiş talab qilinmaydi' },
        { namuna: /\.exe\.sha256$/, yorliq: 'SHA-256', izoh: 'fayl butunligini tekşiriş' },
      ],
    },
    maxfiylik: {
      internet: 'Dastur internetga ulanmaydi va heç narsa yubormaydi.',
      saqlanadi: 'Jurnal va zaxiralar kompyuteringizdagi %APPDATA%\\TozaPC papkasida turadi.',
      ruxsatlar: [
        { nom: 'Administrator huquqi', nega: 'Windows Temp, xizmatlar va umumiy reestr bölimlari uçun' },
      ],
    },
    savollar: [smartScreen],
  },
  {
    slug: 'toza-linux',
    nom: 'TozaLinux',
    rang: '#0C6E8A',
    platforma: 'Linux',
    sarlavha: 'TozaLinux: Linux uçun reklamasiz tozalagiç (Linux kompyuterni tozalaş)',
    tavsif:
      'Linux uçun internetsiz tozalagiç: brauzer keşi, eskizlar, pip keşi, vaqtinçalik fayllar. Buyruq qatori va oyna.',
    qisqa: 'Linux’da keş va vaqtinçalik fayllarni tozalaydi, avval körsatib söraydi.',
    eskiImlo: "TozaLinux — Linux kompyuterini tozalash dasturi: kesh va vaqtinchalik fayllar.",
    shartlar: [
      "O‘chirilgan fayllar korzinaga tushmaydi va qaytmaydi: avval --scan bilan ko‘rib chiqing.",
      "Root huquqi bilan faqat o‘z kompyuteringizda yoki egasining ruxsati bilan ishlating.",
    ],
    repo: 'toza-pc',
    talab: 'Linux, Python 3.10 yoki yangisi; oyna uçun Tk',
    karuseldaEmas: true,
    imkoniyatlar: [
      'Brauzerlar keşi (Chrome, Chromium, Brave, Edge, Firefox), eskizlar, pip va grafika keşi, /tmp dagi eski fayllaringiz',
      'Oçirişdan oldin hajmni körsatadi va tasdiq söraydi',
      'Buyruq qatori va oynali rejim; örnatiş kerak emas',
      'Symlink papkalarga va boşqa diskka kirmaydi',
    ],
    chegaralar: [
      'Ilk sinov varianti: haqiqiy iş stolida (GNOME, KDE) va root talab qiladigan turlarda qölda sinalmagan',
    ],
    ogohlantirish: 'Öçirilgan fayl qaytmaydi: avval «--scan» bilan körib çiqing.',
    release: {
      teg: /-linux$/,
      fayllar: [
        { namuna: /^tozalinux\.pyz$/, yorliq: 'tozalinux.pyz yuklab oliş', izoh: 'python3 bilan işlaydi' },
        { namuna: /^tozalinux\.pyz\.sha256$/, yorliq: 'SHA-256', izoh: 'fayl butunligini tekşiriş' },
      ],
    },
    maxfiylik: {
      internet: 'Dastur internetga ulanmaydi va heç narsa yubormaydi.',
      saqlanadi: 'Jurnal kompyuteringizdagi ~/.local/state/tozalinux papkasida turadi.',
      ochirish: 'tozalinux.pyz faylini öçiriş kifoya; jurnalni ham olib taşlaş uçun ~/.local/state/tozalinux papkasini öçiring.',
      ruxsatlar: [{ nom: 'Root (sudo), ixtiyoriy', nega: 'faqat APT paketlari va core dump fayllarini tozalaş uçun' }],
    },
    savollar: [
      {
        savol: 'Qanday işga tuşiriladi?',
        javob:
          'Faylni yuklab oling va «python3 tozalinux.pyz --scan» buyrugʼini yozing: u heç narsa öçirmaydi. Tozalaş uçun «--clean».',
      },
    ],
  },
  {
    slug: 'driver-updater',
    nom: 'Driver Updater',
    rang: '#475467',
    platforma: 'Windows',
    sarlavha: 'Driver Updater: drayverlarni rasmiy manbadan yangilaş (drayver yangilash)',
    tavsif:
      'Windows drayverlarini faqat rasmiy Microsoft manbalaridan yangilaydigan reklamasiz dastur, internetsiz kompyuter uçun ham.',
    qisqa: 'Drayverlarni faqat Microsoft manbalaridan oladi.',
    eskiImlo: "Driver Updater — Windows drayverlarini rasmiy Microsoft manbalaridan yangilash dasturi.",
    shartlar: [
      "Drayver örnatiş tizim işiga täsir qiladi: avval tiklaş nuqtasi va zaxira oling.",
      "Drayverlar Microsoft va uskuna işlab çiqaruvçilarining öz litsenziya şartlari ostida.",
      "Dastur Microsoft mahsuloti emas va u bilan boğliq emas.",
    ],
    repo: 'driver-updater',
    talab: 'Windows 10 (Windows 11’da sinalmagan)',
    imkoniyatlar: [
      'Windows Update’dagi yangi drayverlarni topiş va örnatiş',
      'Internetsiz kompyuter uçun drayverni boşqa kompyuterda yuklab oliş',
      'Uçinçi tomon drayverlarini zaxiralaş va tiklaş',
    ],
    chegaralar: [
      'Drayver örnatiş, zaxira va tiklaş qölda sinalmagan',
      'Microsoft katalogi sayti özgarsa, dastur yangilaniş talab qiladi',
      'EXE raqamli imzolanmagan',
    ],
    ogohlantirish: 'Drayver örnatişdan oldin tiklaş nuqtasi va zaxira oling.',
    release: {
      teg: /^v\d/,
      fayllar: [
        { namuna: /\.exe$/, yorliq: 'EXE yuklab oliş' },
        { namuna: /\.exe\.sha256$/, yorliq: 'SHA-256', izoh: 'fayl butunligini tekşiriş' },
      ],
    },
    maxfiylik: {
      internet:
        'Dastur internetga faqat drayver qidiriş va yuklaş uçun çiqadi: Windows Update va Microsoft Update Catalog. Qidiruvda qurilma identifikatorlari (Hardware ID) Microsoft’ga yuboriladi.',
      saqlanadi: 'Jurnal kompyuteringizdagi %APPDATA%\\DriverUpdater papkasida turadi.',
      ruxsatlar: [{ nom: 'Administrator huquqi', nega: 'drayver örnatiş, zaxira va tiklaş uçun' }],
    },
    savollar: [smartScreen],
  },
  {
    slug: 'muqova',
    nom: 'Muqova',
    rang: '#56701B',
    platforma: 'Windows',
    sarlavha: 'Muqova: LibreOffice hujjatlarini bitta oynada tablarda oçiş',
    tavsif:
      'Windows uçun reklamasiz dastur: matn, jadval va taqdimotlarni bitta oynada, alohida tablarda oçadi. LibreOffice bilan işlaydi.',
    qisqa: 'LibreOffice hujjatlarini bitta oynada, tablarda oçadi.',
    eskiImlo: "Muqova — LibreOffice hujjatlarini bitta oynada tablarda ochadigan bepul Windows dasturi.",
    shartlar: [
      "LibreOffice alohida örnatiladi va öz litsenziyasi ostida tarqatiladi. Muqova The Document Foundation loyihasi emas.",
      "Dastlabki versiya: kutilmagan xato bölişi mumkin, hujjatlarni tez-tez saqlab turing.",
    ],
    repo: 'muqova',
    talab: 'Windows 10 va örnatilgan LibreOffice (Windows 11’da sinalmagan)',
    imkoniyatlar: [
      'Matn, jadval, taqdimot va rasm hujjatlari bitta oynadagi tablarda',
      'Boş sahifada yangi hujjat kartoçkalari va yaqinda oçilgan fayllar',
      'Saqlanmagan hujjatni yopişdan oldin söraydi',
      'Yoruğ va qoronği rejim, Windows sozlamasiga moslaşadi',
      'Örnatilgan yoki portable LibreOffice bilan işlaydi',
    ],
    chegaralar: [
      'LibreOffice’siz işlamaydi',
      'LibreOffice alohida profilda oçiladi: odatdagi sozlamalaringiz bu yerda körinmaydi',
      'Dialog oynasi oçiq turganda boşqa tabga ötsangiz, dialog ekranda qoladi',
      'Ikki monitorli kompyuterda va 32 bitli Windows’da sinalmagan',
      'EXE raqamli imzolanmagan',
    ],
    ogohlantirish: 'Dastlabki versiya: muhim hujjatlarni tez-tez saqlab turing.',
    release: {
      teg: /^v\d/,
      fayllar: [
        { namuna: /^Muqova-ornatuvchi\.exe$/, yorliq: 'Örnatuvçini yuklab oliş' },
        { namuna: /^Muqova\.exe$/, yorliq: 'Örnatmasdan işlatiş', izoh: 'bitta EXE' },
        { namuna: /^Muqova-ornatuvchi\.exe\.sha256$/, yorliq: 'SHA-256', izoh: 'örnatuvçi butunligini tekşiriş' },
      ],
    },
    maxfiylik: {
      internet:
        'Muqova internetga ulanmaydi va heç narsa yubormaydi. LibreOffice esa öz sozlamalariga köra işlaydi.',
      saqlanadi:
        'LibreOffice profili, oxirgi fayllar röyxati va jurnal kompyuteringizdagi %LOCALAPPDATA%\\Muqova papkasida turadi.',
      ochirish:
        'Örnatilgan Muqova Windows sozlamalaridan öçiriladi. %LOCALAPPDATA%\\Muqova papkasi qoladi: kerak bölmasa, uni qölda öçiring.',
      ruxsatlar: [],
    },
    savollar: [
      smartScreen,
      {
        savol: 'Muqova LibreOffice’ni özgartiradimi?',
        javob: 'Yöq. LibreOffice kodiga tegilmaydi: Muqova uning hujjat oynalarini bitta oynaga yiğib, tablar bilan boşqaradi.',
      },
    ],
  },
  {
    slug: 'md-korgich',
    nom: 'MD Körgiç',
    rang: '#7A4A36',
    platforma: 'Windows',
    sarlavha: 'MD Körgiç: Markdown (.md) fayllarni çiroyli körinişda oçiş',
    tavsif:
      'Windows uçun reklamasiz dastur: .md faylni jadval, kod, formula, sxema va mundarija bilan çiroyli körsatadi. Fayl özgarsa, oyna özi yangilanadi.',
    qisqa: '.md fayllarni çiroyli oçadi; fayl özgarsa, özi yangilanadi.',
    eskiImlo: 'MD Körgiç — .md (Markdown) fayllarni chiroyli ochadigan bepul Windows dasturi.',
    shartlar: [
      'Dastlabki versiya: kutilmagan xato bölişi mumkin.',
      'Dastur faylni faqat öqiydi: hujjatingizni özgartirmaydi va saqlamaydi.',
    ],
    repo: 'md-korgich',
    karuseldaEmas: true,
    talab: 'Windows 10 (Windows 11’da sinalmagan)',
    imkoniyatlar: [
      'Jadval, kod (til böyiça rangli), vazifa röyxati, izoh va iqtibos',
      'Formulalar (LaTeX, $...$ va $$...$$) va Mermaid sxemalari: internetsiz çiziladi',
      'Mundarija paneli: sarlavhalar böyiça ötiş (Ctrl+B)',
      'Matn böyiça qidiruv (Ctrl+F): barça moslik belgilanadi, Enter va F3 bilan keyingisiga ötiladi',
      'Fayl özgarsa, oyna özi yangilanadi va sahifadagi joyingiz saqlanadi',
      'Yoruğ va qoronği mavzu (Ctrl+D)',
      'Hujjat papkasidagi rasmlar (svg animatsiyasi bilan) hujjatning özida körsatiladi',
      'Fayl oynaga tortib taşlanadi yoki faylni öng tugma bilan bosib «Birga oçiş» → «MD Körgiç» orqali oçiladi',
    ],
    chegaralar: [
      'Faqat körsatadi: faylni tahrirlay olmaydi',
      'Windows 11’da va 32 bitli Windows’da sinalmagan',
      'EXE raqamli imzolanmagan',
    ],
    release: {
      teg: /^v\d/,
      fayllar: [
        { namuna: /^MdKorgich\.exe$/, yorliq: 'MD Körgiçni yuklab oliş', izoh: 'bitta EXE; birinçi işga tuşişda örnatişni taklif qiladi' },
        { namuna: /^MdKorgich\.exe\.sha256$/, yorliq: 'SHA-256', izoh: 'butunligini tekşiriş' },
      ],
    },
    maxfiylik: {
      internet:
        'MD Körgiçning özi internetga ulanmaydi va heç narsa yubormaydi. Faqat hujjatda http yoki https manzilli rasm bölsa, uni körsatiş uçun şu manzilga so\'rov ketadi. Hujjatdagi havolani bossangiz, u brauzerda oçiladi.',
      saqlanadi: 'Mavzu va mundarija tanlovi kompyuteringizdagi %LOCALAPPDATA%\\MdKorgich papkasida turadi.',
      ochirish:
        'Örnatilgan dastur Windows sozlamalaridan öçiriladi. %LOCALAPPDATA%\\MdKorgich papkasi qoladi: kerak bölmasa, uni qölda öçiring.',
      ruxsatlar: [],
    },
    savollar: [
      smartScreen,
      {
        savol: '.md fayl ikki marta bosilganda MD Körgiçda oçilişi uçun nima qilişim kerak?',
        javob:
          'Faylni öng tugma bilan bosing, «Birga oçiş» → «Boşqa ilovani tanlaş» → «MD Körgiç», keyin «Doim» katakçasini yoqing. Windows buni dasturning özi belgilaşiga yöl qöymaydi.',
      },
    ],
  },
  {
    slug: 'davra',
    nom: 'Davra',
    rang: '#0A765D',
    platforma: 'Android',
    sarlavha: 'Davra: yaqinlar uçun norasmiy Telegram ilovasi (telegram mijoz)',
    tavsif:
      'Davra — Telegram API asosidagi norasmiy Android ilovasi: yaqinlarning muhim sanalari, oila albomi, toza kontent rejimi.',
    qisqa: 'Yaqinlar davrasi: muhim sanalar va oila albomi. Norasmiy Telegram ilovasi.',
    eskiImlo: "Davra — Telegram API asosidagi norasmiy o‘zbekcha ilova: oila albomi va yaqinlarning muhim sanalari.",
    shartlar: [
      "Davra Telegram kompaniyasi ilovasi emas. Undan foydalanganda Telegramning xizmat şartlari (https://telegram.org/tos) ham amal qiladi.",
      "Spam, ommaviy xabar va Telegram qoidalarini buziş akkauntingiz çeklanişiga olib kelişi mumkin.",
      "Yaqinlaringiz haqidagi maʼlumot va suratlarni ularning roziligini hisobga olib saqlang va ulaşing.",
    ],
    gpl: true,
    mualliflik: 'Asosi: Telegram for Android 13.4.4. Kod GPL-2.0 yoki keyingi versiya ostida.',
    repo: 'davra',
    imzo: '158c913aa50af5f66321abffd5e67eafbda7e496a6dfdc8845d83b57139cb72a',
    talab: 'Android 6.0 va undan yangi, 64 bitli telefon',
    imkoniyatlar: [
      '«Yaqinlarim» bölimi: muhim sanalar va eslatmalar',
      'Oila albomi va «bir yil oldin şu kuni»',
      'GIF va stikerlar tavsiyasisiz rejim',
      '7 tagaça akkaunt, guruhlaş va PIN bilan yaşiriş',
      'Yuborgan fayllar qidiruvi va öz maʼlumotlaringiz zaxirasi',
      'APK qalqoni: çatdagi APK’ni örnatişdan oldin yuboruvçi, imzo va xavfli ruxsatlarini körsatadi',
    ],
    chegaralar: [
      'Internet va Telegram akkaunti kerak',
      'Kanallarda Telegramning homiylik xabarlari körinadi',
      'Faqat 64 bitli telefonlarda işlaydi',
      'APK qalqoni antivirus emas va faqat Davra içida oçilgan fayllarga işlaydi',
      'Dastlabki sinov versiyasi: telefonlarda keng sinalmagan',
    ],
    ogohlantirish:
      'Davra norasmiy ilova: uni Telegram kompaniyasi işlab çiqmagan va qöllab-quvvatlamaydi.',
    release: {
      teg: /^v\d/,
      fayllar: [
        { namuna: /arm64-v8a\.apk$/, yorliq: 'APK yuklab oliş', izoh: '64 bitli telefonlar' },
        { namuna: /\.apk\.sha256$/, yorliq: 'SHA-256', izoh: 'fayl butunligini tekşiriş' },
      ],
    },
    maxfiylik: {
      internet:
        'Davra Telegram serverlari bilan işlaydi: akkaunt, xabar va fayllaringiz Telegram orqali ötadi va Telegramning maxfiylik siyosati (https://telegram.org/privacy) amal qiladi. Bildirişnomalar uçun Google Firebase Cloud Messaging işlatiladi.',
      saqlanadi:
        'Yaqinlar röyxati, qaydlar, sanalar va Davra sozlamalari telefoningizda turadi. Davra özi heç qanday taşqi AI xizmatiga maʼlumot yubormaydi.',
      yigiladi:
        'Davra özining reklama yoki analitika vositasini qöşmagan va sizning maʼlumotingizni oladigan öz serveri yöq. Telegram va Google öz qoidalari böyiça maʼlumot qayta işlaydi.',
      ochirish:
        'Ilovani öçirsangiz, telefondagi maʼlumot öçadi. Xabarlar va akkaunt Telegram serverlarida qoladi: ularni Telegram sozlamalari orqali öçirasiz.',
      ruxsatlar: [
        { nom: 'Kontaktlar, telefon holati va raqami', nega: 'Telegram akkaunti va kontaktlarni moslaş uçun' },
        { nom: 'Kamera, mikrofon, Bluetooth', nega: 'surat, video, ovozli xabar va qönğiroqlar uçun' },
        { nom: 'Rasm, video, audio va fayllar', nega: 'yuboriş va saqlaş uçun' },
        { nom: 'Joylaşuv', nega: 'faqat joylaşuvni yuborsangiz' },
        { nom: 'Bildirişnoma, fon işi, ustki oyna', nega: 'xabar va qönğiroqlarni körsatiş uçun' },
        { nom: 'Ilova örnatişni söraş', nega: 'çatdan olingan APK faylni oçiş uçun' },
      ],
    },
    savollar: [
      {
        savol: 'Telegram akkauntim bilan kirsam böladimi?',
        javob:
          'Ha, Telegram API orqali öz raqamingiz bilan kirasiz. Bu norasmiy ilova ekanini bilib qöying va faqat şu sahifadagi fayldan örnating.',
      },
      nomalumManba,
    ],
  },
];
