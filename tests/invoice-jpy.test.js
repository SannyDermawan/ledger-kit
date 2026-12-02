import { test } from "node:test";
import assert from "node:assert/strict";
import { invoiceTotal } from "../src/invoice.js";

test("JPY total rounds once, not per line", () => {
  const lines = [
    { qty: 1, unitPrice: 333.40 },
    { qty: 1, unitPrice: 333.40 },
    { qty: 1, unitPrice: 333.40 },
  ];
  const total = invoiceTotal(lines, "JPY");
  assert.strictEqual(total, 1000);
});
