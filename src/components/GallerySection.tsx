import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_FRAMES } from '../data/cafeData';
import { GALLERY_IMAGES } from '../data/cafeMedia';
import { toPersianDigits } from '../utils/cafeLogic';

const FRAME_LAYOUTS = [
  { colSpan: 'md:col-span-6', imageAspect: 'aspect-[4/3] md:aspect-auto md:h-[340px]' },
  { colSpan: 'md:col-span-6', imageAspect: 'aspect-[16/9] md:aspect-auto md:h-[340px]' },
  { colSpan: 'md:col-span-7', imageAspect: 'aspect-[4/3] md:aspect-auto md:h-[400px]' },
  { colSpan: 'md:col-span-5', imageAspect: 'aspect-[3/4] md:aspect-auto md:h-[400px]' },
] as const;

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const activeFrame = activeIndex !== null ? GALLERY_FRAMES[activeIndex] : null;
  const activeMedia = activeFrame ? GALLERY_IMAGES[activeFrame.id] : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_FRAMES.length,
        );
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_FRAMES.length) % GALLERY_FRAMES.length,
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  return (
    <section id="gallery" className="border-b border-[#DADAD2] bg-[#ECECE7]/60 py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#6E7571]">
              معماری و فضای روزمره
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[#141716] sm:text-4xl">
              نگاهی به حیاط و سالن ناروَن
            </h2>
          </div>
          <p className="text-sm text-[#484E4B]">
            برای بزرگ‌نمایی و مرور جزئیات، روی هر قاب کلیک کنید.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {GALLERY_FRAMES.map((frame, index) => {
            const media = GALLERY_IMAGES[frame.id];
            const layout = FRAME_LAYOUTS[index] ?? FRAME_LAYOUTS[0];

            return (
              <div key={frame.id} className={layout.colSpan}>
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`مشاهده تصویر بزرگ ${frame.title}`}
                  className="group flex h-full w-full flex-col text-right border border-[#DADAD2] bg-[#F5F5F2] cursor-pointer"
                >
                  <div className={`relative w-full overflow-hidden bg-[#ECECE7] ${layout.imageAspect}`}>
                    <img
                      src={media.src}
                      alt={media.alt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 bg-[#141716]/80 px-2.5 py-1.5 text-xs text-[#F5F5F2] opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>بزرگ‌نمایی</span>
                    </span>
                  </div>
                  <div className="p-5 flex-1">
                    <p className="text-xs text-[#6E7571]">{frame.locationNote}</p>
                    <h3 className="mt-1 text-base font-semibold text-[#141716]">
                      {frame.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#484E4B]">{frame.caption}</p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {activeFrame && activeMedia && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeFrame.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141716]/90 p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#F5F5F2] border border-[#DADAD2]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#DADAD2] px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-[#6E7571] tabular-fa">
                  {toPersianDigits(activeIndex + 1)} / {toPersianDigits(GALLERY_FRAMES.length)}
                </span>
                <span className="text-sm font-semibold text-[#141716]">
                  {activeFrame.title}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="بستن گالری"
                className="p-2 text-[#141716] hover:bg-[#ECECE7] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="bg-[#141716] flex items-center justify-center max-h-[68vh] overflow-hidden">
              <img
                src={activeMedia.src}
                alt={activeMedia.alt}
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-t border-[#DADAD2] px-5 py-4">
              <p className="text-sm text-[#484E4B]">{activeFrame.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + GALLERY_FRAMES.length) % GALLERY_FRAMES.length,
                    )
                  }
                  aria-label="تصویر قبلی"
                  className="inline-flex items-center gap-1 border border-[#DADAD2] px-3 py-2 text-xs font-medium text-[#141716] hover:bg-[#ECECE7] cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  <span>قبلی</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % GALLERY_FRAMES.length)
                  }
                  aria-label="تصویر بعدی"
                  className="inline-flex items-center gap-1 border border-[#DADAD2] px-3 py-2 text-xs font-medium text-[#141716] hover:bg-[#ECECE7] cursor-pointer"
                >
                  <span>بعدی</span>
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
