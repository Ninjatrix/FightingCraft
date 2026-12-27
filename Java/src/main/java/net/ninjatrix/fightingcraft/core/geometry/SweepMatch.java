package net.ninjatrix.fightingcraft.core.geometry;

public record SweepMatch(
        SweepPoint point,
        double forwardDistance,
        double lateralDistance,
        double verticalOffset
) {
}
