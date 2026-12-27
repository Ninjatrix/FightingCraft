// Pure per-player combat state machine for the Warrior Style test harness.
// 1 tick = 50 ms. These timings come from the approved GDD §12.4 table.

export const COMBAT_PHASES = Object.freeze({
    IDLE: "IDLE",
    STARTUP: "STARTUP",
    ACTIVE: "ACTIVE",
    RECOVERY: "RECOVERY",
});

export const TIMED_TEST_SKILL_TIMINGS = Object.freeze({
    arrowShot: Object.freeze({ startup: 2, active: 1, recovery: 7 }),
    risingSlash: Object.freeze({ startup: 5, active: 2, recovery: 8 }),
    dashSlash: Object.freeze({ startup: 3, active: 4, recovery: 9 }),
});

export function createIdleCombatState() {
    return {
        phase: COMBAT_PHASES.IDLE,
        skillKey: null,
        itemId: null,
        phaseEndsAtTick: -1,
        activeEffectExecuted: false,
    };
}

/** Begin one timed skill. A busy player cannot replace or queue another skill. */
export function tryStartTimedSkill(state, skillKey, itemId, currentTick) {
    if (!state || state.phase !== COMBAT_PHASES.IDLE) return false;
    if (!Number.isInteger(currentTick) || currentTick < 0) return false;

    const timing = TIMED_TEST_SKILL_TIMINGS[skillKey];
    if (!timing || !Number.isInteger(timing.startup) || timing.startup < 1) return false;

    state.phase = COMBAT_PHASES.STARTUP;
    state.skillKey = skillKey;
    state.itemId = itemId;
    state.phaseEndsAtTick = currentTick + timing.startup;
    state.activeEffectExecuted = false;
    return true;
}

/**
 * Advance at most one phase on a tick. The next boundary is based on the prior
 * boundary, so normal per-tick updates preserve the exact approved durations.
 * Returns the phase entered, or null when no transition is due.
 */
export function advanceCombatState(state, currentTick) {
    if (!state || !Number.isInteger(currentTick) || currentTick < 0) return null;
    if (state.phase === COMBAT_PHASES.IDLE || currentTick < state.phaseEndsAtTick) return null;

    const timing = TIMED_TEST_SKILL_TIMINGS[state.skillKey];
    if (!timing) {
        Object.assign(state, createIdleCombatState());
        return COMBAT_PHASES.IDLE;
    }

    if (state.phase === COMBAT_PHASES.STARTUP) {
        state.phase = COMBAT_PHASES.ACTIVE;
        state.phaseEndsAtTick += timing.active;
        return COMBAT_PHASES.ACTIVE;
    }

    if (state.phase === COMBAT_PHASES.ACTIVE) {
        state.phase = COMBAT_PHASES.RECOVERY;
        state.phaseEndsAtTick += timing.recovery;
        return COMBAT_PHASES.RECOVERY;
    }

    if (state.phase === COMBAT_PHASES.RECOVERY) {
        Object.assign(state, createIdleCombatState());
        return COMBAT_PHASES.IDLE;
    }

    Object.assign(state, createIdleCombatState());
    return COMBAT_PHASES.IDLE;
}

export function isCombatBusy(state) {
    return Boolean(state && state.phase !== COMBAT_PHASES.IDLE);
}
