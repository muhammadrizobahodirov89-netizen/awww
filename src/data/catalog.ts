export type ProductCategory =
  | 'camera'
  | 'lens'
  | 'stabilizer_drone'
  | 'lighting_audio'
  | 'accessory';

export type VisualType =
  | 'camera'
  | 'lens'
  | 'gimbal'
  | 'drone'
  | 'light'
  | 'mic'
  | 'memory'
  | 'battery'
  | 'tripod';

export interface CatalogProduct {
  id: string;
  brand: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  condition: 'Yangi' | 'B/U';
  conditionNote: string;
  warranty: string;
  priceUsd: number;
  inStock: boolean;
  imageUrl?: string;
  visualType: VisualType;
  mount?: string;
  specs: {
    sensorOrType: string;
    videoOrOutput: string;
    stabilizationOrSpeed: string;
    weight: string;
    idealFor: string;
    simpleExplanation: string;
  };
  strengths: {
    sensorAndQuality: string;
    videoCapability: string;
    idealUser: string;
  };
  crossSellIds: string[];
}

export interface StoreConfig {
  storeName: string;
  cityAddress: string;
  workingHours: string;
  deliveryInfo: string;
  paymentMethods: string;
  contactInfo: string;
  services: string;
  usdToUzsRate: number;
}

export const HERO_IMAGE_URL = '/src/assets/images/hero_camera_studio_1797090358899.jpg';

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  storeName: 'Optika Pro',
  cityAddress: "Toshkent sh., Amir Temur shoh ko'chasi, 62-uy (Mo'ljal: Minor metrosi)",
  workingHours: 'Har kuni 10:00 dan 21:00 gacha',
  deliveryInfo:
    "Toshkent bo'ylab bepul va xavfsiz kuryerlik xizmati; viloyatlarga sug'urtalangan pochta orqali 1-2 kunda yetkazib beramiz.",
  paymentMethods: "Naqd, Click, Payme, Uzum Nasiya (muddatli to'lov), Bank o'tkazmasi (Perechisleniye)",
  contactInfo: '+998 90 123 45 67 · @optikapro_uz',
  services: "Trade-in (eski kamerani yangisiga almashtirish), Muddatli to'lov (Nasiya), 1 yillik rasmiy kafolat",
  usdToUzsRate: 12850,
};

export const CATALOG_ITEMS: CatalogProduct[] = [
  {
    id: 'sony-a7-iv',
    brand: 'Sony',
    name: 'Sony Alpha A7 IV (Body)',
    category: 'camera',
    categoryLabel: 'Gibrid Full Frame kamera',
    condition: 'Yangi',
    conditionNote: 'Korobka, zavod muhrida',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 2250,
    inStock: true,
    imageUrl: '/src/assets/images/gear_sony_a7iv_1797090358420.jpg',
    visualType: 'camera',
    mount: 'Sony E',
    specs: {
      sensorOrType: '33 MP Full Frame Exmor R BSI CMOS',
      videoOrOutput: '4K 60fps · 10-bit 4:2:2 · S-Cinetone / S-Log3',
      stabilizationOrSpeed: '5.5-stop ichki IBIS + 759 nuqtali Real-time Eye AF',
      weight: '658 g',
      idealFor: "To'y va tadbirlar, tijoriy video va professional fotosessiya",
      simpleExplanation:
        'Full Frame (katta matritsa) qorong‘u to‘yxona va kechki sharoitda shovqinsiz tiniq tasvir beradi; 10-bit rang esa videoni montajda bo‘yashda keng imkoniyat ochadi.',
    },
    strengths: {
      sensorAndQuality:
        '33 MP Full Frame sensor: tungi va kam yorug‘likdagi tadbirlar uchun yuqori dinamik diapazon va toza detal.',
      videoCapability:
        '4K 60fps 10-bit 4:2:2, S-Cinetone kino rang profili hamda inson va ko‘zni soniyada ushlaydigan tezkor avtofokus.',
      idealUser:
        "To'y fotograf-videograflari, reklama studiyalari va bitta apparatda ham foto, ham video oladigan mutaxassislar uchun ideal.",
    },
    crossSellIds: ['sony-24-70-gm2', 'sony-50-18', 'sony-tough-128', 'smallrig-fz100', 'dji-mic-2'],
  },
  {
    id: 'canon-r6-ii',
    brand: 'Canon',
    name: 'Canon EOS R6 Mark II (Body)',
    category: 'camera',
    categoryLabel: 'Tezkor Full Frame kamera',
    condition: 'Yangi',
    conditionNote: 'Korobka, rasmiy komplekt',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 2190,
    inStock: true,
    visualType: 'camera',
    mount: 'Canon RF',
    specs: {
      sensorOrType: '24.2 MP Full Frame CMOS',
      videoOrOutput: '4K 60fps (6K dan oversampling) · 10-bit C-Log 3',
      stabilizationOrSpeed: '8-stop gacha IBIS + 40 kadr/s elektron zatvor',
      weight: '670 g',
      idealFor: "Dinamik to'y syomkalari, portret va tezkor reportaj",
      simpleExplanation:
        '8-stop stabilizatsiya qo‘ldan shtativsiz olganda ham tebranishni deyarli yo‘qotadi, Canon ranglari esa teri tusini tabiiy va yoqimli chiqaradi.',
    },
    strengths: {
      sensorAndQuality:
        '24.2 MP Full Frame sensor va Canon ning tabiiy teri ranglari — portret va reportajlarda minimal rang tuzatish talab qiladi.',
      videoCapability:
        '6K dan siqilgan o‘tkir 4K 60fps video, qirqimsiz (uncropped) keng burchak va Dual Pixel CMOS AF II avtofokus.',
      idealUser:
        'Tezkor reportaj, to‘y marosimlari va qo‘ldan barqaror video olishni xohlaydigan gibrid ijodkorlar uchun.',
    },
    crossSellIds: ['canon-rf-50-18', 'canon-rf-24-70', 'sony-tough-128', 'smallrig-lpe6nh', 'dji-rs4-pro'],
  },
  {
    id: 'fujifilm-gfx-100s2',
    brand: 'Fujifilm',
    name: 'Fujifilm GFX 100S II (Body)',
    category: 'camera',
    categoryLabel: 'Medium Format studiya flagmani',
    condition: 'Yangi',
    conditionNote: 'Korobka, rasmiy kafolat',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 4850,
    inStock: true,
    imageUrl: '/src/assets/images/gear_canon_r6ii_1797090358517.jpg',
    visualType: 'camera',
    mount: 'Fujifilm G',
    specs: {
      sensorOrType: '102 MP Medium Format (43.8 × 32.9 mm)',
      videoOrOutput: '4K 30fps 10-bit 4:2:2 F-Log2',
      stabilizationOrSpeed: '8-stop 5-o‘qli IBIS + AI obyekt tanish',
      weight: '883 g',
      idealFor: 'Studiya fotosessiyasi, moda, bilbord va katalog reklama',
      simpleExplanation:
        'Medium Format Full Frame dan ham 1.7 baravar katta sensor bo‘lib, katta bannerlar va tijoriy portretlarda mislsiz hajm va detal beradi.',
    },
    strengths: {
      sensorAndQuality:
        '102 MP Medium Format sensor: 16-bit RAW fayllar, chuqur rang o‘tishlari va studiyada maksimal aniqlik.',
      videoCapability:
        '4K 30fps 10-bit F-Log2 kino profili va 8-stop stabilizatsiya bilan studiya reklama roliklari uchun mos.',
      idealUser:
        'Tijoriy moda fotograflari, reklama studiyalari va yirik formatli bosma loyihalar uchun.',
    },
    crossSellIds: ['sony-tough-128', 'godox-sl60iid', 'ulanzi-zero-y'],
  },
  {
    id: 'fujifilm-xt5',
    brand: 'Fujifilm',
    name: 'Fujifilm X-T5 + XF 18-55mm Kit',
    category: 'camera',
    categoryLabel: 'APS-C klassik kamera',
    condition: 'Yangi',
    conditionNote: 'Korobka, 18-55mm f/2.8-4 linzasi bilan',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 1890,
    inStock: true,
    imageUrl: '/src/assets/images/gear_fujifilm_xt5_1797090361253.jpg',
    visualType: 'camera',
    mount: 'Fujifilm X',
    specs: {
      sensorOrType: '40.2 MP APS-C X-Trans CMOS 5 HR',
      videoOrOutput: '6.2K 30fps / 4K 60fps · 10-bit F-Log2',
      stabilizationOrSpeed: '7-stop IBIS + 20 ta Film Simulation rejimi',
      weight: '557 g',
      idealFor: 'Sayohat, ko‘cha fotografiyasi, estetik bloging va portret',
      simpleExplanation:
        'O‘rnatilgan 20 ta kino plyonka rang rejimlari (Film Simulation) tufayli rasmlarni uzoq tahrirlamasdan darhol chiroyli rangda ulashish mumkin.',
    },
    strengths: {
      sensorAndQuality:
        '40.2 MP APS-C sensor va mexanik boshqaruv g‘ildiraklari — ixcham korpusda yuqori detallashuv.',
      videoCapability:
        '6.2K 30fps va 4K 60fps 10-bit video yozuvi hamda 7-stop ichki stabilizatsiya.',
      idealUser:
        'Sayohat fotograflari, estetik Reels mualliflari va ixcham, zamonaviy retro kamera sevuvchilar uchun.',
    },
    crossSellIds: ['sony-tough-128', 'dji-rs3-mini', 'rode-videomic-go2', 'ulanzi-zero-y'],
  },
  {
    id: 'sony-zve10-ii',
    brand: 'Sony',
    name: 'Sony ZV-E10 II + 16-50mm Kit',
    category: 'camera',
    categoryLabel: 'Bloging va Reels kamerasi',
    condition: 'Yangi',
    conditionNote: 'Korobka, linza bilan tayyor komplekt',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 1050,
    inStock: true,
    visualType: 'camera',
    mount: 'Sony E',
    specs: {
      sensorOrType: '26 MP APS-C (Crop) Exmor R',
      videoOrOutput: '4K 60fps · 10-bit 4:2:2 · Vertikal interfeys',
      stabilizationOrSpeed: 'Active Mode elektron stabilizatsiya + Product Showcase',
      weight: '377 g',
      idealFor: 'YouTube, Instagram Reels, TikTok va boshlang‘ich vlogerlar',
      simpleExplanation:
        'Crop (APS-C) sensor kamerani ancha yengil va arzonroq qiladi; telefonni burmasdan vertikal Reels olish uchun menyusi ham avtomatik moslashadi.',
    },
    strengths: {
      sensorAndQuality:
        '26 MP APS-C sensor va aylantiriladigan sensorli ekran — o‘zingizni ko‘rib tasvirga olish uchun qulay.',
      videoCapability:
        '4K 60fps 10-bit video, S-Cinetone ranglari va mahsulotni kameraga ko‘rsatganda fokusni darhol o‘tkazuvchi Product Showcase rejimi.',
      idealUser:
        'YouTube va Reels blogerlar, onlayn kurs mualliflari hamda boshlang‘ich video ijodkorlar uchun eng yengil yechim.',
    },
    crossSellIds: ['sony-50-18', 'dji-mic-2', 'dji-rs3-mini', 'sony-tough-128', 'smallrig-fz100'],
  },
  {
    id: 'canon-r50-kit',
    brand: 'Canon',
    name: 'Canon EOS R50 + RF-S 18-45mm',
    category: 'camera',
    categoryLabel: "Boshlang'ich gibrid kamera",
    condition: 'Yangi',
    conditionNote: 'Korobka, universal linza bilan',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 780,
    inStock: true,
    visualType: 'camera',
    mount: 'Canon RF',
    specs: {
      sensorOrType: '24.2 MP APS-C CMOS',
      videoOrOutput: '4K 30fps (6K dan oversampling) · Full HD 120fps',
      stabilizationOrSpeed: 'Dual Pixel CMOS AF II + 15 kadr/s',
      weight: '375 g',
      idealFor: "Boshlang'ich o'rganish, sayohat va oilaviy syomkalar",
      simpleExplanation:
        'Boshqaruv interfeysi tushunarli maslahatlar bilan berilgan — fotografiyani noldan o‘rganayotganlar birinchi kundanoq sifatli kadr ola boshlaydi.',
    },
    strengths: {
      sensorAndQuality:
        '24.2 MP APS-C sensor va yengil 375 grammlik korpus — kun bo‘yi bo‘yinda olib yurish charchatmaydi.',
      videoCapability:
        'Qirqimsiz 4K 30fps video va sekinlashtirilgan Reels kadrlar uchun Full HD 120fps (FPS — soniyadagi kadrlar soni).',
      idealUser:
        'Birinchi professional kamerasini olayotgan o‘quvchilar, sayohatchilar va boshlang‘ich kontent yaratuvchilar uchun.',
    },
    crossSellIds: ['canon-rf-50-18', 'rode-videomic-go2', 'sony-tough-128', 'ulanzi-zero-y'],
  },
  {
    id: 'nikon-z6-iii',
    brand: 'Nikon',
    name: 'Nikon Z6 III (Body)',
    category: 'camera',
    categoryLabel: 'Tezkor Full Frame kamera',
    condition: 'Yangi',
    conditionNote: 'Korobka, rasmiy komplekt',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 2350,
    inStock: true,
    visualType: 'camera',
    mount: 'Nikon Z',
    specs: {
      sensorOrType: '24.5 MP Partially Stacked Full Frame',
      videoOrOutput: '6K 60fps N-RAW / 4K 120fps ichki yozuv',
      stabilizationOrSpeed: '8-stop VR stabilizatsiya + 5760k-dot yorqin EVF',
      weight: '760 g',
      idealFor: 'Sport, dinamik video, to‘y va kino loyihalar',
      simpleExplanation:
        'Partially Stacked sensor tez harakatlanayotgan obyektlarni qiyshaytirmasdan (rolling shuttersiz) ushlaydi va 4K 120fps sekinlashtirilgan video beradi.',
    },
    strengths: {
      sensorAndQuality:
        '24.5 MP Partially Stacked Full Frame sensor — tez o‘qish tezligi va keng dinamik diapazon.',
      videoCapability:
        'To‘g‘ridan-to‘g‘ri xotira kartasiga 6K 60fps N-RAW va 4K 120fps video yozish imkoniyati.',
      idealUser:
        'Kino va reklama videograflari, sport va to‘y syomkasi ustalari uchun.',
    },
    crossSellIds: ['sony-tough-128', 'dji-rs4-pro', 'dji-mic-2'],
  },
  {
    id: 'sony-a7-iii-used',
    brand: 'Sony',
    name: 'Sony Alpha A7 III (Body) — B/U',
    category: 'camera',
    categoryLabel: 'Tekshirilgan Full Frame (B/U)',
    condition: 'B/U',
    conditionNote: 'Probeg: 14,200 kadr · Servis tekshiruvidan o‘tgan',
    warranty: '1 yil do‘kon kafolati',
    priceUsd: 1280,
    inStock: true,
    visualType: 'camera',
    mount: 'Sony E',
    specs: {
      sensorOrType: '24.2 MP Full Frame Exmor R',
      videoOrOutput: '4K 30fps · 8-bit S-Log3 · Full HD 120fps',
      stabilizationOrSpeed: '5-o‘qli IBIS + 693 nuqtali avtofokus',
      weight: '650 g',
      idealFor: "Hamyonbop byudjetda Full Frame to'y va portret fotografiyasi",
      simpleExplanation:
        'Probegi bor-yo‘g‘i 14,200 kadr (resursi 200,000+ kadr) — yangi narxidan ancha arzon narxda haqiqiy Full Frame sifatini beradi.',
    },
    strengths: {
      sensorAndQuality:
        '24.2 MP Full Frame sensor: tungi to‘y va portretlarda hali ham o‘z sinfida ishonchli yetakchi.',
      videoCapability:
        '4K 30fps (6K dan olingan) va sekin kadrlar uchun Full HD 120fps yozuvi.',
      idealUser:
        '1300–1500$ byudjetda Full Frame kameraga o‘tmoqchi bo‘lgan fotograflar uchun eng to‘g‘ri tanlov.',
    },
    crossSellIds: ['sony-50-18', 'sigma-85-14-art', 'sony-tough-128', 'smallrig-fz100', 'godox-v1-pro'],
  },
  {
    id: 'sony-24-70-gm2',
    brand: 'Sony',
    name: 'Sony FE 24-70mm f/2.8 GM II',
    category: 'lens',
    categoryLabel: 'Flagman universal zum obyektiv',
    condition: 'Yangi',
    conditionNote: 'Korobka, g‘ilof va blenda bilan',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 2150,
    inStock: true,
    visualType: 'lens',
    mount: 'Sony E',
    specs: {
      sensorOrType: '24-70mm · Doimiy f/2.8 Diafragma',
      videoOrOutput: '4 ta XD Linear motor (shovqinsiz fokus)',
      stabilizationOrSpeed: 'Barcha fokus masofada chetlargacha o‘tkirlik',
      weight: '695 g',
      idealFor: "To'y, reportaj, intervyu va universal tijoriy syomka",
      simpleExplanation:
        'Diafragma (f/2.8) qanchalik kichik raqam bo‘lsa, obyektiv shuncha ko‘p yorug‘lik yutadi va orqa fonni chiroyli xiralashtiradi (boke).',
    },
    strengths: {
      sensorAndQuality:
        'G Master II optikasi: keng 24mm dan portret 70mm gacha bitta linzada maksimal tiniqlik.',
      videoCapability:
        'Minimal focus breathing (fokus o‘zgarganda kadr sakramaydi) va juda tez, jim avtofokus.',
      idealUser:
        'Ob’yektiv almashtirishga vaqt bo‘lmaydigan to‘y va tadbir ustalari uchun asosiy ishchi qurol.',
    },
    crossSellIds: ['sony-a7-iv', 'sony-tough-128'],
  },
  {
    id: 'sony-50-18',
    brand: 'Sony',
    name: 'Sony FE 50mm f/1.8',
    category: 'lens',
    categoryLabel: 'Fix portret obyektiv',
    condition: 'Yangi',
    conditionNote: 'Korobka, rasmiy kafolat',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 240,
    inStock: true,
    visualType: 'lens',
    mount: 'Sony E',
    specs: {
      sensorOrType: '50mm Fix · f/1.8 yorug‘ diafragma',
      videoOrOutput: 'Toza portret va kechki syomka',
      stabilizationOrSpeed: 'Ixcham va yengil korpus',
      weight: '186 g',
      idealFor: 'Portret, Reels va kam yorug‘likdagi fotosessiya',
      simpleExplanation:
        'Fix (zum qilmaydigan) 50mm linza kit linzaga qaraganda 3–4 baravar ko‘p yorug‘lik o‘tkazadi va orqa fonni professional darajada xiralashtiradi.',
    },
    strengths: {
      sensorAndQuality:
        'f/1.8 ochiq diafragma: kechqurun chiroqlar fonida yumshoq boke effekti yaratadi.',
      videoCapability:
        'Yengil 186 g vazni sabab stabilizator (gimbal) ustida ham oson balanslanadi.',
      idealUser:
        'Barcha Sony Full Frame va APS-C egalari uchun birinchi qo‘shimcha portret linza.',
    },
    crossSellIds: ['sony-a7-iv', 'sony-zve10-ii', 'sony-a7-iii-used'],
  },
  {
    id: 'sigma-85-14-art',
    brand: 'Sigma',
    name: 'Sigma 85mm f/1.4 DG DN Art (Sony E)',
    category: 'lens',
    categoryLabel: 'Pro portret fix obyektiv',
    condition: 'Yangi',
    conditionNote: 'Korobka, himoya sumkasi bilan',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 1090,
    inStock: true,
    visualType: 'lens',
    mount: 'Sony E',
    specs: {
      sensorOrType: '85mm Fix · f/1.4 ultra-yorug‘ diafragma',
      videoOrOutput: 'Tezkor stepping motor AF',
      stabilizationOrSpeed: 'Diafragma boshqaruv halqasi + namlikdan himoya',
      weight: '630 g',
      idealFor: "Kelin-kuyov fotosessiyasi, studiya va tashqi portretlar",
      simpleExplanation:
        '85mm f/1.4 inson yuz proporsiyasini buzmaydi va orqa fonni kremdek mayin ajratib beradi.',
    },
    strengths: {
      sensorAndQuality:
        'f/1.4 yorug‘lik kuchi va Art seriya aniqligi — ko‘z kiprigigacha tiniq fokus.',
      videoCapability:
        'Silent AF motori bilan kinematografik portret kadrlari uchun qulay.',
      idealUser:
        'To‘y fotograflari va studiya portretchilari uchun eng sevimli 85mm linza.',
    },
    crossSellIds: ['sony-a7-iv', 'sony-a7-iii-used'],
  },
  {
    id: 'canon-rf-50-18',
    brand: 'Canon',
    name: 'Canon RF 50mm f/1.8 STM',
    category: 'lens',
    categoryLabel: 'Ixcham portret obyektiv',
    condition: 'Yangi',
    conditionNote: 'Korobka, rasmiy kafolat',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 210,
    inStock: true,
    visualType: 'lens',
    mount: 'Canon RF',
    specs: {
      sensorOrType: '50mm Fix · f/1.8 STM',
      videoOrOutput: 'Silliq va jim STM fokus motori',
      stabilizationOrSpeed: '16 sm minimal fokus masofasi',
      weight: '160 g',
      idealFor: 'Portret, kundalik bloging va kechki suratga olish',
      simpleExplanation:
        'Canon R50 va R6 Mark II uchun hamyonbop, ammo natijasi darhol ko‘rinadigan yorug‘ portret obyektiv.',
    },
    strengths: {
      sensorAndQuality:
        'f/1.8 diafragma bilan toza orqa fon xiralashishi va yorug‘ kadrlar.',
      videoCapability:
        'STM motori video yozayotganda fokus tovushini mikrofonga chiqarmaydi.',
      idealUser:
        'Canon EOS R seriyali kamera egalari uchun eng yaxshi birinchi fix linza.',
    },
    crossSellIds: ['canon-r6-ii', 'canon-r50-kit'],
  },
  {
    id: 'canon-rf-24-70',
    brand: 'Canon',
    name: 'Canon RF 24-70mm f/2.8L IS USM — B/U',
    category: 'lens',
    categoryLabel: 'L-seriya universal zum (B/U)',
    condition: 'B/U',
    conditionNote: 'Ideal holatda · Linza shishasi toza, tirnalishsiz',
    warranty: '6 oy do‘kon kafolati',
    priceUsd: 1750,
    inStock: true,
    visualType: 'lens',
    mount: 'Canon RF',
    specs: {
      sensorOrType: '24-70mm · f/2.8L Nano USM',
      videoOrOutput: '5-stop optik IS stabilizatsiya',
      stabilizationOrSpeed: 'Tezkor Nano USM avtofokus',
      weight: '900 g',
      idealFor: "Professional to'y va reportaj syomkalari",
      simpleExplanation:
        'Ichki optik stabilizatsiya (IS) kamera stabilizatsiyasi bilan birlashib, qo‘ldan olingan videoni yanada silliq qiladi.',
    },
    strengths: {
      sensorAndQuality:
        'Canon L-seriya himoyalangan korpus va doimiy f/2.8 yorug‘lik kuchi.',
      videoCapability:
        'Nano USM tezkor fokus va 5-stop optik stabilizatsiya.',
      idealUser:
        'Canon R6 Mark II bilan professional to‘y va tijoriy ishlaydiganlar uchun.',
    },
    crossSellIds: ['canon-r6-ii'],
  },
  {
    id: 'dji-rs4-pro',
    brand: 'DJI',
    name: 'DJI RS 4 Pro Combo',
    category: 'stabilizer_drone',
    categoryLabel: '3-o‘qli professional stabilizator',
    condition: 'Yangi',
    conditionNote: 'Korobka, Focus Pro motor va chemodan bilan',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 980,
    inStock: true,
    imageUrl: '/src/assets/images/gear_dji_ronin_mic_1797090359313.jpg',
    visualType: 'gimbal',
    specs: {
      sensorOrType: '4.5 kg gacha yuk ko‘tarish · Uglerod tolali',
      videoOrOutput: '2-avlod vertikal syomka rejimi (qo‘shimcha qisqichsiz)',
      stabilizationOrSpeed: '4-avlod RS Stabilizatsiya + 13 soat batareya',
      weight: '1.24 kg',
      idealFor: "Kino, to'y, klip va og‘ir Full Frame komplektlar",
      simpleExplanation:
        'Stabilizator yurib yoki yugurib video olayotganda qo‘l silkinishini to‘liq yutadi; bir harakatda gorizontaldan vertikal Reels rejimiga o‘tadi.',
    },
    strengths: {
      sensorAndQuality:
        'Uglerod tolali yengil qo‘llar 4.5 kg gacha bo‘lgan katta linzali kameralarni bemalol ko‘taradi.',
      videoCapability:
        'Tezkor vertikal rejim, Bluetooth simsiz yozuv tugmasi va LiDAR fokus bilan moslik.',
      idealUser:
        'To‘y videograflari, klipmeykerlar va og‘ir Full Frame kameralar bilan ishlovchilar uchun.',
    },
    crossSellIds: ['dji-mic-2', 'sony-a7-iv', 'canon-r6-ii'],
  },
  {
    id: 'dji-rs3-mini',
    brand: 'DJI',
    name: 'DJI RS 3 Mini',
    category: 'stabilizer_drone',
    categoryLabel: 'Yengil 3-o‘qli stabilizator',
    condition: 'Yangi',
    conditionNote: 'Korobka, rasmiy kafolat',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 310,
    inStock: true,
    visualType: 'gimbal',
    specs: {
      sensorOrType: '2 kg gacha yuk ko‘tarish · 795 g vazn',
      videoOrOutput: 'Native Vertikal Reels rejimi',
      stabilizationOrSpeed: 'Bluetooth kamera boshqaruvi',
      weight: '795 g',
      idealFor: 'Reels, YouTube vlog, sayohat va yengil kameralar',
      simpleExplanation:
        'O‘zi atigi 795 gramm bo‘lib, Sony ZV-E10 II, Canon R50 yoki Fujifilm X-T5 kabi kameralarni kun bo‘yi charchamasdan barqaror tutadi.',
    },
    strengths: {
      sensorAndQuality:
        'Sumkaga sig‘adigan ixcham o‘lcham va 2 kg gacha ishonchli yuk ko‘tarish.',
      videoCapability:
        'Vertikal Instagram Reels syomkalari uchun maxsus tezkor o‘rnatish.',
      idealUser:
        'Mobilografiya dan professional kameraga o‘tayotgan Reels va sayohat mualliflari uchun.',
    },
    crossSellIds: ['sony-zve10-ii', 'fujifilm-xt5', 'dji-mic-2'],
  },
  {
    id: 'dji-air-3',
    brand: 'DJI',
    name: 'DJI Air 3 Fly More Combo (RC 2)',
    category: 'stabilizer_drone',
    categoryLabel: 'Ikkitalik kamerali dron',
    condition: 'Yangi',
    conditionNote: 'Korobka, 3 ta batareya va ekranli pult bilan',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 1390,
    inStock: true,
    visualType: 'drone',
    specs: {
      sensorOrType: '24mm keng + 70mm 3x telefoto 1/1.3" CMOS',
      videoOrOutput: '4K 60fps HDR · 4K 100fps · 10-bit D-Log M',
      stabilizationOrSpeed: '46 daqiqa parvoz + 360° to‘siqlardan qochish',
      weight: '720 g',
      idealFor: "To'y kortejlari, arxitektura, sayohat va reklama",
      simpleExplanation:
        'Ikkita kamera (keng va 3x yaqinlashtiruvchi) bitta dronda — bino va mashinalarni xavfsiz masofadan kino kabi yaqin olish imkonini beradi.',
    },
    strengths: {
      sensorAndQuality:
        'Ikkala kamerada ham bir xil 1/1.3" sensor — rang va sifat o‘tishida farq bo‘lmaydi.',
      videoCapability:
        '4K 100fps sekin kadrlar, vertikal 2.7K yozuv va 10-bit D-Log M rang profili.',
      idealUser:
        'Event videograflar, qurilish/ko‘chmas mulk reklamasi va sayohatchilar uchun.',
    },
    crossSellIds: ['sony-tough-128'],
  },
  {
    id: 'dji-mic-2',
    brand: 'DJI',
    name: 'DJI Mic 2 (2 TX + 1 RX + Charging Case)',
    category: 'lighting_audio',
    categoryLabel: 'Simsiz professional mikrofon',
    condition: 'Yangi',
    conditionNote: 'Korobka, quvvatlagich qutisi bilan',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 340,
    inStock: true,
    imageUrl: '/src/assets/images/gear_dji_ronin_mic_1797090359313.jpg',
    visualType: 'mic',
    specs: {
      sensorOrType: '2 ta uzatuvchi (TX) + 1 ta qabul qiluvchi (RX)',
      videoOrOutput: '32-bit Float ichki yozuv + aqlli shovqin bosish',
      stabilizationOrSpeed: '250 metrgacha masofa · 18 soat ishlash',
      weight: '28 g (TX)',
      idealFor: 'Intervyu, YouTube, Reels, podkast va to‘y ovozi',
      simpleExplanation:
        '32-bit Float texnologiyasi ovoz baland bo‘lib ketganda ham (masalan kulgi yoki baqiriqda) tovush buzilishidan saqlaydi; shovqinli ko‘chada ham ovoz toza chiqadi.',
    },
    strengths: {
      sensorAndQuality:
        'Ikki kishilik intervyu uchun tayyor komplekt, Bluetooth orqali telefonga ham ulanadi.',
      videoCapability:
        'Har bir mikrofonda 8 GB ichki xotira va 32-bit Float zaxira yozuvi.',
      idealUser:
        'Sifatli ovozsiz video bo‘lmaydi deydigan barcha YouTube, Reels va intervyu mualliflari uchun.',
    },
    crossSellIds: ['sony-zve10-ii', 'sony-a7-iv'],
  },
  {
    id: 'rode-videomic-go2',
    brand: 'Rode',
    name: 'Rode VideoMic GO II',
    category: 'lighting_audio',
    categoryLabel: 'Kamera usti yo‘naltirilgan mikrofon',
    condition: 'Yangi',
    conditionNote: 'Korobka, shamoldan himoya (windshield) bilan',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 115,
    inStock: true,
    visualType: 'mic',
    specs: {
      sensorOrType: 'Supercardioid yo‘naltirilgan kondensator',
      videoOrOutput: '3.5mm TRS (kamera) + USB-C (telefon/PC)',
      stabilizationOrSpeed: 'Batareyasiz ishlaydi (kameradan quvvat oladi)',
      weight: '89 g',
      idealFor: 'Vlog, ko‘cha reportaji va uyda YouTube yozish',
      simpleExplanation:
        'Mikrofon faqat oldindagi tovushga e’tibor qaratib, yon va orqadagi keraksiz shovqinlarni kamaytiradi; zaryadlash shart emas.',
    },
    strengths: {
      sensorAndQuality:
        'Atigi 89 gramm vazn — kamerani og‘irlashtirmaydi va zaryad tugash xavfi yo‘q.',
      videoCapability:
        'Ham kameraga (3.5mm), ham kompyuter/smartfonga (USB-C) to‘g‘ridan-to‘g‘ri ulanadi.',
      idealUser:
        'Boshlang‘ich blogerlar va ixcham reportaj komplekti yig‘ayotganlar uchun.',
    },
    crossSellIds: ['canon-r50-kit', 'fujifilm-xt5'],
  },
  {
    id: 'godox-sl60iid',
    brand: 'Godox',
    name: 'Godox SL60IID + Octabox 95cm Komplekt',
    category: 'lighting_audio',
    categoryLabel: 'Studiya LED chiroq komplekti',
    condition: 'Yangi',
    conditionNote: 'Chiroq + 95cm softbox + 2.8m shtativ',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 235,
    inStock: true,
    visualType: 'light',
    specs: {
      sensorOrType: '70W kunduzgi 5600K LED · CRI 96+ / TLCI 97+',
      videoOrOutput: 'Sokin sovutish tizimi + Bowens bayoneti',
      stabilizationOrSpeed: 'Bluetooth Godox Light ilovasidan boshqaruv',
      weight: '1.43 kg',
      idealFor: 'YouTube studiya, onlayn darslar, Reels va portret',
      simpleExplanation:
        'CRI 96+ rang uzatish indeksi kiyim va teri rangini tabiiy ko‘rsatadi; katta 95cm softbox esa yuzdagi qattiq soyalarni yumshatadi.',
    },
    strengths: {
      sensorAndQuality:
        'Yumshoq studiya yorug‘ligi hatto o‘rtacha kameradan ham kino darajasidagi tasvir olishga yordam beradi.',
      videoCapability:
        'Jim ventilyator ovozni buzmaydi, yorug‘lik miltillamaydi (flicker-free).',
      idealUser:
        'Uyda yoki ofisda YouTube studiya va mahsulot syomkasi tashkil qilmoqchi bo‘lganlar uchun.',
    },
    crossSellIds: ['sony-zve10-ii', 'dji-mic-2'],
  },
  {
    id: 'godox-v1-pro',
    brand: 'Godox',
    name: 'Godox V1 Pro (Sony / Canon uchun)',
    category: 'lighting_audio',
    categoryLabel: 'Dumaloq boshli spishka',
    condition: 'Yangi',
    conditionNote: 'Korobka, litiy batareya va zaryadlovchi bilan',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 295,
    inStock: true,
    visualType: 'light',
    specs: {
      sensorOrType: '76Ws dumaloq boshli TTL spishka',
      videoOrOutput: '100 ta uzluksiz chaqnash (qizimasdan)',
      stabilizationOrSpeed: '1.5 soniya qayta quvvatlanish + qo‘shimcha mini fill chiroq',
      weight: '580 g',
      idealFor: "To'y, banket va tungi tadbir fotosessiyalari",
      simpleExplanation:
        'Dumaloq bosh yorug‘likni to‘rtburchak spishkalarga qaraganda bir tekis va yumshoq tarqatadi, batareyasi esa bir zaryadda 500+ kadrga yetadi.',
    },
    strengths: {
      sensorAndQuality:
        'Yumshoq yorug‘lik va old tomondagi qo‘shimcha kichik chiroq portret ko‘zlarida jonli nur hosil qiladi.',
      videoCapability:
        'Tez qayta zaryadlanishi sabab to‘ydagi muhim lahzalarni o‘tkazib yubormaysiz.',
      idealUser:
        'To‘y va tadbir fotograflari uchun asosiy yoki zaxira spishka.',
    },
    crossSellIds: ['sony-a7-iv', 'sony-a7-iii-used', 'canon-r6-ii'],
  },
  {
    id: 'sony-tough-128',
    brand: 'Sony',
    name: 'Sony Tough SF-G 128GB SDXC UHS-II',
    category: 'accessory',
    categoryLabel: 'Tezkor xotira kartasi (300MB/s)',
    condition: 'Yangi',
    conditionNote: 'V90 sinf · Zarba va suvga chidamli',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 185,
    inStock: true,
    visualType: 'memory',
    specs: {
      sensorOrType: '128GB UHS-II · V90 Video Speed Class',
      videoOrOutput: 'O‘qish 300 MB/s · Yozish 299 MB/s',
      stabilizationOrSpeed: '4K 60fps 10-bit va 8K video uchun kafolatlangan',
      weight: '2 g',
      idealFor: 'Sony A7 IV, Canon R6 II, Fujifilm X-T5, Nikon Z6 III',
      simpleExplanation:
        'Oddiy sekin karta 4K 10-bit videoni yozishda to‘xtab qolishi mumkin; UHS-II V90 karta esa eng og‘ir video va seriyali fotoni muammosiz yozadi.',
    },
    strengths: {
      sensorAndQuality:
        'Ribless (qovurg‘asiz) monolit korpus — uyaga kirib-chiqishda sinib ketmaydi.',
      videoCapability:
        '299 MB/s doimiy yozish tezligi barcha 4K 60fps/120fps formatlarni ko‘taradi.',
      idealUser:
        'Zamonaviy gibrid kameralar egalari uchun majburiy xavfsiz xotira kartasi.',
    },
    crossSellIds: [],
  },
  {
    id: 'smallrig-fz100',
    brand: 'Sony',
    name: 'SmallRig NP-FZ100 USB-C Batareya',
    category: 'accessory',
    categoryLabel: 'Qo‘shimcha akkumulyator',
    condition: 'Yangi',
    conditionNote: 'To‘g‘ridan-to‘g‘ri Type-C dan quvvatlanadi',
    warranty: '6 oy kafolat',
    priceUsd: 55,
    inStock: true,
    visualType: 'battery',
    specs: {
      sensorOrType: '2400 mAh · Sony A7 IV / A7 III / ZV-E10 II uchun',
      videoOrOutput: 'USB-C to‘g‘ridan-to‘g‘ri zaryadlash porti',
      stabilizationOrSpeed: 'To‘liq dekodlangan (kamerada foizni aniq ko‘rsatadi)',
      weight: '82 g',
      idealFor: 'Uzoq syomka kuni va powerbank dan zaryadlash',
      simpleExplanation:
        'Alohida zaryadlagich olib yurmasdan oddiy telefon Type-C kabeli orqali zaryadlash mumkin.',
    },
    strengths: {
      sensorAndQuality:
        'Yuqori sig‘imli 2400 mAh element — to‘y yoki kunlik syomkada qo‘shimcha ishonch.',
      videoCapability:
        '2.5 soatda to‘liq quvvatlanadi va kamera ekranida xatolik chiqarmaydi.',
      idealUser:
        'Sony A7 IV, A7 III va ZV-E10 II egalari uchun zarur zaxira batareya.',
    },
    crossSellIds: [],
  },
  {
    id: 'smallrig-lpe6nh',
    brand: 'Canon',
    name: 'SmallRig LP-E6NH USB-C Batareya',
    category: 'accessory',
    categoryLabel: 'Canon qo‘shimcha akkumulyator',
    condition: 'Yangi',
    conditionNote: 'USB-C portli · Canon R6 II / R5 uchun',
    warranty: '6 oy kafolat',
    priceUsd: 55,
    inStock: true,
    visualType: 'battery',
    specs: {
      sensorOrType: '2400 mAh · Canon EOS R6 II / R7 / R5 uchun',
      videoOrOutput: 'USB-C to‘g‘ridan-to‘g‘ri zaryadlash',
      stabilizationOrSpeed: 'To‘liq dekodlangan chip',
      weight: '80 g',
      idealFor: 'Uzoq tadbir va sayohat syomkalari',
      simpleExplanation:
        'Bitta qo‘shimcha batareya syomka o‘rtasida kamera o‘chib qolish xavfini yo‘qotadi.',
    },
    strengths: {
      sensorAndQuality:
        '2400 mAh yuqori sig‘im va Type-C orqali tezkor quvvatlash.',
      videoCapability:
        '4K 60fps video yozishda quvvat zaxirasini ikki baravar oshiradi.',
      idealUser:
        'Canon EOS R6 Mark II va R5 foydalanuvchilari uchun.',
    },
    crossSellIds: [],
  },
  {
    id: 'ulanzi-zero-y',
    brand: 'Ulanzi',
    name: 'Ulanzi Zero Y Karbon Shtativ',
    category: 'accessory',
    categoryLabel: 'Yengil karbon sayohat shtativi',
    condition: 'Yangi',
    conditionNote: 'Korobka, g‘ilof bilan',
    warranty: '1 yil rasmiy kafolat',
    priceUsd: 260,
    inStock: true,
    visualType: 'tripod',
    specs: {
      sensorOrType: 'Karbon tola · 156 sm maksimal balandlik',
      videoOrOutput: '18 kg gacha yuk ko‘tarish · Arca-Swiss bosh',
      stabilizationOrSpeed: 'Yig‘ilganda atigi 42 sm',
      weight: '1.1 kg',
      idealFor: 'Sayohat, studiya, tungi peyzaj va intervyu',
      simpleExplanation:
        'Karbon tola alyuminiydan yengilroq, ammo shamolda tebranishni yaxshiroq so‘ndiradi — ryukzakka osongina sig‘adi.',
    },
    strengths: {
      sensorAndQuality:
        '1.1 kg og‘irlikdagi karbon konstruksiya uzoq safarlarda yuk bo‘lmaydi.',
      videoCapability:
        'Markaziy ustun tez yechiladi va past rakursda suratga olish imkonini beradi.',
      idealUser:
        'Sayohat, studiya va intervyu syomkalari uchun universal tayanch.',
    },
    crossSellIds: [],
  },
];

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

export function formatUzs(amountUsd: number, rate: number): string {
  const uzs = Math.round((amountUsd * rate) / 1000) * 1000;
  return `${uzs.toLocaleString('uz-UZ').replace(/,/g, ' ')} so'm`;
}
