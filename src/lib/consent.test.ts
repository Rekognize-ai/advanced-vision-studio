import assert from "node:assert/strict";
import test from "node:test";
import { canUseImageTools } from "./consent";

test("image tools stay disabled until required consent is given", () => {
  assert.equal(canUseImageTools(false, true), false);
});

test("image tools are enabled after required consent on Verify", () => {
  assert.equal(canUseImageTools(true, true), true);
});

test("image tools are unavailable outside Verify", () => {
  assert.equal(canUseImageTools(true, false), false);
});