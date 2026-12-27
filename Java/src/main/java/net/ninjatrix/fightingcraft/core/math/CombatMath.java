package net.ninjatrix.fightingcraft.core.math;

import java.util.Optional;

/** Pure combat calculations ported from combat_test_logic.js. */
public final class CombatMath {
    /** PoC value only; not final balance or the final Java guard specification. */
    public static final double PROVISIONAL_GUARD_DAMAGE_REDUCTION_PERCENT = 50.0;

    private static final double DIRECTION_EPSILON = 0.0001;

    private CombatMath() {
    }

    public static double calculateProvisionalGuardDamage(double incomingDamage) {
        if (!Double.isFinite(incomingDamage) || incomingDamage <= 0.0) {
            return 0.0;
        }
        double remainingMultiplier = 1.0 - PROVISIONAL_GUARD_DAMAGE_REDUCTION_PERCENT / 100.0;
        return incomingDamage * remainingMultiplier;
    }

    /** Invalid or near-zero directions fall back to +Z, matching the Bedrock helper. */
    public static Vector2 normalizeHorizontalDirection(Vector2 direction) {
        if (direction == null || !Double.isFinite(direction.x()) || !Double.isFinite(direction.z())) {
            return new Vector2(0.0, 1.0);
        }
        double length = Math.hypot(direction.x(), direction.z());
        if (length < DIRECTION_EPSILON) {
            return new Vector2(0.0, 1.0);
        }
        return new Vector2(direction.x() / length, direction.z() / length);
    }

    /**
     * Returns the horizontal velocity delta needed to reach the target speed.
     * An empty result represents invalid input; collision handling remains with Minecraft.
     */
    public static Optional<Vector2> calculateHorizontalVelocityCorrection(
            Vector2 direction,
            Vector2 currentVelocity,
            double targetSpeed
    ) {
        if (currentVelocity == null
                || !Double.isFinite(currentVelocity.x())
                || !Double.isFinite(currentVelocity.z())
                || !Double.isFinite(targetSpeed)
                || targetSpeed < 0.0) {
            return Optional.empty();
        }

        Vector2 normalized = normalizeHorizontalDirection(direction);
        return Optional.of(new Vector2(
                normalized.x() * targetSpeed - currentVelocity.x(),
                normalized.z() * targetSpeed - currentVelocity.z()
        ));
    }

    /** Returns the impulse needed to remove horizontal velocity. */
    public static Optional<Vector2> calculateHorizontalStopCorrection(Vector2 currentVelocity) {
        if (currentVelocity == null
                || !Double.isFinite(currentVelocity.x())
                || !Double.isFinite(currentVelocity.z())) {
            return Optional.empty();
        }
        return Optional.of(new Vector2(-currentVelocity.x(), -currentVelocity.z()));
    }

    /** Returns the Y-velocity delta needed to normalize a target's launch velocity. */
    public static Optional<Double> calculateVerticalVelocityCorrection(double currentY, double targetSpeed) {
        if (!Double.isFinite(currentY) || !Double.isFinite(targetSpeed)) {
            return Optional.empty();
        }
        return Optional.of(targetSpeed - currentY);
    }
}
