import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { PICKUP_SLOTS } from '../data/cafeData';
import {
  calculateOrderTotals,
  formatToman,
  generateReferenceCode,
  toPersianDigits,
  validatePickupOrderInput,
  type CartEntry,
} from '../utils/cafeLogic';

interface PickupOrderDrawerProps {
  isOpen: boolean;
  entries: CartEntry[];
  onClose: () => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

interface ConfirmedOrder {
  code: string;
  customerName: string;
  pickupSlot: string;
  totalToman: number;
  itemCount: number;
}

export function PickupOrderDrawer({
  isOpen,
  entries,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: PickupOrderDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [pickupSlot, setPickupSlot] = useState<string>(PICKUP_SLOTS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totals = calculateOrderTotals(entries);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validatePickupOrderInput({
      customerName,
      phone,
      pickupSlot,
      itemCount: totals.totalItems,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setConfirmedOrder({
      code: generateReferenceCode('NRV'),
      customerName: customerName.trim(),
      pickupSlot,
      totalToman: totals.grandTotalToman,
      itemCount: totals.totalItems,
    });
    onClearCart();
  };

  const handleClose = () => {
    setConfirmedOrder(null);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pickup-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#141716]/60"
      onClick={handleClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#F5F5F2] border-r border-[#DADAD2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#DADAD2] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#193B2F]" aria-hidden="true" />
            <h2
              id="pickup-drawer-title"
              className="font-editorial text-xl font-bold text-[#141716]"
            >
              سفارش بیرون‌بر (تحویل حضوری)
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن سبد سفارش"
            className="p-2 text-[#141716] hover:bg-[#ECECE7] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {confirmedOrder ? (
            <div className="space-y-6 py-4">
              <div className="flex items-start gap-3 border border-[#193B2F] bg-[#ECECE7]/70 p-5">
                <CheckCircle2
                  className="mt-0.5 h-6 w-6 shrink-0 text-[#193B2F]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-base font-semibold text-[#141716]">
                    سفارش شما ثبت و به بار ارسال شد
                  </p>
                  <p className="mt-1 text-sm text-[#484E4B]">
                    کد پیگیری سفارش:{' '}
                    <strong className="font-bold text-[#193B2F] tabular-fa" dir="ltr">
                      {confirmedOrder.code}
                    </strong>
                  </p>
                </div>
              </div>

              <dl className="divide-y divide-[#DADAD2] border-y border-[#DADAD2] text-sm">
                <div className="flex justify-between py-3">
                  <dt className="text-[#6E7571]">تحویل‌گیرنده</dt>
                  <dd className="font-medium text-[#141716]">
                    {confirmedOrder.customerName}
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#6E7571]">زمان آماده‌سازی</dt>
                  <dd className="font-medium text-[#141716]">{confirmedOrder.pickupSlot}</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#6E7571]">تعداد اقلام</dt>
                  <dd className="font-medium text-[#141716] tabular-fa">
                    {toPersianDigits(confirmedOrder.itemCount)} قلم
                  </dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-[#6E7571]">مبلغ قابل پرداخت در محل</dt>
                  <dd className="font-semibold text-[#141716] tabular-fa">
                    {formatToman(confirmedOrder.totalToman)}
                  </dd>
                </div>
              </dl>

              <p className="text-xs leading-6 text-[#6E7571]">
                لطفاً در زمان انتخاب‌شده به پیشخوان تحویل بیرون‌بر در ورودی حیاط ناروَن مراجعه
                فرمایید.
              </p>

              <button
                type="button"
                onClick={handleClose}
                className="w-full bg-[#193B2F] py-3 text-sm font-medium text-[#F5F5F2] hover:bg-[#122B22] cursor-pointer"
              >
                بازگشت به صفحهٔ کافه
              </button>
            </div>
          ) : entries.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-14 text-center">
              <ShoppingBag className="h-10 w-10 text-[#6E7571]" aria-hidden="true" />
              <p className="mt-4 text-base font-medium text-[#141716]">
                سبد سفارش شما هنوز خالی است
              </p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-[#6E7571]">
                نوشیدنی یا شیرینی دلخواه خود را از منو انتخاب کنید تا پیش از رسیدن شما آماده
                شود.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 border border-[#141716] px-5 py-2.5 text-xs font-medium text-[#141716] hover:bg-[#141716] hover:text-[#F5F5F2] transition-colors cursor-pointer"
              >
                مشاهدهٔ منو
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <ul className="divide-y divide-[#DADAD2]">
                {entries.map(({ item, quantity }) => (
                  <li key={item.id} className="flex items-start justify-between gap-4 py-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-[#141716]">{item.name}</p>
                      <p className="mt-1 text-xs text-[#6E7571] tabular-fa">
                        {formatToman(item.priceToman)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="inline-flex items-center border border-[#DADAD2] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label={`کاهش ${item.name}`}
                          className="p-1.5 text-[#141716] hover:bg-[#ECECE7] cursor-pointer"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold tabular-fa">
                          {toPersianDigits(quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label={`افزایش ${item.name}`}
                          className="p-1.5 text-[#141716] hover:bg-[#ECECE7] cursor-pointer"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`حذف ${item.name}`}
                        className="p-1.5 text-[#6E7571] hover:text-[#9E3224] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Totals Summary */}
              <div className="space-y-2 border-y border-[#DADAD2] py-4 text-sm">
                <div className="flex justify-between text-[#484E4B]">
                  <span>جمع اقلام</span>
                  <span className="tabular-fa">{formatToman(totals.subtotalToman)}</span>
                </div>
                <div className="flex justify-between text-[#484E4B]">
                  <span>بسته‌بندی کاغذی کرافت</span>
                  <span className="tabular-fa">
                    {totals.packagingToman === 0
                      ? 'رایگان'
                      : formatToman(totals.packagingToman)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 text-base font-semibold text-[#141716]">
                  <span>مبلغ نهایی (پرداخت هنگام تحویل)</span>
                  <span className="tabular-fa">{formatToman(totals.grandTotalToman)}</span>
                </div>
              </div>

              {/* Customer Checkout Details */}
              <form id="pickup-order-form" onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label
                    htmlFor="pickup-slot"
                    className="block text-xs font-medium text-[#484E4B]"
                  >
                    زمان تحویل حضوری
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="pickup-slot"
                      value={pickupSlot}
                      onChange={(e) => setPickupSlot(e.target.value)}
                      className="w-full appearance-none border border-[#DADAD2] bg-white pr-3 pl-9 py-2.5 text-right text-sm text-[#141716] focus:border-[#193B2F] focus:outline-none cursor-pointer"
                    >
                      {PICKUP_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    <svg
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#484E4B]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="pickup-name"
                    className="block text-xs font-medium text-[#484E4B]"
                  >
                    نام تحویل‌گیرنده *
                  </label>
                  <input
                    id="pickup-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="مثال: سهراب کیانی"
                    className="mt-1.5 w-full border border-[#DADAD2] bg-white px-3 py-2.5 text-sm text-[#141716] placeholder:text-[#6E7571] focus:border-[#193B2F] focus:outline-none"
                  />
                  {errors.customerName && (
                    <p role="alert" className="mt-1 text-xs text-[#9E3224]">
                      {errors.customerName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="pickup-phone"
                    className="block text-xs font-medium text-[#484E4B]"
                  >
                    شماره همراه *
                  </label>
                  <input
                    id="pickup-phone"
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    className="mt-1.5 w-full border border-[#DADAD2] bg-white px-3 py-2.5 text-right text-sm text-[#141716] placeholder:text-[#6E7571] tabular-fa focus:border-[#193B2F] focus:outline-none"
                  />
                  {errors.phone && (
                    <p role="alert" className="mt-1 text-xs text-[#9E3224]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Sticky Footer Submit when cart has items */}
        {!confirmedOrder && entries.length > 0 && (
          <div className="border-t border-[#DADAD2] bg-[#F5F5F2] p-6">
            <button
              type="submit"
              form="pickup-order-form"
              className="w-full bg-[#193B2F] py-3.5 text-sm font-medium text-[#F5F5F2] transition-colors hover:bg-[#122B22] cursor-pointer"
            >
              ثبت سفارش بیرون‌بر · {formatToman(totals.grandTotalToman)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
