import assert from "node:assert/strict";
import test from "node:test";
import { validateBatch, validateRecord } from "../src/index.js";

const contract = {
  additionalProperties: false,
  fields: {
    sku: { type: "string", required: true, pattern: "^[A-Z0-9-]+$" },
    title: { type: "string", required: true, maxLength: 12 },
    confidence: { type: "number", required: true, minimum: 0, maximum: 1 },
    status: { type: "string", enum: ["approved", "review"] },
  },
};

test("accepts a valid typed record", () => {
  assert.deepEqual(
    validateRecord(contract, { sku: "SKU-1", title: "Widget", confidence: 0.98, status: "approved" }),
    [],
  );
});

test("reports deterministic field errors", () => {
  const errors = validateRecord(contract, {
    sku: "bad sku",
    title: "This title is too long",
    confidence: 1.2,
    extra: true,
  });
  assert.deepEqual(
    errors.map((error) => error.path),
    ["$.sku", "$.title", "$.confidence", "$.extra"],
  );
});

test("summarizes batch verification", () => {
  const result = validateBatch(contract, [
    { sku: "SKU-1", title: "Widget", confidence: 0.9 },
    { sku: "SKU-2", title: "Gadget", confidence: 2 },
  ]);
  assert.equal(result.ok, false);
  assert.equal(result.total, 2);
  assert.equal(result.valid, 1);
});
