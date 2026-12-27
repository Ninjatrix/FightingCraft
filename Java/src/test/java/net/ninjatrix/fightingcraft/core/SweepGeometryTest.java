package net.ninjatrix.fightingcraft.core;

import net.ninjatrix.fightingcraft.core.geometry.SweepGeometry;
import net.ninjatrix.fightingcraft.core.geometry.SweepMatch;
import net.ninjatrix.fightingcraft.core.geometry.SweepPoint;
import net.ninjatrix.fightingcraft.core.geometry.SweepRegion;
import net.ninjatrix.fightingcraft.core.math.Vector2;
import net.ninjatrix.fightingcraft.core.math.Vector3;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class SweepGeometryTest {
    @Test
    void filtersByForwardReachWidthAndVerticalBandAndSortsNearestFirst() {
        List<SweepPoint> points = List.of(
                new SweepPoint("far", new Vector3(0, 0, 2)),
                new SweepPoint("near", new Vector3(0, 0, 1)),
                new SweepPoint("too_far", new Vector3(0, 0, 3)),
                new SweepPoint("too_high", new Vector3(0, 3, 1)),
                new SweepPoint("too_wide", new Vector3(2, 0, 1)),
                new SweepPoint("behind", new Vector3(0, 0, -1))
        );

        List<SweepMatch> matches = SweepGeometry.filter(
                new Vector3(0, 0, 0),
                new Vector2(0, 1),
                points,
                SweepRegion.of(2.0, 1.0, -0.5, 2.0)
        );

        assertEquals(List.of("near", "far"), matches.stream().map(match -> match.point().id()).toList());
    }

    @Test
    void rejectsInvalidRegions() {
        assertTrue(SweepGeometry.filter(
                new Vector3(0, 0, 0), new Vector2(0, 1), List.of(),
                SweepRegion.of(0, 1, -1, 1)
        ).isEmpty());
    }
}
