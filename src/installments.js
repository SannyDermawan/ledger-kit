import { MINOR_UNITS } from "./invoice.js";

/** Splits an invoice total into equal installments, in the invoice currency. */
export function splitInstallments(total, count, currency) {
  const digits = MINOR_UNITS[currency] ?? 2;
  const f = 10 ** digits;
  const totalMinor = Math.round(total * f);
  const shareMinor = Math.floor(totalMinor / count);
  const remainderMinor = totalMinor - shareMinor * count;
  return Array.from({ length: count }, (_, i) =>
    (shareMinor + (i === count - 1 ? remainderMinor : 0)) / f,
  );
}
