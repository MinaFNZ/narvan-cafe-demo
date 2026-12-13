import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Coffee, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
  type MenuItem,
} from '../data/cafeData';
import { MENU_ITEM_IMAGES } from '../data/cafeMedia';
import {
  filterMenuItems,
  formatToman,
  getVisibleMenuItems,
  toPersianDigits,
} from '../utils/cafeLogic';

const INITIAL_VISIBLE_MENU_ITEMS = 4;

interface MenuSectionProps {
  cartQuantities: Record<string, number>;
  totalCartItems: number;
  onAddItem: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onOpenCart: () => void;
}

export function MenuSection({
  cartQuantities,
  totalCartItems,
  onAddItem,
  onUpdateQuantity,
  onOpenCart,
}: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [onlySeasonal, setOnlySeasonal] = useState(false);
  const [onlyVegan, setOnlyVegan] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const featuredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.featured),
    [],
  );

  const filteredItems = useMemo(
    () =>
      filterMenuItems(MENU_ITEMS, {
        category: activeCategory,
        query: searchQuery,
        onlySeasonal,
        onlyVegan,
      }),
    [activeCategory, searchQuery, onlySeasonal, onlyVegan],
  );

  const hasActiveFilters =
    activeCategory !== 'all' || searchQuery.trim().length > 0 || onlySeasonal || onlyVegan;

  const { visibleItems, hiddenCount, canToggleExpand } = useMemo(
    () =>
      getVisibleMenuItems(filteredItems, {
        expanded: isExpanded,
        limit: INITIAL_VISIBLE_MENU_ITEMS,
        hasActiveFilters,
      }),
    [filteredItems, isExpanded, hasActiveFilters],
  );

  const resetFilters = () => {
    setActiveCategory('all');
    setSearchQuery('');
    setOnlySeasonal(false);
    setOnlyVegan(false);
    setIsExpanded(false);
  };

  return (
    <section id="menu" className="border-b border-[#DADAD2] bg-[#F5F5F2] py-16 sm:py-20">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading + Pickup Bag Action */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between border-b border-[#DADAD2] pb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[#6E7571]">
              منوی فصل پاییز و زمستان
              <span aria-hidden="true" className="mx-2">·</span>
              <span>تهیهٔ روزانه در بار و نانوایی نارون</span>
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-bold text-[#141716] sm:text-4xl">
              برگزیدهٔ فصل و فهرست کامل منو
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center justify-center gap-2.5 border border-[#141716] bg-[#F5F5F2] px-5 py-3 text-sm font-medium text-[#141716] transition-colors duration-150 hover:bg-[#141716] hover:text-[#F5F5F2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span>سفارش بیرون‌بر</span>
            <span className="tabular-fa text-xs font-semibold">
              ({toPersianDigits(totalCartItems)})
            </span>
          </button>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-8">
          {featuredItems.map((item) => {
            const media = MENU_ITEM_IMAGES[item.id];
            const qty = cartQuantities[item.id] ?? 0;

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between border border-[#DADAD2] bg-[#F5F5F2]"
              >
                <div>
                  <div className="aspect-[16/10] sm:aspect-[4/3] w-full overflow-hidden bg-[#ECECE7]">
                    {media ? (
                      <img
                        src={media.src}
                        alt={media.alt}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[#ECECE7] text-[#6E7571]">
                        <Coffee className="h-8 w-8" aria-hidden="true" />
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <p className="text-xs text-[#6E7571]">
                      <span>{item.categoryLabel}</span>
                      <span aria-hidden="true" className="mx-1.5">·</span>
                      <span>{item.originOrNote}</span>
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-[#141716]">
                      {item.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-7 text-[#484E4B]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[#DADAD2] px-6 py-4">
                  <span className="text-sm font-semibold text-[#141716] tabular-fa">
                    {formatToman(item.priceToman)}
                  </span>

                  {qty === 0 ? (
                    <button
                      type="button"
                      onClick={() => onAddItem(item)}
                      aria-label={`افزودن ${item.name} به سفارش`}
                      className="inline-flex items-center gap-1.5 bg-[#193B2F] px-4 py-2 text-xs font-medium text-[#F5F5F2] transition-colors hover:bg-[#122B22] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>افزودن</span>
                    </button>
                  ) : (
                    <div className="inline-flex items-center border border-[#DADAD2] bg-[#ECECE7]">
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        aria-label={`کاهش تعداد ${item.name}`}
                        className="p-2 text-[#141716] hover:bg-[#DADAD2] transition-colors cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="px-3 text-xs font-semibold tabular-fa text-[#141716]">
                        {toPersianDigits(qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        aria-label={`افزایش تعداد ${item.name}`}
                        className="p-2 text-[#141716] hover:bg-[#DADAD2] transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-y border-[#DADAD2] py-5 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="دسته‌بندی‌های منو"
            className="flex flex-wrap items-center gap-1.5"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#193B2F] text-[#F5F5F2]'
                      : 'bg-transparent text-[#484E4B] hover:bg-[#ECECE7] hover:text-[#141716]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <label className="relative flex-1 sm:flex-initial">
              <span className="sr-only">جستجو در منو</span>
              <Search
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E7571]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو در منو..."
                className="w-full sm:w-56 border border-[#DADAD2] bg-white py-2 pr-9 pl-3 text-sm text-[#141716] placeholder:text-[#6E7571] focus:border-[#193B2F] focus:outline-none"
              />
            </label>

            <button
              type="button"
              aria-pressed={onlySeasonal}
              onClick={() => setOnlySeasonal((prev) => !prev)}
              className={`border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlySeasonal
                  ? 'border-[#193B2F] bg-[#193B2F] text-[#F5F5F2]'
                  : 'border-[#DADAD2] bg-transparent text-[#484E4B] hover:border-[#141716]'
              }`}
            >
              فصلی
            </button>

            <button
              type="button"
              aria-pressed={onlyVegan}
              onClick={() => setOnlyVegan((prev) => !prev)}
              className={`border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                onlyVegan
                  ? 'border-[#193B2F] bg-[#193B2F] text-[#F5F5F2]'
                  : 'border-[#DADAD2] bg-transparent text-[#484E4B] hover:border-[#141716]'
              }`}
            >
              گیاهی (وگان)
            </button>
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="py-14 text-center">
            <p className="text-base text-[#484E4B]">
              موردی با این فیلتر یا عبارت در منو پیدا نشد.
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex items-center gap-1.5 border border-[#141716] px-4 py-2 text-xs font-medium text-[#141716] hover:bg-[#141716] hover:text-[#F5F5F2] transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>نمایش همهٔ منو</span>
              </button>
            )}
          </div>
        ) : (
          <>
            <div
              id="menu-ledger"
              data-testid="menu-ledger"
              className="mt-2 grid grid-cols-1 gap-x-12 lg:grid-cols-2"
            >
              {visibleItems.map((item) => {
              const qty = cartQuantities[item.id] ?? 0;

              return (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-5 border-b border-[#DADAD2] py-6"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <h3 className="text-base font-semibold text-[#141716]">
                        {item.name}
                      </h3>
                      <span className="text-xs text-[#6E7571]">
                        {item.originOrNote}
                        {item.seasonal ? ' · فصلی' : ''}
                        {item.vegan ? ' · گیاهی' : ''}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-7 text-[#484E4B]">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-end gap-2.5 shrink-0">
                    <span className="text-sm font-semibold text-[#141716] tabular-fa whitespace-nowrap">
                      {formatToman(item.priceToman)}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddItem(item)}
                        aria-label={`افزودن ${item.name} به سفارش بیرون‌بر`}
                        className="inline-flex items-center gap-1 border border-[#DADAD2] px-3 py-1.5 text-xs font-medium text-[#141716] transition-colors hover:border-[#193B2F] hover:bg-[#193B2F] hover:text-[#F5F5F2] whitespace-nowrap cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>افزودن</span>
                      </button>
                    ) : (
                      <div className="inline-flex items-center border border-[#193B2F] bg-[#ECECE7]">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`کاهش تعداد ${item.name}`}
                          className="p-1.5 text-[#141716] hover:bg-[#DADAD2] transition-colors cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-fa text-[#141716]">
                          {toPersianDigits(qty)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`افزایش تعداد ${item.name}`}
                          className="p-1.5 text-[#141716] hover:bg-[#DADAD2] transition-colors cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            </div>

            {canToggleExpand && (
              <div className="mt-8 flex flex-col items-center gap-2 sm:mt-10">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls="menu-ledger"
                  onClick={() => setIsExpanded((prev) => !prev)}
                  className="inline-flex items-center justify-center gap-2.5 border border-[#141716] bg-[#F5F5F2] px-7 py-3 text-sm font-medium text-[#141716] transition-colors duration-150 hover:bg-[#141716] hover:text-[#F5F5F2] cursor-pointer"
                >
                  <span>
                    {isExpanded
                      ? 'بستن ادامهٔ منو'
                      : `مشاهدهٔ ادامهٔ منو (${toPersianDigits(hiddenCount)} مورد دیگر)`}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
