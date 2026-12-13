import heroCourtyardImg from '../assets/images/hero_narvan_courtyard.webp';
import saffronCardamomTonicImg from '../assets/images/menu_saffron_cardamom_tonic.webp';
import pistachioCroissantImg from '../assets/images/menu_pistachio_cardamom_croissant.webp';
import roasteryPouroverImg from '../assets/images/roastery_pourover_craft.webp';
import interiorSalonImg from '../assets/images/gallery_interior_salon.webp';
import botanicalInfusionImg from '../assets/images/gallery_botanical_infusion.webp';

export const HERO_MEDIA = {
  src: heroCourtyardImg,
  alt: 'حیاط آفتاب‌گیر کافه نارون با دیوار آجری قدیمی و سایه درخت نارون روی میز سنگی',
};

export const MENU_ITEM_IMAGES: Record<string, { src: string; alt: string }> = {
  'saffron-cardamom-tonic': {
    src: saffronCardamomTonicImg,
    alt: 'لیوان تونیک زعفران و هل سرد با پودر پسته و گلبرگ محمدی روی سنگ آهک',
  },
  'pistachio-cardamom-croissant': {
    src: pistachioCroissantImg,
    alt: 'کروسان طلایی با روکش پسته خردشده و لعاب هل در بشقاب سرامیکی دست‌ساز',
  },
  'gol-mohammadi-ruby-brew': {
    src: botanicalInfusionImg,
    alt: 'قوری شیشه‌ای دمنوش یاقوتی با غنچه‌های گل محمدی و دانه‌های هل روی سنگ تیره',
  },
};

export const CRAFT_IMAGES: Record<string, { src: string; alt: string }> = {
  'small-batch-roast': {
    src: roasteryPouroverImg,
    alt: 'باریستای کافه نارون در حال دم‌آوری دستی قهوه با کتری گردن‌غازی',
  },
  'hand-pour-v60': {
    src: interiorSalonImg,
    alt: 'فضای سالن شیشه‌ای کافه نارون با میز چوبی گردو و بار استیل قهوه',
  },
  'persian-botanicals': {
    src: botanicalInfusionImg,
    alt: 'قوری شیشه‌ای دمنوش یاقوتی با غنچه‌های گل محمدی و دانه‌های هل',
  },
};

export const GALLERY_IMAGES: Record<string, { src: string; alt: string }> = {
  'courtyard-elm': {
    src: heroCourtyardImg,
    alt: 'حیاط آفتاب‌گیر کافه نارون با دیوار آجری قدیمی و میز سنگی زیر درخت نارون',
  },
  'glass-salon': {
    src: interiorSalonImg,
    alt: 'نمای داخلی سالن کافه نارون با میز چوبی طویل و پنجره رو به حیاط سبز',
  },
  'pour-over-bar': {
    src: roasteryPouroverImg,
    alt: 'باریستا در حال دم کردن قهوه دمی در بار کافه نارون',
  },
  'botanical-table': {
    src: botanicalInfusionImg,
    alt: 'قوری دمنوش گیاهی سرخ‌رنگ با هل و گلبرگ محمدی روی سنگ تیره',
  },
};
