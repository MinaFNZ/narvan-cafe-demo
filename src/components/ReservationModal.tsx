import { useEffect, useState, type FormEvent } from 'react';
import { CalendarCheck, Minus, Plus, X } from 'lucide-react';
import { RESERVATION_TIMES, SEATING_AREAS } from '../data/cafeData';
import {
  generateReferenceCode,
  getReservationDays,
  toPersianDigits,
  validateReservationInput,
} from '../utils/cafeLogic';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ConfirmedReservation {
  code: string;
  name: string;
  phone: string;
  guests: number;
  areaLabel: string;
  dayLabel: string;
  timeSlot: string;
  note: string;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [areaId, setAreaId] = useState<string>(SEATING_AREAS[0].id);
  const [dayId, setDayId] = useState<string>(() => getReservationDays()[0].id);
  const [timeSlot, setTimeSlot] = useState<string>(RESERVATION_TIMES[3]);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmed, setConfirmed] = useState<ConfirmedReservation | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const reservationDays = getReservationDays();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateReservationInput({
      name,
      phone,
      guests,
      areaId,
      dayId,
      timeSlot,
    });

    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const areaLabel =
      SEATING_AREAS.find((a) => a.id === areaId)?.label ?? SEATING_AREAS[0].label;
    const dayLabel =
      reservationDays.find((d) => d.id === dayId)?.label ?? reservationDays[0].label;

    setConfirmed({
      code: generateReferenceCode('TBL'),
      name: name.trim(),
      phone: phone.trim(),
      guests,
      areaLabel,
      dayLabel,
      timeSlot,
      note: note.trim(),
    });
  };

  const resetForm = () => {
    setConfirmed(null);
    setErrors({});
    setName('');
    setPhone('');
    setNote('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141716]/60 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#F5F5F2] border border-[#DADAD2] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#DADAD2] px-6 py-4">
          <div>
            <h2
              id="reservation-modal-title"
              className="font-editorial text-2xl font-bold text-[#141716]"
            >
              رزرو میز در کافه ناروَن
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجرهٔ رزرو میز"
            className="p-2 text-[#141716] hover:bg-[#ECECE7] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {confirmed ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="flex items-start gap-3 border border-[#193B2F] bg-[#ECECE7]/70 p-5">
              <CalendarCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#193B2F]" aria-hidden="true" />
              <div>
                <p className="text-base font-semibold text-[#141716]">
                  میز شما با موفقیت رزرو شد
                </p>
                <p className="mt-1 text-sm text-[#484E4B]">
                  کد پیگیری رزرو:{' '}
                  <strong className="font-bold text-[#193B2F] tabular-fa" dir="ltr">
                    {confirmed.code}
                  </strong>
                </p>
              </div>
            </div>

            <dl className="divide-y divide-[#DADAD2] border-y border-[#DADAD2] text-sm">
              <div className="flex justify-between py-3">
                <dt className="text-[#6E7571]">نام مهمان</dt>
                <dd className="font-medium text-[#141716]">{confirmed.name}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-[#6E7571]">تعداد نفرات</dt>
                <dd className="font-medium text-[#141716] tabular-fa">
                  {toPersianDigits(confirmed.guests)} نفر
                </dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-[#6E7571]">فضای انتخابی</dt>
                <dd className="font-medium text-[#141716]">{confirmed.areaLabel}</dd>
              </div>
              <div className="flex justify-between py-3">
                <dt className="text-[#6E7571]">زمان حضور</dt>
                <dd className="font-medium text-[#141716] tabular-fa">
                  {confirmed.dayLabel} · ساعت {confirmed.timeSlot}
                </dd>
              </div>
              {confirmed.note && (
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-[#6E7571] shrink-0">یادداشت</dt>
                  <dd className="font-medium text-[#141716] text-left">{confirmed.note}</dd>
                </div>
              )}
            </dl>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="border border-[#DADAD2] px-5 py-2.5 text-sm font-medium text-[#141716] hover:border-[#141716] cursor-pointer"
              >
                رزرو جدید
              </button>
              <button
                type="button"
                onClick={onClose}
                className="bg-[#193B2F] px-6 py-2.5 text-sm font-medium text-[#F5F5F2] hover:bg-[#122B22] cursor-pointer"
              >
                بستن
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-5">
            {/* Area Choice */}
            <fieldset>
              <legend className="text-xs font-medium text-[#484E4B]">
                بخش مورد نظر
              </legend>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {SEATING_AREAS.map((area) => {
                  const selected = areaId === area.id;
                  return (
                    <button
                      key={area.id}
                      type="button"
                      onClick={() => setAreaId(area.id)}
                      aria-pressed={selected}
                      className={`border px-3 py-2.5 text-xs font-medium text-center transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#193B2F] bg-[#193B2F] text-[#F5F5F2]'
                          : 'border-[#DADAD2] bg-white text-[#141716] hover:border-[#141716]'
                      }`}
                    >
                      {area.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Day & Guest Count */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="res-day" className="block text-xs font-medium text-[#484E4B]">
                  روز حضور
                </label>
                <div className="relative mt-1.5">
                  <select
                    id="res-day"
                    value={dayId}
                    onChange={(e) => setDayId(e.target.value)}
                    className="w-full appearance-none border border-[#DADAD2] bg-white pr-3 pl-9 py-2.5 text-right text-sm text-[#141716] focus:border-[#193B2F] focus:outline-none cursor-pointer"
                  >
                    {reservationDays.map((day) => (
                      <option key={day.id} value={day.id}>
                        {day.label}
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
                <span className="block text-xs font-medium text-[#484E4B]">
                  تعداد مهمان‌ها
                </span>
                <div className="mt-1.5 flex items-center justify-between border border-[#DADAD2] bg-white px-3 py-1.5">
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.max(1, g - 1))}
                    aria-label="کاهش تعداد مهمان"
                    className="p-1.5 text-[#141716] hover:bg-[#ECECE7] cursor-pointer"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="text-sm font-semibold text-[#141716] tabular-fa">
                    {toPersianDigits(guests)} نفر
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuests((g) => Math.min(8, g + 1))}
                    aria-label="افزایش تعداد مهمان"
                    className="p-1.5 text-[#141716] hover:bg-[#ECECE7] cursor-pointer"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Time Slots */}
            <fieldset>
              <legend className="text-xs font-medium text-[#484E4B]">
                ساعت حضور
              </legend>
              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {RESERVATION_TIMES.map((slot) => {
                  const selected = timeSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      aria-pressed={selected}
                      className={`border py-2 text-xs font-medium tabular-fa transition-colors cursor-pointer ${
                        selected
                          ? 'border-[#193B2F] bg-[#193B2F] text-[#F5F5F2]'
                          : 'border-[#DADAD2] bg-white text-[#141716] hover:border-[#141716]'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Name & Phone */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="res-name" className="block text-xs font-medium text-[#484E4B]">
                  نام و نام خانوادگی *
                </label>
                <input
                  id="res-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="مثال: نگار فرهادی"
                  className="mt-1.5 w-full border border-[#DADAD2] bg-white px-3 py-2.5 text-sm text-[#141716] placeholder:text-[#6E7571] focus:border-[#193B2F] focus:outline-none"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-[#9E3224]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="res-phone" className="block text-xs font-medium text-[#484E4B]">
                  شماره همراه *
                </label>
                <input
                  id="res-phone"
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
            </div>

            <div>
              <label htmlFor="res-note" className="block text-xs font-medium text-[#484E4B]">
                توضیح اختیاری (میز کنار پنجره، سالگرد و ...)
              </label>
              <input
                id="res-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="در صورت نیاز یادداشت بگذارید"
                className="mt-1.5 w-full border border-[#DADAD2] bg-white px-3 py-2.5 text-sm text-[#141716] placeholder:text-[#6E7571] focus:border-[#193B2F] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-[#DADAD2] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="border border-[#DADAD2] px-5 py-2.5 text-sm font-medium text-[#484E4B] hover:border-[#141716] hover:text-[#141716] cursor-pointer"
              >
                انصراف
              </button>
              <button
                type="submit"
                className="bg-[#193B2F] px-6 py-2.5 text-sm font-medium text-[#F5F5F2] transition-colors hover:bg-[#122B22] cursor-pointer"
              >
                تأیید و ثبت رزرو
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
