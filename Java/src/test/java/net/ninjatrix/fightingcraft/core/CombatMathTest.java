package net.ninjatrix.fightingcraft.core;

import net.ninjatrix.fightingcraft.core.math.CombatMath;
import net.ninjatrix.fightingcraft.core.math.Vector2;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class CombatMathTest {
    @Test
    void provisionalGuardReducesPositiveDamageByHalf() {
        assertEquals(2.0, CombatMath.calculateProvisionalGuardDamage(4.0), 1.0e-9);
        assertEquals(0.75, CombatMath.calculateProvisionalGuardDamage(1.5), 1.0e-9);
        assertEquals(0.0, CombatMath.calculateProvisionalGuardDamage(0.0), 1.0e-9);
        assertEquals(0.0, CombatMath.calculateProvisionalGuardDamage(Double.NaN), 1.0e-9);
    }

    @Test
    void normalizesDirectionAndHandlesZeroVector() {
        Vector2 normalized = CombatMath.normalizeHorizontalDirection(new Vector2(3, 4));
        assertEquals(0.6, normalized.x(), 1.0e-9);
        assertEquals(0.8, normalized.z(), 1.0e-9);
        assertEquals(new Vector2(0, 1), CombatMath.normalizeHorizontalDirection(new Vector2(0, 0)));
    }

    @Test
    void calculatesDashVelocityCorrection() {
        Vector2 correction = CombatMath.calculateHorizontalVelocityCorrection(
                new Vector2(0, 1), new Vector2(0.12, 0.2), 0.5
        ).orElseThrow();
        assertEquals(-0.12, correction.x(), 1.0e-9);
        assertEquals(0.3, correction.z(), 1.0e-9);
        assertEquals(new Vector2(-0.5, 0.25),
                CombatMath.calculateHorizontalStopCorrection(new Vector2(0.5, -0.25)).orElseThrow());
    }

    @Test
    void normalizesVerticalLaunchVelocity() {
        assertEquals(0.35,
                CombatMath.calculateVerticalVelocityCorrection(0.2, 0.55).orElseThrow(), 1.0e-9);
        assertEquals(0.85,
                CombatMath.calculateVerticalVelocityCorrection(-0.3, 0.55).orElseThrow(), 1.0e-9);
    }
}
