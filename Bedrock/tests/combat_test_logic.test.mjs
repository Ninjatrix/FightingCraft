import test from "node:test";
import assert from "node:assert/strict";
import {
  TEST_SKILL_IDS,
  TEST_SKILL_DAMAGE,
  TEST_SKILL_RANGES,
  GUARD_DAMAGE_REDUCTION_PERCENT,
  GUARD_DAMAGE_REMAINING_MULTIPLIER,
  calculateGuardDamage,
  isTestSkillItem,
  isGuardTestItem,
  shouldShowGuard,
  normalizeHorizontalDirection,
  calculateHorizontalVelocityCorrection,
  calculateHorizontalStopCorrection,
  calculateVerticalVelocityCorrection,
} from "../FG_Addon_BP/scripts/combat_test_logic.js";

test("registers all five Warrior Style test items", () => {
  assert.equal(Object.keys(TEST_SKILL_IDS).length, 5);
  assert.deepEqual(
    new Set(Object.values(TEST_SKILL_IDS)),
    new Set([
      "fg:test_quick_slash",
      "fg:test_guard",
      "fg:test_arrow_shot",
      "fg:test_rising_slash",
      "fg:test_dash_slash",
    ]),
  );
});

test("direct-activation items are distinct from the hold-to-test guard item", () => {
  assert.equal(isTestSkillItem("fg:test_quick_slash"), true);
  assert.equal(isTestSkillItem("fg:test_arrow_shot"), true);
  assert.equal(isTestSkillItem("fg:test_guard"), false);
  assert.equal(isGuardTestItem("fg:test_guard"), true);
  assert.equal(isGuardTestItem("minecraft:bow"), false);
});

test("guard input requires both sneak and held A2", () => {
  assert.equal(shouldShowGuard(true, true), true);
  assert.equal(shouldShowGuard(true, false), false);
  assert.equal(shouldShowGuard(false, true), false);
  assert.equal(shouldShowGuard(false, false), false);
});

test("test damage references use the Wooden-tier starting value", () => {
  assert.equal(TEST_SKILL_DAMAGE.quickSlash, 4);
  assert.equal(TEST_SKILL_DAMAGE.dashSlash, 5);
  assert.equal(TEST_SKILL_DAMAGE.risingSlash, 5.5);
  assert.equal(TEST_SKILL_DAMAGE.arrowShotReference, 6);
});

test("horizontal direction is normalized and safe for zero vectors", () => {
  const normalized = normalizeHorizontalDirection({ x: 3, z: 4 });
  assert.equal(Number(normalized.x.toFixed(3)), 0.6);
  assert.equal(Number(normalized.z.toFixed(3)), 0.8);
  assert.deepEqual(normalizeHorizontalDirection({ x: 0, z: 0 }), { x: 0, z: 1 });
  assert.equal(TEST_SKILL_RANGES.melee, 3);
});

test("both special sweeps use a two-block reach and the rising sweep is capped at two blocks high", () => {
  assert.equal(TEST_SKILL_RANGES.dashDistance, 2);
  assert.equal(TEST_SKILL_RANGES.dashActiveTicks, 4);
  assert.equal(TEST_SKILL_RANGES.dashSpeedPerTick, 0.5);
  assert.equal(TEST_SKILL_RANGES.dashSpeedPerTick * TEST_SKILL_RANGES.dashActiveTicks, TEST_SKILL_RANGES.dashDistance);
  assert.equal(TEST_SKILL_RANGES.dashSweep.reach, 2);
  assert.equal(TEST_SKILL_RANGES.risingSweep.reach, 2);
  assert.equal(TEST_SKILL_RANGES.risingSweep.maxVertical, 2);
  assert.equal(TEST_SKILL_RANGES.risingTargetVerticalSpeed, 0.55);
  // The impulse is a starting estimate, not a guarantee: applyImpulse adds to
  // current velocity, and each mob's live physics must be checked in Minecraft.
});

test("0.55 initial vertical speed is an approximately two-block reference under the assumed motion model", () => {
  let velocity = TEST_SKILL_RANGES.risingTargetVerticalSpeed;
  let height = 0;
  let maximumHeight = 0;
  for (let tick = 0; tick < 40; tick += 1) {
    height += velocity;
    maximumHeight = Math.max(maximumHeight, height);
    velocity = (velocity - 0.08) * 0.98;
  }
  assert.ok(maximumHeight >= 1.95 && maximumHeight <= 2.1, `estimated rise was ${maximumHeight}`);
});

test("guard applies the provisional 50 percent reduction to any positive damage amount", () => {
  assert.equal(GUARD_DAMAGE_REDUCTION_PERCENT, 50);
  assert.equal(GUARD_DAMAGE_REMAINING_MULTIPLIER, 0.5);
  assert.equal(calculateGuardDamage(4), 2);
  assert.equal(calculateGuardDamage(1.5), 0.75);
  // The runtime deliberately does not inspect the damage cause or source direction.
  for (const amount of [4, 2, 1, 0.5, 8.25]) {
    assert.equal(calculateGuardDamage(amount), amount * 0.5);
  }
});

test("guard damage calculation safely handles non-positive or invalid values", () => {
  assert.equal(calculateGuardDamage(0), 0);
  assert.equal(calculateGuardDamage(-2), 0);
  assert.equal(calculateGuardDamage(Number.NaN), 0);
  assert.equal(calculateGuardDamage(Number.POSITIVE_INFINITY), 0);
});


test("Avanço Cortante corrects horizontal velocity to 0.5 blocks per tick", () => {
  const correction = calculateHorizontalVelocityCorrection(
    { x: 0, z: 1 },
    { x: 0.12, y: 0.3, z: 0.2 },
    TEST_SKILL_RANGES.dashSpeedPerTick,
  );
  assert.deepEqual(correction, { x: -0.12, z: 0.3 });
  assert.equal(correction.z + 0.2, 0.5);
});

test("Avanço Cortante velocity correction follows normalized diagonal direction", () => {
  const correction = calculateHorizontalVelocityCorrection(
    { x: 3, z: 4 },
    { x: 0, z: 0 },
    0.5,
  );
  assert.equal(Number(correction.x.toFixed(3)), 0.3);
  assert.equal(Number(correction.z.toFixed(3)), 0.4);
});

test("Avanço Cortante stops residual horizontal velocity on Recovery", () => {
  assert.deepEqual(
    calculateHorizontalStopCorrection({ x: 0.5, y: 0.2, z: -0.25 }),
    { x: -0.5, z: 0.25 },
  );
  assert.equal(calculateHorizontalStopCorrection({ x: NaN, z: 0 }), null);
});

test("Corte Ascendente normalizes target vertical speed to the two-block reference", () => {
  const target = TEST_SKILL_RANGES.risingTargetVerticalSpeed;
  assert.equal(Number(calculateVerticalVelocityCorrection({ x: 0, y: 0.2, z: 0 }, target).toFixed(2)), 0.35);
  assert.equal(Number(calculateVerticalVelocityCorrection({ x: 0, y: -0.3, z: 0 }, target).toFixed(2)), 0.85);
  assert.equal(calculateVerticalVelocityCorrection({ x: 0, y: target, z: 0 }, target), 0);
  assert.equal(calculateVerticalVelocityCorrection({ y: NaN }, target), null);
});
