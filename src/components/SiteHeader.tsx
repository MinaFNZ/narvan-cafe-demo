import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';

interface SiteHeaderProps {
  onOpenReservation: () => void;
}

const NAV_LINKS = [
  { href: '#menu', label: 'منو' },
  { href: '#story', label: 'داستان ما' },
  { href: '#roastery', label: 'برشته‌کاری' },
  { href: '#gallery', label: 'فضا و گالری' },
  { href: '#visit', label: 'نشانی و ساعات' },
];

export function SiteHeader({ onOpenReservation }: SiteHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[#DADAD2] bg-[#F5F5F2]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
        <a
          href="#top"
          className="font-editorial text-2xl font-bold tracking-tight text-[#141716] whitespace-nowrap shrink-0 hover:text-[#193B2F] transition-colors"
        >
          {CAFE_INFO.name}
        </a>

        <nav
          aria-label="ناوبری اصلی"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#484E4B]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#141716] after:absolute after:bottom-0 after:right-0 after:h-[1.5px] after:w-0 after:bg-[#193B2F] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden md:inline-flex items-center justify-center bg-[#193B2F] px-5 py-2.5 text-sm font-medium text-[#F5F5F2] transition-colors duration-150 hover:bg-[#122B22] whitespace-nowrap shrink-0 cursor-pointer"
          >
            رزرو میز
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'بستن منوی ناوبری' : 'باز کردن منوی ناوبری'}
            className="inline-flex md:hidden items-center justify-center p-2.5 text-[#141716] hover:bg-[#ECECE7] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="border-t border-[#DADAD2] bg-[#F5F5F2] px-4 pb-6 pt-4 md:hidden">
          <nav aria-label="منوی موبایل" className="flex flex-col divide-y divide-[#DADAD2]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 text-base font-medium text-[#141716] hover:text-[#193B2F]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenReservation();
            }}
            className="mt-4 w-full bg-[#193B2F] py-3 text-sm font-medium text-[#F5F5F2] hover:bg-[#122B22] transition-colors cursor-pointer"
          >
            رزرو میز در کافه
          </button>
        </div>
      )}
    </header>
  );
}
