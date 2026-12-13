import { CAFE_INFO } from '../data/cafeData';

interface SiteFooterProps {
  onOpenReservation: () => void;
}

export function SiteFooter({ onOpenReservation }: SiteFooterProps) {
  return (
    <footer className="border-t border-[#DADAD2] bg-[#ECECE7]/50 text-[#141716]">
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:px-10 lg:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-3">
            <p className="font-editorial text-2xl font-bold text-[#141716]">
              {CAFE_INFO.fullName}
            </p>
            <p className="max-w-sm text-sm leading-7 text-[#484E4B]">
              قهوهٔ تک‌خاستگاه، نان و شیرینی خمیرترش روزانه و دم‌نوش‌های گیاهی ایران در حیاط
              عمارت بازسازی‌شدهٔ ناروَن.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <p className="text-xs font-medium text-[#6E7571]">بخش‌های سایت</p>
            <ul className="space-y-2 text-[#484E4B]">
              <li>
                <a href="#menu" className="hover:text-[#141716] transition-colors">
                  منوی فصل
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#141716] transition-colors">
                  داستان ما
                </a>
              </li>
              <li>
                <a href="#roastery" className="hover:text-[#141716] transition-colors">
                  کارگاه برشته‌کاری
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#141716] transition-colors">
                  گالری فضا
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="hover:text-[#141716] transition-colors cursor-pointer"
                >
                  رزرو آنلاین میز
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm text-[#484E4B]">
            <p className="text-xs font-medium text-[#6E7571]">نشانی و ارتباط (نمایشی)</p>
            <p className="leading-7">{CAFE_INFO.address}</p>
            <p className="tabular-fa">{CAFE_INFO.hoursSummary}</p>
            <p className="tabular-fa">
              تلفن نمایشی:{' '}
              <span dir="ltr" className="text-[#141716]">
                {CAFE_INFO.phone}
              </span>
            </p>
            <p>
              اینستاگرام نمونه:{' '}
              <span dir="ltr" className="text-[#141716]">
                {CAFE_INFO.instagramHandle}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#DADAD2] pt-6 text-xs text-[#6E7571] sm:flex-row sm:items-center sm:justify-between">
          <p className="tabular-fa">© ۱۴۰۵ کافه و برشته‌کاری ناروَن — نمونهٔ طراحی پورتفولیو</p>
          <p>برند و اطلاعات تماس کاملاً تخیلی و نمایشی است</p>
        </div>
      </div>
    </footer>
  );
}
