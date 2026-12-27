package net.ninjatrix.fightingcraft.core.geometry;

import net.ninjatrix.fightingcraft.core.math.CombatMath;
import net.ninjatrix.fightingcraft.core.math.Vector2;
import net.ninjatrix.fightingcraft.core.math.Vector3;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/** Pure forward-facing sweep projection and filtering. */
public final class SweepGeometry {
    private SweepGeometry() {
    }

    public static List<SweepMatch> filter(
            Vector3 origin,
            Vector2 direction,
            List<SweepPoint> points,
            SweepRegion region
    ) {
        if (origin == null || points == null || region == null) {
            return List.of();
        }

        if (!Double.isFinite(region.reach())
                || !Double.isFinite(region.halfWidth())
                || !Double.isFinite(region.minVertical())
                || !Double.isFinite(region.maxVertical())
                || !Double.isFinite(region.minForward())
                || region.reach() <= 0.0
                || region.halfWidth() < 0.0
                || region.minVertical() > region.maxVertical()) {
            return List.of();
        }

        Vector2 forward = CombatMath.normalizeHorizontalDirection(direction);
        List<SweepMatch> matches = new ArrayList<>();
        for (SweepPoint point : points) {
            if (point == null || point.id() == null || point.location() == null) {
                continue;
            }

            Vector3 location = point.location();
            double dx = location.x() - origin.x();
            double dy = location.y() - origin.y();
            double dz = location.z() - origin.z();
            if (!Double.isFinite(dx) || !Double.isFinite(dy) || !Double.isFinite(dz)) {
                continue;
            }

            double forwardDistance = dx * forward.x() + dz * forward.z();
            double lateralDistance = dx * -forward.z() + dz * forward.x();
            if (forwardDistance < region.minForward() || forwardDistance > region.reach()) {
                continue;
            }
            if (Math.abs(lateralDistance) > region.halfWidth()) {
                continue;
            }
            if (dy < region.minVertical() || dy > region.maxVertical()) {
                continue;
            }
            matches.add(new SweepMatch(point, forwardDistance, lateralDistance, dy));
        }

        matches.sort(Comparator
                .comparingDouble(SweepMatch::forwardDistance)
                .thenComparingDouble(match -> Math.abs(match.lateralDistance())));
        return List.copyOf(matches);
    }
}
