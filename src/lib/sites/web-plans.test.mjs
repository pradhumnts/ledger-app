import assert from "node:assert/strict";
import test from "node:test";
import {
  basePlanIdForTier,
  razorpaySubscriptionId,
  razorpaySubscriptionToken,
  webSitePlan,
} from "./web-plans.js";

test("web catalog has the three yearly tiers", () => {
  assert.equal(webSitePlan("basic-yearly").amountRupees, 1499);
  assert.equal(webSitePlan("standard-yearly").amountRupees, 2499);
  assert.equal(webSitePlan("premium-yearly").amountRupees, 4999);
  assert.equal(webSitePlan("premium-yearly").tier, "premium");
  assert.equal(basePlanIdForTier("premium"), "premium-yearly");
  assert.equal(basePlanIdForTier("nope"), "");
});

test("Razorpay subscription tokens round-trip", () => {
  assert.equal(razorpaySubscriptionToken("sub_abc"), "razorpay:sub_abc");
  assert.equal(razorpaySubscriptionId("razorpay:sub_abc"), "sub_abc");
  assert.equal(razorpaySubscriptionId("play-token"), "");
});
