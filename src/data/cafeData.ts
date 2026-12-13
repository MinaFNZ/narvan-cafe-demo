export type MenuCategoryId =
  | 'all'
  | 'espresso-brew'
  | 'signatures'
  | 'bakery'
  | 'breakfast';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'all'>;
  categoryLabel: string;
  description: string;
  originOrNote: string;
  priceToman: number;
  featured?: boolean;
  seasonal?: boolean;
  vegan?: boolean;
}

export interface CraftMethod {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  description: string;
  specs: Array<{ label: string; value: string }>;
}

export interface GalleryFrame {
  id: string;
  title: string;
  caption: string;
  locationNote: string;
}

export interface OpeningHourRow {
  days: string;
  hours: string;
  note?: string;
}

export const CAFE_INFO = {
  name: 'کافه ناروَن',
  fullName: 'کافه و برشته‌کاری ناروَن',
  district: 'محلهٔ فرضی باغ‌سرو · خانهٔ ناروَن',
  address: 'خیابان فرضی باغ‌سرو، کوچهٔ ناروَن، پلاک ۰ (نشانی نمایشی)',
  phone: '۰۲۱-۰۰۰۰۰۰۰۰',
  instagramHandle: '@narvan.cafe.demo',
  email: 'hello@narvan-demo.example',
  hoursSummary: 'همه‌روزه از ۸:۰۰ تا ۲۳:۳۰',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'all', label: 'همهٔ منو' },
  { id: 'signatures', label: 'نوشیدنی‌های امضایی' },
  { id: 'espresso-brew', label: 'اسپرسو و دمی' },
  { id: 'bakery', label: 'نان و شیرینی' },
  { id: 'breakfast', label: 'صبحانه و میان‌وعده' },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'saffron-cardamom-tonic',
    name: 'تونیک زعفران و هل',
    category: 'signatures',
    categoryLabel: 'نوشیدنی امضایی',
    description: 'اسپرسو دوگانهٔ سرد بر پایهٔ عصارهٔ زعفران قائنات، هل سبز کوبیده و تونیک دست‌ساز با لبهٔ پسته.',
    originOrNote: 'سرد · خنک و معطر',
    priceToman: 215000,
    featured: true,
    seasonal: true,
    vegan: true,
  },
  {
    id: 'pistachio-cardamom-croissant',
    name: 'کروسان خمیرترش پسته و هل',
    category: 'bakery',
    categoryLabel: 'نان و شیرینی',
    description: 'خمیر چندلایهٔ تخمیر ۲۴ ساعته با کرهٔ محلی، کرم پستهٔ رفسنجان و لعاب عطرآگین هل.',
    originOrNote: 'پخت تازه هر صبح ساعت ۸',
    priceToman: 185000,
    featured: true,
    seasonal: false,
  },
  {
    id: 'gol-mohammadi-ruby-brew',
    name: 'دم‌نوش یاقوتِ آلبالو و گل‌محمدی',
    category: 'signatures',
    categoryLabel: 'نوشیدنی امضایی',
    description: 'دم‌کردهٔ آرام آلبالوی خشک کاشان، غنچهٔ گل‌محمدی نیاسر، بهارنارنج و چند دانه هل.',
    originOrNote: 'قوری شیشه‌ای · بدون کافئین',
    priceToman: 165000,
    featured: true,
    seasonal: true,
    vegan: true,
  },
  {
    id: 'v60-ethiopia-yirgacheffe',
    name: 'دمی دستی V60 — اتیوپی یرگاشف',
    category: 'espresso-brew',
    categoryLabel: 'اسپرسو و دمی',
    description: 'رُست روشن هفتگی نارون؛ عصاره‌گیری شفاف با نت‌های شکوفهٔ یاس، هلو سفید و ترنج.',
    originOrNote: 'شسته‌شده · ارتفاع ۲۰۵۰ متر',
    priceToman: 195000,
    vegan: true,
  },
  {
    id: 'cortado-house-blend',
    name: 'کورتادو برشتِ نارون',
    category: 'espresso-brew',
    categoryLabel: 'اسپرسو و دمی',
    description: 'اسپرسو دوگانهٔ ترکیب اختصاصی کلمبیا و برزیل با شیر تازه و بافت ابریشمی متعادل.',
    originOrNote: '۱۲۰ میلی‌لیتر · برشت مدیوم',
    priceToman: 145000,
  },
  {
    id: 'flat-white-single-origin',
    name: 'فلت وایت تک‌خاستگاه کلمبیا',
    category: 'espresso-brew',
    categoryLabel: 'اسپرسو و دمی',
    description: 'اسپرسو تک‌خاستگاه هویلا با یادآورهای فندق برشته و کارامل تیره در فنجان سرامیکی.',
    originOrNote: 'امکان سرو با شیر بادام یا جو دوسر',
    priceToman: 160000,
  },
  {
    id: 'cold-brew-bergamot',
    name: 'کلد برو ۱۶ ساعته با پوست ترنج',
    category: 'espresso-brew',
    categoryLabel: 'اسپرسو و دمی',
    description: 'عصاره‌گیری سرد در دمای کنترل‌شده به همراه خلال پوست ترنج تازه و یخ شفاف.',
    originOrNote: 'سرو سرد · کافئین متعادل',
    priceToman: 175000,
    seasonal: true,
    vegan: true,
  },
  {
    id: 'bahar-narenj-matcha',
    name: 'ماچا لاته بهارنارنج شیراز',
    category: 'signatures',
    categoryLabel: 'نوشیدنی امضایی',
    description: 'پودر ماچای درجه‌یک اوجی هم‌زده با ویسک بامبو، شیر جو دوسر و عطر طبیعی بهارنارنج.',
    originOrNote: 'گرم یا سرد · شیر جو دوسر',
    priceToman: 210000,
    vegan: true,
  },
  {
    id: 'tahini-date-latte',
    name: 'لاتهٔ ارده و خرمای بم',
    category: 'signatures',
    categoryLabel: 'نوشیدنی امضایی',
    description: 'اسپرسو با کرم اردهٔ بو دادهٔ یزد، شیرهٔ طبیعی خرما و کمی نمک دریایی.',
    originOrNote: 'گرم و مقوی · شیرینی طبیعی',
    priceToman: 190000,
  },
  {
    id: 'saffron-fig-tart',
    name: 'تارت انجیر سیاه و خامهٔ زعفرانی',
    category: 'bakery',
    categoryLabel: 'نان و شیرینی',
    description: 'پایهٔ بیسکویت بادامی، کرم پاتیسیر زعفرانی کم‌شیرین و انجیر تازهٔ استهبان.',
    originOrNote: 'محدودیت پخت روزانه',
    priceToman: 195000,
    seasonal: true,
  },
  {
    id: 'walnut-cinnamon-brioche',
    name: 'رول بریوش گردو و دارچین',
    category: 'bakery',
    categoryLabel: 'نان و شیرینی',
    description: 'خمیر کرهٔ نرم پیچیده با شکر قهوه‌ای، دارچین سیلان و مغز گردوی تویسرکان.',
    originOrNote: 'گرم در ساعات صبح و عصر',
    priceToman: 155000,
  },
  {
    id: 'sourdough-herbed-labneh',
    name: 'تُست خمیرترش، لبنهٔ چکیده و زیتون',
    category: 'breakfast',
    categoryLabel: 'صبحانه و میان‌وعده',
    description: 'دو برش نان روستایی خمیرترش تنوری با لبنهٔ محلی، نعناع خشک، زیتون ماری رودبار و روغن زیتون بکر.',
    originOrNote: 'سرو تا ساعت ۱۲:۰۰',
    priceToman: 245000,
  },
  {
    id: 'persian-courtyard-breakfast',
    name: 'بشقاب صبحانهٔ حیاط ناروَن',
    category: 'breakfast',
    categoryLabel: 'صبحانه و میان‌وعده',
    description: 'تخم‌مرغ آب‌پز عسلی، پنیر لیقوان، گردو، مربای به خانگی، گوجه گیلاسی کبابی و نان تازه.',
    originOrNote: 'همراه با چای لاهیجان یا امریکانو',
    priceToman: 320000,
  },
  {
    id: 'roasted-eggplant-panini',
    name: 'ساندویچ پنینی بادمجان کبابی و پستو ریحان',
    category: 'breakfast',
    categoryLabel: 'صبحانه و میان‌وعده',
    description: 'نان چاباتای دست‌ساز با بادمجان گریل‌شده، پستو ریحان بنفش و گردو.',
    originOrNote: 'مناسب میان‌وعده و ناهار سبک',
    priceToman: 265000,
    vegan: true,
  },
];

export const CRAFT_METHODS: CraftMethod[] = [
  {
    id: 'small-batch-roast',
    tabLabel: 'برشته‌کاری خُرد',
    title: 'رُست هفتگی در کارگاهِ پشت حیاط',
    subtitle: 'هر سه‌شنبه · تفت‌های ۶ کیلویی',
    description:
      'دانه‌های سبز قهوه را از مزارع تک‌خاستگاهِ اتیوپی، کلمبیا و کنیا انتخاب می‌کنیم و هر هفته در مقادیر کوچک برشته می‌کنیم تا اسیدیتهٔ لطیف و شیرینی طبیعی دانه، بدون تلخی سوخته در فنجان بنشیند.',
    specs: [
      { label: 'ظرفیت هر رُست', value: '۶ کیلوگرم' },
      { label: 'زمان استراحت دانه', value: '۷ تا ۱۰ روز' },
      { label: 'درجهٔ برشته‌کاری', value: 'روشن تا مدیوم' },
    ],
  },
  {
    id: 'hand-pour-v60',
    tabLabel: 'دم‌آوری دستی V60',
    title: 'دقتِ آب، دما و آهنگِ ریزش',
    subtitle: 'عصاره‌گیری شفاف و لایه‌لایه',
    description:
      'آبِ بارِ دمی نارون با سختی کنترل‌شده آماده می‌شود تا رایحه‌های گلی و میوه‌ای قهوه پنهان نمانند. هر سفارش دم‌آوری دستی روی ترازو و با زمان‌بندی سه‌مرحله‌ای پیش روی مهمان آماده می‌شود.',
    specs: [
      { label: 'نسبت قهوه به آب', value: '۱ به ۱۶' },
      { label: 'دمای آب', value: '۹۳ درجهٔ سانتی‌گراد' },
      { label: 'زمان کل دم‌آوری', value: '۲ دقیقه و ۴۵ ثانیه' },
    ],
  },
  {
    id: 'persian-botanicals',
    tabLabel: 'ترکیب‌های گیاهی ایران',
    title: 'ترکیب قهوه با عطرهای بومی',
    subtitle: 'زعفران، هل سبز، بهارنارنج و گل‌محمدی',
    description:
      'به‌جای شربت‌های صنعتی آماده، عصاره‌های گیاهی منو را هر روز با گل‌محمدی کاشان، زعفران قائنات، هل سبز و پوست ترنج تازه می‌گیریم تا کنار اسپرسو یا به‌صورت دمنوش مستقل بنشیند.',
    specs: [
      { label: 'زعفران', value: 'قائنات سرگل' },
      { label: 'گل‌محمدی و گلاب', value: 'برداشت بهار نیاسر' },
      { label: 'شیرین‌کنندهٔ طبیعی', value: 'شیرهٔ خرما و عسل کوهستان' },
    ],
  },
];

export const GALLERY_FRAMES: GalleryFrame[] = [
  {
    id: 'courtyard-elm',
    title: 'حیاطِ زیرِ درخت نارون',
    caption: 'سایهٔ چهل‌سالهٔ نارون بر سنگ‌فرش حیاط و میزهای تراورتن',
    locationNote: 'فضای باز · مناسب صبح و عصر',
  },
  {
    id: 'glass-salon',
    title: 'سالن شیشه‌ای و میزِ اشتراکی گردو',
    caption: 'نورِ روز از پنجره‌های تمام‌قدِ فولادی، مناسب مطالعه و کار آرام',
    locationNote: 'فضای سرپوشیده · ۲۴ صندلی',
  },
  {
    id: 'pour-over-bar',
    title: 'بارِ دم‌آوری دستی',
    caption: 'پیشخوان استیل و آماده‌سازی روزانهٔ قهوه‌های تک‌خاستگاه',
    locationNote: 'روبه‌روی حیاط مرکزی',
  },
  {
    id: 'botanical-table',
    title: 'دم‌نوش‌های دست‌چین فصل',
    caption: 'عصاره‌گیری آرام گل‌محمدی، آلبالو خشک و هل سبز در قوری شیشه‌ای',
    locationNote: 'مناسب عصر و شب',
  },
];

export const OPENING_HOURS: OpeningHourRow[] = [
  { days: 'شنبه تا چهارشنبه', hours: '۸:۰۰ تا ۲۳:۳۰' },
  { days: 'پنج‌شنبه و جمعه', hours: '۸:۳۰ تا ۲۴:۰۰', note: 'صبحانه تا ۱۲:۰۰' },
  { days: 'روزهای تعطیل رسمی', hours: '۹:۰۰ تا ۲۳:۳۰' },
];

export const SEATING_AREAS = [
  { id: 'courtyard', label: 'حیاط زیر درخت نارون' },
  { id: 'salon', label: 'سالن شیشه‌ای (فضای آرام)' },
  { id: 'bar', label: 'کنار بارِ قهوه' },
] as const;

export const RESERVATION_TIMES = [
  '۰۹:۰۰',
  '۱۱:۰۰',
  '۱۴:۰۰',
  '۱۷:۰۰',
  '۱۹:۳۰',
  '۲۱:۰۰',
] as const;

export const PICKUP_SLOTS = [
  '۱۵ دقیقهٔ دیگر',
  '۳۰ دقیقهٔ دیگر',
  '۴۵ دقیقهٔ دیگر',
  '۱ ساعت دیگر',
] as const;
