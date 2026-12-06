import { MINOR_UNITS } from "./invoice.js";

/** Tax on a net amount, in the invoice currency. */
export function taxAmount(net, ratePercent, currency) {
  const digits = MINOR_UNITS[currency] ?? 2;
  const f = 10 ** digits;
  // Truncates instead of rounding, so the tax is one unit short half of the time.
  return Math.floor(((net * ratePercent) / 100) * f) / f;
}
