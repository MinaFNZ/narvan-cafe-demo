import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_ITEMS } from '../data/cafeData';
import {
  calculateOrderTotals,
  filterMenuItems,
  formatToman,
  generateReferenceCode,
  getReservationDays,
  getVisibleMenuItems,
  isValidIranianMobile,
  normalizeDigitsToEnglish,
  toPersianDigits,
  validatePickupOrderInput,
  validateReservationInput,
} from './cafeLogic';

test('converts digits to Persian numerals and formats Toman currency', () => {
  assert.equal(toPersianDigits(1405), '۱۴۰۵');
  assert.equal(formatToman(185000), '۱۸۵٬۰۰۰ تومان');
  assert.equal(formatToman(0), '۰ تومان');
});

test('generates upcoming reservation days from the current date in the Persian calendar', () => {
  const days = getReservationDays(new Date(2026, 11, 13, 12));

  assert.deepEqual(
    days.map((day) => day.id),
    ['today', 'tomorrow', 'day-2', 'day-3', 'day-4'],
  );
  assert.equal(days[0].label, 'امروز · یکشنبه ۲۲ آذر');
  assert.equal(days[1].label, 'فردا · دوشنبه ۲۳ آذر');
  assert.equal(days[2].label, 'سه‌شنبه ۲۴ آذر');
  assert.equal(days[4].label, 'پنجشنبه ۲۶ آذر');
});

test('normalizes Persian/Arabic numerals and validates Iranian mobile numbers', () => {
  assert.equal(normalizeDigitsToEnglish('۰۹۱۲-۳۴۵ ۶۷۸۹'), '09123456789');
  assert.equal(isValidIranianMobile('۰۹۱۲۳۴۵۶۷۸۹'), true);
  assert.equal(isValidIranianMobile('09351112233'), true);
  assert.equal(isValidIranianMobile('+989121234567'), true);
  assert.equal(isValidIranianMobile('02100000000'), false);
  assert.equal(isValidIranianMobile('12345'), false);
});

test('filters menu items by category, vegan/seasonal flags, and Persian search query', () => {
  const signatures = filterMenuItems(MENU_ITEMS, { category: 'signatures', query: '' });
  assert.ok(signatures.length >= 3);
  assert.ok(signatures.every((item) => item.category === 'signatures'));

  const searchResult = filterMenuItems(MENU_ITEMS, { category: 'all', query: 'زعفران' });
  assert.ok(searchResult.some((item) => item.id === 'saffron-cardamom-tonic'));

  const veganOnly = filterMenuItems(MENU_ITEMS, {
    category: 'all',
    query: '',
    onlyVegan: true,
  });
  assert.ok(veganOnly.length > 0);
  assert.ok(veganOnly.every((item) => item.vegan === true));
});

test('calculates pickup order totals and packaging threshold accurately', () => {
  const sampleItem = MENU_ITEMS[0]; // 215,000
  const underThreshold = calculateOrderTotals([{ item: sampleItem, quantity: 1 }]);
  assert.equal(underThreshold.totalItems, 1);
  assert.equal(underThreshold.subtotalToman, 215000);
  assert.equal(underThreshold.packagingToman, 15000);
  assert.equal(underThreshold.grandTotalToman, 230000);

  const overThreshold = calculateOrderTotals([{ item: sampleItem, quantity: 3 }]);
  assert.equal(overThreshold.subtotalToman, 645000);
  assert.equal(overThreshold.packagingToman, 0);
  assert.equal(overThreshold.grandTotalToman, 645000);

  const empty = calculateOrderTotals([]);
  assert.equal(empty.grandTotalToman, 0);
});

test('validates reservation and pickup order inputs with helpful Persian errors', () => {
  const invalidRes = validateReservationInput({
    name: 'آ',
    phone: '123',
    guests: 12,
    areaId: '',
    dayId: 'today',
    timeSlot: '',
  });
  assert.equal(invalidRes.valid, false);
  assert.ok(invalidRes.errors.name);
  assert.ok(invalidRes.errors.phone);
  assert.ok(invalidRes.errors.guests);

  const validRes = validateReservationInput({
    name: 'نگار فرهادی',
    phone: '۰۹۱۲۳۴۵۶۷۸۹',
    guests: 2,
    areaId: 'courtyard',
    dayId: 'today',
    timeSlot: '۱۷:۰۰',
  });
  assert.equal(validRes.valid, true);

  const validOrder = validatePickupOrderInput({
    customerName: 'سهراب کیانی',
    phone: '09128887766',
    pickupSlot: '۳۰ دقیقهٔ دیگر',
    itemCount: 2,
  });
  assert.equal(validOrder.valid, true);
  assert.match(generateReferenceCode('NRV', 4082), /^NRV-[۰-۹]{4}$/);
});

test('limits initial menu items when collapsed and shows all when expanded or filtered', () => {
  const collapsed = getVisibleMenuItems(MENU_ITEMS, {
    expanded: false,
    limit: 4,
    hasActiveFilters: false,
  });
  assert.equal(collapsed.visibleItems.length, 4);
  assert.equal(collapsed.hiddenCount, MENU_ITEMS.length - 4);
  assert.equal(collapsed.canToggleExpand, true);

  const expanded = getVisibleMenuItems(MENU_ITEMS, {
    expanded: true,
    limit: 4,
    hasActiveFilters: false,
  });
  assert.equal(expanded.visibleItems.length, MENU_ITEMS.length);
  assert.equal(expanded.hiddenCount, 0);
  assert.equal(expanded.canToggleExpand, true);

  const filtered = getVisibleMenuItems(MENU_ITEMS.slice(0, 5), {
    expanded: false,
    limit: 4,
    hasActiveFilters: true,
  });
  assert.equal(filtered.visibleItems.length, 5);
  assert.equal(filtered.canToggleExpand, false);
});
