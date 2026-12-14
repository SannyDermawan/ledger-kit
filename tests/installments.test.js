import { test } from "node:test";
import assert from "node:assert/strict";
import { splitInstallments } from "../src/installments.js";

test("installments add up to the invoice total", () => {
  assert.deepEqual(splitInstallments(10000, 3, "JPY"), [3333, 3333, 3334]);
  assert.deepEqual(splitInstallments(100, 3, "USD"), [33.33, 33.33, 33.34]);
  assert.deepEqual(splitInstallments(90, 3, "JPY"), [30, 30, 30]);
  assert.deepEqual(splitInstallments(10000, 1, "JPY"), [10000]);
});
