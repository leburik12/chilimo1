export const VAT_RATE = 0.15;
export const SINGLE_SUPPLEMENT_RATE = 0.25;
export const GROUP_DISCOUNT_RATE = 0.05;
export const GROUP_DISCOUNT_MIN = 4;
export const DEPOSIT_RATE = 0.3;

/** Illustrative pricing engine for the design prototype; the real engine lives in the backend. */
export function quote(pricePerPerson: number, travelers: number, extras = 0) {
  const base = pricePerPerson * travelers;
  const singleSupplement = travelers === 1 ? Math.round(pricePerPerson * SINGLE_SUPPLEMENT_RATE) : 0;
  const groupDiscount = travelers >= GROUP_DISCOUNT_MIN ? Math.round(base * GROUP_DISCOUNT_RATE) : 0;
  const subtotal = base + singleSupplement - groupDiscount + extras;
  const tax = Math.round(subtotal * VAT_RATE);
  const total = subtotal + tax;
  return { base, singleSupplement, groupDiscount, extras, subtotal, tax, total, deposit: Math.round(total * DEPOSIT_RATE) };
}
