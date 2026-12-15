import { MINOR_UNITS } from "./invoice.js";

/** Splits an invoice total into equal installments, in the invoice currency. */
export function splitInstallments(total, count, currency) {
  const digits = MINOR_UNITS[currency] ?? 2;
  const scale = 10 ** digits;
  const units = Math.round(total * scale);
  const regular = Math.floor(units / count);
  // Settle the outstanding balance in minor units before converting back.
  const last = units - regular * (count - 1);
  return Array.from({ length: count }, (_, index) =>
    (index === count - 1 ? last : regular) / scale
  );
}
