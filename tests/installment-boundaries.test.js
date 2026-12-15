import { test } from "node:test";
import assert from "node:assert/strict";
import { splitInstallments } from "../src/installments.js";

test("the last payment receives the entire remainder, even for tiny invoices", () => {
  assert.deepEqual(splitInstallments(2, 5, "KRW"), [0, 0, 0, 0, 2]);
  assert.deepEqual(splitInstallments(1.03, 4, "EUR"), [0.25, 0.25, 0.25, 0.28]);
});

test("splitting conserves cents and keeps all earlier payments equal", () => {
  for (const cents of [0, 1, 29, 57, 101, 9999]) {
    for (let count = 1; count <= 12; count++) {
      const payments = splitInstallments(cents / 100, count, "USD");
      const units = payments.map((payment) => Math.round(payment * 100));
      assert.equal(units.length, count);
      assert.equal(units.reduce((sum, value) => sum + value, 0), cents);
      assert.ok(units.slice(0, -1).every((value) => value === Math.floor(cents / count)));
    }
  }
});
