import { ArrowLeft } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { HERO_MEDIA } from '../data/cafeMedia';

interface HeroSectionProps {
  onOpenReservation: () => void;
}

export function HeroSection({ onOpenReservation }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="border-b border-[#DADAD2] bg-[#F5F5F2]"
    >
      <div className="mx-auto max-w-[1280px] px-4 py-7 sm:px-6 sm:py-14 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="animate-fade-up flex flex-col justify-between lg:col-span-6 lg:py-2">
            <div>
              <p className="text-xs sm:text-sm font-medium text-[#6E7571] tracking-normal">
                {CAFE_INFO.district}
                <span aria-hidden="true" className="mx-2">·</span>
                <span>معماری دههٔ چهل خورشیدی</span>
              </p>

              <h1 className="mt-4 sm:mt-5 font-editorial text-3xl font-bold leading-[1.35] text-[#141716] sm:text-5xl lg:text-[3.35rem]">
                عطرِ قهوه‌خانه‌ای نو، زیر سایهٔ یک نارونِ چهل‌ساله
              </h1>

              <p className="mt-4 sm:mt-6 max-w-xl text-sm sm:text-[17px] leading-[1.85] text-[#484E4B]">
                در حیاطِ بازسازی‌شدهٔ خانه‌ای از دههٔ چهل خورشیدی، دانه‌های تک‌خاستگاه را هر هفته
                به‌صورت خُرد برشته می‌کنیم و با عطرهای بومی ایران و نانِ خمیرترشِ صبحگاهی همراه
                می‌سازیم.
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center bg-[#193B2F] px-7 py-3.5 text-sm font-medium text-[#F5F5F2] transition-colors duration-150 hover:bg-[#122B22] whitespace-nowrap shrink-0"
                >
                  مشاهدهٔ منوی فصل
                </a>
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="inline-flex items-center gap-2 py-2.5 text-sm font-medium text-[#141716] underline-offset-8 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>رزرو میز در حیاط</span>
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-7 sm:mt-10 border-t border-[#DADAD2] pt-5 sm:pt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6">
              <div>
                <p className="text-xs text-[#6E7571]">ساعات میزبانی</p>
                <p className="mt-1 text-sm font-semibold text-[#141716] tabular-fa">
                  ۸:۰۰ تا ۲۳:۳۰
                </p>
              </div>
              <div>
                <p className="text-xs text-[#6E7571]">برشته‌کاری در محل</p>
                <p className="mt-1 text-sm font-semibold text-[#141716]">
                  تک‌خاستگاه · هفتگی
                </p>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <p className="text-xs text-[#6E7571]">نانوایی صبحگاهی</p>
                <p className="mt-1 text-sm font-semibold text-[#141716]">
                  خمیرترش و شیرینی تازه
                </p>
              </div>
            </div>
          </div>

          <div className="animate-fade-in lg:col-span-6">
            <figure className="relative h-full overflow-hidden bg-[#ECECE7]">
              <img
                src={HERO_MEDIA.src}
                alt={HERO_MEDIA.alt}
                className="aspect-[4/3] w-full object-cover lg:aspect-auto lg:h-full lg:min-h-[480px]"
              />
              <figcaption className="border-t border-[#DADAD2] bg-[#F5F5F2] px-4 py-3 text-xs text-[#484E4B] flex items-center justify-between gap-4">
                <span>حیاط مرکزی · خانهٔ ناروَن</span>
                <span className="text-[#6E7571]">فضای باز و سالن آرام</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
