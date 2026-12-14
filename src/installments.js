import { MINOR_UNITS } from "./invoice.js";

/** Splits an invoice total into equal installments, in the invoice currency. */
export function splitInstallments(total, count, currency) {
  const digits = MINOR_UNITS[currency] ?? 2;
  const f = 10 ** digits;
  const share = Math.floor((total / count) * f) / f;
  return Array.from({ length: count }, () => share);
}
