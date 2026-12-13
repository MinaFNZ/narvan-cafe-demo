import type { MenuCategoryId, MenuItem } from '../data/cafeData';

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

const ARABIC_TO_ENGLISH_DIGIT_MAP: Record<string, string> = {
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

export function toPersianDigits(input: number | string): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function normalizeDigitsToEnglish(input: string): string {
  return input
    .replace(/[۰-۹٠-٩]/g, (ch) => ARABIC_TO_ENGLISH_DIGIT_MAP[ch] ?? ch)
    .replace(/[\s\-()]/g, '');
}

export function formatToman(amount: number): string {
  const safe = Math.max(0, Math.round(amount));
  const formatted = safe.toLocaleString('en-US').replace(/,/g, '٬');
  return `${toPersianDigits(formatted)} تومان`;
}

export interface MenuFilterOptions {
  category: MenuCategoryId;
  query: string;
  onlySeasonal?: boolean;
  onlyVegan?: boolean;
}

export function filterMenuItems(items: MenuItem[], options: MenuFilterOptions): MenuItem[] {
  const trimmedQuery = options.query.trim().toLowerCase();

  return items.filter((item) => {
    if (options.category !== 'all' && item.category !== options.category) {
      return false;
    }
    if (options.onlySeasonal && !item.seasonal) {
      return false;
    }
    if (options.onlyVegan && !item.vegan) {
      return false;
    }
    if (trimmedQuery.length > 0) {
      const searchable = `${item.name} ${item.description} ${item.originOrNote} ${item.categoryLabel}`.toLowerCase();
      if (!searchable.includes(trimmedQuery)) {
        return false;
      }
    }
    return true;
  });
}

export function getVisibleMenuItems(
  items: MenuItem[],
  options: { expanded: boolean; limit: number; hasActiveFilters: boolean },
): {
  visibleItems: MenuItem[];
  hiddenCount: number;
  canToggleExpand: boolean;
} {
  const safeLimit = Math.max(1, Math.floor(options.limit));
  if (options.hasActiveFilters || items.length <= safeLimit) {
    return {
      visibleItems: items,
      hiddenCount: 0,
      canToggleExpand: false,
    };
  }

  if (options.expanded) {
    return {
      visibleItems: items,
      hiddenCount: 0,
      canToggleExpand: true,
    };
  }

  return {
    visibleItems: items.slice(0, safeLimit),
    hiddenCount: items.length - safeLimit,
    canToggleExpand: true,
  };
}

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

export function calculateOrderTotals(entries: CartEntry[]): {
  totalItems: number;
  subtotalToman: number;
  packagingToman: number;
  grandTotalToman: number;
} {
  const totalItems = entries.reduce((sum, entry) => sum + Math.max(0, entry.quantity), 0);
  const subtotalToman = entries.reduce(
    (sum, entry) => sum + Math.max(0, entry.quantity) * entry.item.priceToman,
    0,
  );
  // Flat 15,000 Toman packaging fee for non-empty orders under 500,000; free above that threshold
  const packagingToman =
    totalItems === 0 || subtotalToman >= 500000 ? 0 : 15000;
  return {
    totalItems,
    subtotalToman,
    packagingToman,
    grandTotalToman: subtotalToman + packagingToman,
  };
}

export function isValidIranianMobile(phone: string): boolean {
  const normalized = normalizeDigitsToEnglish(phone);
  return /^(09\d{9}|9\d{9}|\+989\d{9})$/.test(normalized);
}

export interface ReservationDay {
  id: string;
  label: string;
}

const RESERVATION_DAY_FORMATTER = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

export function getReservationDays(now: Date = new Date(), count = 5): ReservationDay[] {
  const safeCount = Math.max(1, Math.floor(count));

  return Array.from({ length: safeCount }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + index, 12);
    const dateLabel = RESERVATION_DAY_FORMATTER.format(date);
    const prefix = index === 0 ? 'امروز · ' : index === 1 ? 'فردا · ' : '';
    const id = index === 0 ? 'today' : index === 1 ? 'tomorrow' : `day-${index}`;

    return {
      id,
      label: `${prefix}${dateLabel}`,
    };
  });
}

export interface ReservationInput {
  name: string;
  phone: string;
  guests: number;
  areaId: string;
  dayId: string;
  timeSlot: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateReservationInput(input: ReservationInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.name.trim().length < 2) {
    errors.name = 'لطفاً نام و نام خانوادگی خود را وارد کنید (حداقل ۲ حرف).';
  }
  if (!isValidIranianMobile(input.phone)) {
    errors.phone = 'شماره همراه معتبر نیست؛ مثال: ۰۹۱۲۳۴۵۶۷۸۹';
  }
  if (!Number.isInteger(input.guests) || input.guests < 1 || input.guests > 8) {
    errors.guests = 'تعداد مهمان‌ها باید بین ۱ تا ۸ نفر باشد.';
  }
  if (!input.areaId) {
    errors.areaId = 'لطفاً بخش مورد نظر را انتخاب کنید.';
  }
  if (!input.dayId || !input.timeSlot) {
    errors.timeSlot = 'لطفاً روز و ساعت حضور را مشخص کنید.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export interface PickupOrderInput {
  customerName: string;
  phone: string;
  pickupSlot: string;
  itemCount: number;
}

export function validatePickupOrderInput(input: PickupOrderInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (input.itemCount <= 0) {
    errors.items = 'سبد سفارش خالی است؛ ابتدا نوشیدنی یا شیرینی انتخاب کنید.';
  }
  if (input.customerName.trim().length < 2) {
    errors.customerName = 'لطفاً نام تحویل‌گیرنده را وارد کنید.';
  }
  if (!isValidIranianMobile(input.phone)) {
    errors.phone = 'شماره همراه معتبر نیست؛ مثال: ۰۹۱۲۳۴۵۶۷۸۹';
  }
  if (!input.pickupSlot) {
    errors.pickupSlot = 'لطفاً زمان تحویل حضوری را انتخاب کنید.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function generateReferenceCode(prefix: 'NRV' | 'TBL', seed = Date.now()): string {
  const num = 1000 + (Math.abs(Math.floor(seed)) % 9000);
  return `${prefix}-${toPersianDigits(num)}`;
}
