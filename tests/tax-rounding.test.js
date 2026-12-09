import { test } from "node:test";
import assert from "node:assert/strict";
import { taxAmount } from "../src/tax.js";

test("JPY tax rounds to the nearest yen", () => {
  const net = 1005;
  const ratePercent = 10;
  const currency = "JPY";
  const actual = taxAmount(net, ratePercent, currency);
  const expected = 101; // 10% of 1005 = 100.5, should round to 101
  assert.strictEqual(actual, expected);
});
