import assert from "node:assert/strict";

// 1. Test Spaced Repetition Schedule
const BASE_INTERVALS = [1, 3, 7, 14, 30];
function computeNextReviewSchedule({ repetitions, intervalDays, easeFactor, rating }) {
  let nextReps = repetitions;
  let nextInterval = intervalDays;
  let nextEase = easeFactor;
  const recallSuccess = rating !== "forgot";

  if (rating === "forgot") {
    nextReps = 0;
    nextInterval = 1;
    nextEase = Math.max(1.3, easeFactor - 0.25);
  } else if (rating === "hard") {
    nextReps = repetitions + 1;
    nextInterval = Math.max(1, Math.round(intervalDays * 1.2));
    nextEase = Math.max(1.3, easeFactor - 0.15);
  } else if (rating === "good") {
    nextReps = repetitions + 1;
    nextInterval =
      nextReps <= BASE_INTERVALS.length
        ? BASE_INTERVALS[nextReps - 1]
        : Math.round(intervalDays * easeFactor);
  } else {
    nextReps = repetitions + 1;
    nextEase = Math.min(3.0, easeFactor + 0.15);
    nextInterval =
      nextReps <= BASE_INTERVALS.length
        ? Math.round(BASE_INTERVALS[nextReps - 1] * 1.3)
        : Math.round(intervalDays * nextEase);
  }

  return { repetitions: nextReps, intervalDays: nextInterval, easeFactor: nextEase, recallSuccess };
}

const r1 = computeNextReviewSchedule({ repetitions: 0, intervalDays: 1, easeFactor: 2.5, rating: "good" });
assert.equal(r1.intervalDays, 1);
assert.equal(r1.repetitions, 1);
assert.equal(r1.recallSuccess, true);

const r2 = computeNextReviewSchedule({ repetitions: 1, intervalDays: 1, easeFactor: 2.5, rating: "good" });
assert.equal(r2.intervalDays, 3);

const r3 = computeNextReviewSchedule({ repetitions: 2, intervalDays: 3, easeFactor: 2.5, rating: "good" });
assert.equal(r3.intervalDays, 7);

const rForgot = computeNextReviewSchedule({ repetitions: 3, intervalDays: 7, easeFactor: 2.5, rating: "forgot" });
assert.equal(rForgot.intervalDays, 1);
assert.equal(rForgot.repetitions, 0);
assert.equal(rForgot.recallSuccess, false);

// 2. Test Non-AI Duplicate Detection (Jaccard Similarity)
function jaccard(a, b) {
  const setA = new Set(a);
  const setB = new Set(b);
  let inter = 0;
  for (const t of setA) if (setB.has(t)) inter++;
  return inter / (setA.size + setB.size - inter);
}

const simSame = jaccard(
  ["habits", "compound", "daily", "systems"],
  ["habits", "compound", "daily", "goals"]
);
assert.ok(simSame >= 0.5, "Near-duplicate ideas should have high Jaccard similarity");

const simDiff = jaccard(
  ["habits", "compound", "daily"],
  ["meditation", "walking", "focus"]
);
assert.equal(simDiff, 0, "Unrelated ideas should have 0 similarity");

// 3. Test Anti-Spam Check
function checkAntiSpam(body) {
  const trimmed = body.trim();
  if (trimmed.length < 12) return { allowed: false };
  if (/https?:\/\/\S+.*https?:\/\/\S+/i.test(trimmed)) return { allowed: false };
  return { allowed: true };
}

assert.equal(checkAntiSpam("hi").allowed, false);
assert.equal(checkAntiSpam("Check https://a.com and https://b.com").allowed, false);
assert.equal(checkAntiSpam("I applied the 2-minute rule to reading every night.").allowed, true);

console.log("All StashMind backend mechanics tests passed!");
