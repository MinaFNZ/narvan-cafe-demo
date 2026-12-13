import { useState } from 'react';
import { Check, Copy, MapPin, Phone, Train, Car } from 'lucide-react';
import { CAFE_INFO, OPENING_HOURS } from '../data/cafeData';

interface VisitAndHoursSectionProps {
  onOpenReservation: () => void;
}

export function VisitAndHoursSection({ onOpenReservation }: VisitAndHoursSectionProps) {
  const [copied, setCopied] = useState(false);
  const [transitTab, setTransitTab] = useState<'metro' | 'car'>('metro');

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CAFE_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback when clipboard permission is unavailable
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <section id="visit" className="bg-[#F5F5F2] py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Right Column: Address, Transit & Contact */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs font-medium text-[#6E7571]">
                اطلاعات تماس و نشانی (نمونهٔ نمایشی)
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-bold text-[#141716] sm:text-4xl">
                نشانی، ساعات کار و دسترسی
              </h2>
            </div>

            <div className="border-t border-[#DADAD2] pt-6 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#193B2F]" aria-hidden="true" />
                <div>
                  <p className="text-base font-medium leading-8 text-[#141716]">
                    {CAFE_INFO.address}
                  </p>
                  <p className="mt-1 text-xs text-[#6E7571]">
                    این برند و اطلاعات تماس صرفاً برای نمایش در پورتفولیو طراحی شده‌اند.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="inline-flex items-center gap-2 border border-[#141716] px-4 py-2.5 text-xs font-medium text-[#141716] transition-colors hover:bg-[#141716] hover:text-[#F5F5F2] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>نشانی کپی شد</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>کپی نشانی</span>
                    </>
                  )}
                </button>

                <span
                  aria-label="شماره تلفن نمایشی"
                  className="inline-flex items-center gap-2 border border-[#DADAD2] px-4 py-2.5 text-xs font-medium text-[#484E4B] tabular-fa"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span dir="ltr">{CAFE_INFO.phone}</span>
                </span>
              </div>
            </div>

            {/* Interactive Transit Switcher */}
            <div className="border border-[#DADAD2] bg-[#ECECE7]/50 p-6">
              <div className="flex items-center gap-2 border-b border-[#DADAD2] pb-3">
                <button
                  type="button"
                  onClick={() => setTransitTab('metro')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    transitTab === 'metro'
                      ? 'bg-[#193B2F] text-[#F5F5F2]'
                      : 'text-[#484E4B] hover:text-[#141716]'
                  }`}
                >
                  <Train className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>دسترسی پیاده و مترو</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTransitTab('car')}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    transitTab === 'car'
                      ? 'bg-[#193B2F] text-[#F5F5F2]'
                      : 'text-[#484E4B] hover:text-[#141716]'
                  }`}
                >
                  <Car className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>دوچرخه و پارکینگ</span>
                </button>
              </div>

              {transitTab === 'metro' ? (
                <p className="mt-4 text-sm leading-7 text-[#484E4B]">
                  پنج دقیقه پیاده‌روی در کوچه‌های سنگ‌فرش محلهٔ فرضی باغ‌سرو تا دروازهٔ چوبی حیاط
                  ناروَن؛ مناسب برای قرارهای صبحگاهی و عصرانه.
                </p>
              ) : (
                <p className="mt-4 text-sm leading-7 text-[#484E4B]">
                  جایگاه اختصاصی پارک دوچرخه در ورودی حیاط و پارکینگ عمومی در انتهای کوچهٔ فرضی
                  ناروَن قرار دارد.
                </p>
              )}
            </div>
          </div>

          {/* Left Column: Opening Hours Table & Direct Booking Box */}
          <div className="lg:col-span-6 flex flex-col justify-between border border-[#DADAD2] bg-[#F5F5F2] p-6 sm:p-8">
            <div>
              <h3 className="font-editorial text-2xl font-bold text-[#141716]">
                ساعات میزبانی
              </h3>
              <p className="mt-2 text-sm text-[#484E4B]">
                آشپزخانه و بار قهوه تا نیم ساعت پیش از بسته شدن کافه سفارش می‌پذیرند.
              </p>

              <dl className="mt-6 divide-y divide-[#DADAD2] border-y border-[#DADAD2]">
                {OPENING_HOURS.map((row) => (
                  <div
                    key={row.days}
                    className="flex flex-wrap items-center justify-between gap-2 py-4"
                  >
                    <div>
                      <dt className="text-sm font-semibold text-[#141716]">
                        {row.days}
                      </dt>
                      {row.note && (
                        <p className="mt-0.5 text-xs text-[#6E7571] tabular-fa">
                          {row.note}
                        </p>
                      )}
                    </div>
                    <dd className="text-sm font-medium text-[#141716] tabular-fa">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 bg-[#ECECE7] p-6">
              <h4 className="text-base font-semibold text-[#141716]">
                میز خود را پیش از آمدن رزرو کنید
              </h4>
              <p className="mt-1.5 text-sm leading-7 text-[#484E4B]">
                برای میزهای دو تا هشت نفره در حیاط یا سالن آرام می‌توانید بدون تماس تلفنی زمان
                حضور خود را ثبت کنید.
              </p>
              <button
                type="button"
                onClick={onOpenReservation}
                className="mt-5 w-full sm:w-auto bg-[#193B2F] px-6 py-3 text-sm font-medium text-[#F5F5F2] transition-colors hover:bg-[#122B22] cursor-pointer"
              >
                ثبت رزرو میز
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
