import { useState } from 'react';
import { CRAFT_METHODS } from '../data/cafeData';
import { CRAFT_IMAGES } from '../data/cafeMedia';

export function StoryAndCraftSection() {
  const [selectedCraftId, setSelectedCraftId] = useState(CRAFT_METHODS[0].id);

  const activeCraft =
    CRAFT_METHODS.find((method) => method.id === selectedCraftId) ?? CRAFT_METHODS[0];
  const activeImage = CRAFT_IMAGES[activeCraft.id];

  return (
    <>
      <section id="story" className="bg-[#193B2F] text-[#F5F5F2] py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium text-[#D6D9D5]">
                داستان خانهٔ ناروَن
                <span aria-hidden="true" className="mx-2">·</span>
                <span>تأسیس ۱۳۹۹</span>
              </p>
              <h2 className="mt-4 font-editorial text-3xl font-bold leading-[1.4] text-[#F5F5F2] sm:text-4xl">
                احیای یک خانهٔ دههٔ چهل در قلب شهر
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base leading-[1.9] text-[#E4E7E3]">
              <p>
                ناروَن از پیوند معماری آجر و بتُن قدیمی با فرهنگ قهوهٔ تخصصی شکل گرفت. وقتی
                عمارت و حیاط خانهٔ ناروَن را پس از سال‌ها سکوت باز کردیم، تنها بنای اصلی را نگه
                نداشتیم؛ درخت نارون کهن‌سال میان حیاط، محورِ چیدمان میزها و حال‌وهوای روزانهٔ کافه
                شد.
              </p>
              <p>
                در اینجا هیچ نوشیدنی‌ای با شتاب و شربت آماده سرو نمی‌شود. از تخمیر شبانهٔ خمیر
                کروسان‌ها تا عصاره‌گیری زعفران، گل‌محمدی کاشان و برشته‌کاری هفتگی دانه‌ها در
                کارگاه پشتی، همه‌چیز در مقیاس کوچک و متناسب با فصل آماده می‌شود.
              </p>

              <div className="pt-4 border-t border-[#F5F5F2]/20 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs text-[#C7CDC7]">بنای تاریخی</p>
                  <p className="mt-1 text-base font-semibold text-[#F5F5F2] tabular-fa">
                    بازسازی‌شده از ۱۳۴۳
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#C7CDC7]">ظرفیت حیاط و سالن</p>
                  <p className="mt-1 text-base font-semibold text-[#F5F5F2] tabular-fa">
                    ۴۶ مهمان هم‌زمان
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#C7CDC7]">منبع مواد اولیه</p>
                  <p className="mt-1 text-base font-semibold text-[#F5F5F2]">
                    کاشان، قائنات و رفسنجان
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="roastery" className="border-b border-[#DADAD2] bg-[#F5F5F2] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-medium text-[#6E7571]">
                کارگاه برشته‌کاری و بار دمی
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#141716] sm:text-4xl">
                پشت هر فنجان چه می‌گذرد
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="روش‌های برشته‌کاری و دم‌آوری"
              className="flex flex-wrap items-center gap-1.5 border border-[#DADAD2] bg-[#ECECE7] p-1"
            >
              {CRAFT_METHODS.map((method) => {
                const isSelected = method.id === activeCraft.id;
                return (
                  <button
                    key={method.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCraftId(method.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#F5F5F2] text-[#141716] shadow-xs'
                        : 'text-[#484E4B] hover:text-[#141716]'
                    }`}
                  >
                    {method.tabLabel}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch lg:gap-12">
            <div className="lg:col-span-6 overflow-hidden bg-[#ECECE7]">
              {activeImage && (
                <img
                  key={activeCraft.id}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  className="aspect-[4/3] w-full object-cover lg:h-full lg:min-h-[380px]"
                />
              )}
            </div>

            <div className="flex flex-col justify-between border border-[#DADAD2] bg-[#F5F5F2] p-6 sm:p-8 lg:col-span-6">
              <div>
                <p className="text-xs font-medium text-[#9A7835]">
                  {activeCraft.subtitle}
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-bold text-[#141716] sm:text-3xl">
                  {activeCraft.title}
                </h3>
                <p className="mt-4 text-base leading-[1.85] text-[#484E4B]">
                  {activeCraft.description}
                </p>
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-4 border-t border-[#DADAD2] pt-6 sm:grid-cols-3">
                {activeCraft.specs.map((spec) => (
                  <div key={spec.label}>
                    <dt className="text-xs text-[#6E7571]">{spec.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-[#141716] tabular-fa">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
