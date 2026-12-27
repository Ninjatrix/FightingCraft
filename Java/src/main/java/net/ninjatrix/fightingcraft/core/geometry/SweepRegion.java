package net.ninjatrix.fightingcraft.core.geometry;

public record SweepRegion(
        double reach,
        double halfWidth,
        double minVertical,
        double maxVertical,
        double minForward
) {
    public static SweepRegion of(double reach, double halfWidth, double minVertical, double maxVertical) {
        return new SweepRegion(reach, halfWidth, minVertical, maxVertical, -0.15);
    }
}
