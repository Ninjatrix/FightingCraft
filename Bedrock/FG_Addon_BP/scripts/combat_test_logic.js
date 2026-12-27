// Pure test definitions for the Warrior Style skill test harness.
// Values represent the initial Wooden-tier reference and are not balance tuning.
// The guard reduction is a temporary test parameter, not final combat balance.
export const TEST_SKILL_IDS = Object.freeze({
    quickSlash: "fg:test_quick_slash",
    guard: "fg:test_guard",
    arrowShot: "fg:test_arrow_shot",
    risingSlash: "fg:test_rising_slash",
    dashSlash: "fg:test_dash_slash",
});

export const TEST_SKILL_DAMAGE = Object.freeze({
    quickSlash: 4,
    arrowShotReference: 6,
    risingSlash: 5.5,
    dashSlash: 5,
    sweepSecondary: 1,
});

export const GUARD_DAMAGE_REDUCTION_PERCENT = 50;
export const GUARD_DAMAGE_REMAINING_MULTIPLIER = 1 - GUARD_DAMAGE_REDUCTION_PERCENT / 100;

export function calculateGuardDamage(incomingDamage) {
    if (!Number.isFinite(incomingDamage) || incomingDamage <= 0) return 0;
    return incomingDamage * GUARD_DAMAGE_REMAINING_MULTIPLIER;
}

export const TEST_SKILL_RANGES = Object.freeze({
    melee: 3,
    arrowSpeed: 3,
    // Targeted horizontal speed makes the four-tick dash cover about two
    // blocks on unobstructed, level ground. Collisions can shorten the travel.
    dashDistance: 2.0,
    dashActiveTicks: 4,
    dashSpeedPerTick: 0.5,
    dashSweep: Object.freeze({ reach: 2.0, halfWidth: 0.95, minVertical: -1.0, maxVertical: 1.75, minForward: -0.15 }),
    risingSweep: Object.freeze({ reach: 2.0, halfWidth: 1.0, minVertical: -0.5, maxVertical: 2.0, minForward: -0.15 }),
    // Initial vertical impulse targeting an approximately 2-block rise.
    // Actual height depends on entity physics and existing velocity; calibrate in-game.
    risingTargetVerticalSpeed: 0.55,
    risingPlayerVerticalImpulse: 0.25,
});

export function isTestSkillItem(itemId) {
    return Object.values(TEST_SKILL_IDS).includes(itemId) && itemId !== TEST_SKILL_IDS.guard;
}

export function isGuardTestItem(itemId) {
    return itemId === TEST_SKILL_IDS.guard;
}

export function shouldShowGuard(sneaking, a2Held) {
    return sneaking === true && a2Held === true;
}

export function normalizeHorizontalDirection(direction) {
    const x = Number(direction?.x);
    const z = Number(direction?.z);
    if (!Number.isFinite(x) || !Number.isFinite(z)) return { x: 0, z: 1 };
    const length = Math.hypot(x, z);
    if (length < 0.0001) return { x: 0, z: 1 };
    return { x: x / length, z: z / length };
}

/**
 * Return the horizontal impulse needed to align the entity's current velocity
 * with the requested dash direction and speed. The caller still uses the
 * entity's normal physics/collision handling; this is not a teleport.
 */
export function calculateHorizontalVelocityCorrection(direction, velocity, targetSpeed) {
    const normalized = normalizeHorizontalDirection(direction);
    const currentX = Number(velocity?.x);
    const currentZ = Number(velocity?.z);
    const speed = Number(targetSpeed);
    if (![currentX, currentZ, speed].every(Number.isFinite) || speed < 0) return null;
    return {
        x: normalized.x * speed - currentX,
        z: normalized.z * speed - currentZ,
    };
}

/** Return a horizontal impulse that removes the current horizontal velocity. */
export function calculateHorizontalStopCorrection(velocity) {
    const currentX = Number(velocity?.x);
    const currentZ = Number(velocity?.z);
    if (![currentX, currentZ].every(Number.isFinite)) return null;
    return { x: -currentX, z: -currentZ };
}

/**
 * Return the vertical impulse needed to set a target upward launch velocity.
 * This normalizes pre-existing vertical motion before the rising-slash launch.
 */
export function calculateVerticalVelocityCorrection(velocity, targetSpeed) {
    const currentY = Number(velocity?.y);
    const speed = Number(targetSpeed);
    if (![currentY, speed].every(Number.isFinite)) return null;
    return speed - currentY;
}
