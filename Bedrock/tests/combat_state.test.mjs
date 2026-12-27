import test from "node:test";
import assert from "node:assert/strict";
import {
  COMBAT_PHASES,
  TIMED_TEST_SKILL_TIMINGS,
  createIdleCombatState,
  tryStartTimedSkill,
  advanceCombatState,
  isCombatBusy,
} from "../FG_Addon_BP/scripts/combat_state.js";

test("approved Startup/Active/Recovery timings are registered", () => {
  assert.deepEqual(TIMED_TEST_SKILL_TIMINGS.arrowShot, { startup: 2, active: 1, recovery: 7 });
  assert.deepEqual(TIMED_TEST_SKILL_TIMINGS.risingSlash, { startup: 5, active: 2, recovery: 8 });
  assert.deepEqual(TIMED_TEST_SKILL_TIMINGS.dashSlash, { startup: 3, active: 4, recovery: 9 });
  assert.equal(Object.hasOwn(TIMED_TEST_SKILL_TIMINGS, "quickSlash"), false);
});

test("a timed skill starts in Startup and respects the boundary tick", () => {
  const state = createIdleCombatState();
  assert.equal(tryStartTimedSkill(state, "arrowShot", "fg:test_arrow_shot", 100), true);
  assert.equal(state.phase, COMBAT_PHASES.STARTUP);
  assert.equal(state.phaseEndsAtTick, 102);
  assert.equal(advanceCombatState(state, 101), null);
  assert.equal(advanceCombatState(state, 102), COMBAT_PHASES.ACTIVE);
  assert.equal(state.phaseEndsAtTick, 103);
});

test("an action proceeds through Active and Recovery and returns to Idle", () => {
  const state = createIdleCombatState();
  tryStartTimedSkill(state, "risingSlash", "fg:test_rising_slash", 200);
  assert.equal(advanceCombatState(state, 205), COMBAT_PHASES.ACTIVE);
  assert.equal(state.phaseEndsAtTick, 207);
  assert.equal(advanceCombatState(state, 206), null);
  assert.equal(advanceCombatState(state, 207), COMBAT_PHASES.RECOVERY);
  assert.equal(state.phaseEndsAtTick, 215);
  assert.equal(advanceCombatState(state, 214), null);
  assert.equal(advanceCombatState(state, 215), COMBAT_PHASES.IDLE);
  assert.equal(state.phase, COMBAT_PHASES.IDLE);
  assert.equal(state.skillKey, null);
  assert.equal(state.itemId, null);
});

test("Avanço Cortante preserves four Active ticks and nine Recovery ticks", () => {
  const state = createIdleCombatState();
  tryStartTimedSkill(state, "dashSlash", "fg:test_dash_slash", 10);
  assert.equal(advanceCombatState(state, 13), COMBAT_PHASES.ACTIVE);
  assert.equal(state.phaseEndsAtTick, 17);
  assert.equal(advanceCombatState(state, 17), COMBAT_PHASES.RECOVERY);
  assert.equal(state.phaseEndsAtTick, 26);
  assert.equal(advanceCombatState(state, 26), COMBAT_PHASES.IDLE);
});

test("a second action cannot replace or queue during Startup, Active, or Recovery", () => {
  const state = createIdleCombatState();
  assert.equal(tryStartTimedSkill(state, "arrowShot", "fg:test_arrow_shot", 0), true);
  assert.equal(isCombatBusy(state), true);
  assert.equal(tryStartTimedSkill(state, "dashSlash", "fg:test_dash_slash", 1), false);
  advanceCombatState(state, 2);
  assert.equal(tryStartTimedSkill(state, "risingSlash", "fg:test_rising_slash", 2), false);
  advanceCombatState(state, 3);
  assert.equal(state.phase, COMBAT_PHASES.RECOVERY);
  assert.equal(tryStartTimedSkill(state, "dashSlash", "fg:test_dash_slash", 3), false);
  advanceCombatState(state, 10);
  assert.equal(isCombatBusy(state), false);
  assert.equal(tryStartTimedSkill(state, "dashSlash", "fg:test_dash_slash", 10), true);
});

test("invalid skill names and invalid ticks do not start actions", () => {
  const state = createIdleCombatState();
  assert.equal(tryStartTimedSkill(state, "quickSlash", "fg:test_quick_slash", 1), false);
  assert.equal(tryStartTimedSkill(state, "arrowShot", "fg:test_arrow_shot", -1), false);
  assert.equal(tryStartTimedSkill(state, "arrowShot", "fg:test_arrow_shot", 1.5), false);
  assert.equal(state.phase, COMBAT_PHASES.IDLE);
});
