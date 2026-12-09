import { MINOR_UNITS, round } from "./invoice.js";

/** Tax on a net amount, in the invoice currency. */
export function taxAmount(net, ratePercent, currency) {
  const digits = MINOR_UNITS[currency] ?? 2;
  return round((net * ratePercent) / 100, digits);
}
