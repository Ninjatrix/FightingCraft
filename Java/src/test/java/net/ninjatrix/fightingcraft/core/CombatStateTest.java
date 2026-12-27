package net.ninjatrix.fightingcraft.core;

import net.ninjatrix.fightingcraft.core.combat.CombatMove;
import net.ninjatrix.fightingcraft.core.combat.CombatPhase;
import net.ninjatrix.fightingcraft.core.combat.CombatState;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.*;

class CombatStateTest {
    @Test
    void registersThePortedTimings() {
        assertEquals(2, CombatMove.ARROW_SHOT.startupTicks());
        assertEquals(1, CombatMove.ARROW_SHOT.activeTicks());
        assertEquals(7, CombatMove.ARROW_SHOT.recoveryTicks());
        assertEquals(5, CombatMove.RISING_SLASH.startupTicks());
        assertEquals(2, CombatMove.RISING_SLASH.activeTicks());
        assertEquals(8, CombatMove.RISING_SLASH.recoveryTicks());
        assertEquals(3, CombatMove.DASH_SLASH.startupTicks());
        assertEquals(4, CombatMove.DASH_SLASH.activeTicks());
        assertEquals(9, CombatMove.DASH_SLASH.recoveryTicks());
    }

    @Test
    void respectsStartupActiveAndRecoveryBoundaries() {
        CombatState state = new CombatState();
        assertTrue(state.tryStart(CombatMove.RISING_SLASH, "fg:warrior_style", 200));
        assertEquals(CombatPhase.STARTUP, state.phase());
        assertEquals(205, state.phaseEndsAtTick());
        assertTrue(state.advance(204).isEmpty());
        assertEquals(CombatPhase.ACTIVE, state.advance(205).orElseThrow());
        assertEquals(207, state.phaseEndsAtTick());
        assertEquals(CombatPhase.RECOVERY, state.advance(207).orElseThrow());
        assertEquals(215, state.phaseEndsAtTick());
        assertEquals(CombatPhase.IDLE, state.advance(215).orElseThrow());
        assertFalse(state.isBusy());
        assertEquals(-1, state.phaseEndsAtTick());
    }

    @Test
    void refusesToReplaceOrQueueActionsWhileBusy() {
        CombatState state = new CombatState();
        assertTrue(state.tryStart(CombatMove.ARROW_SHOT, "fg:style", 0));
        assertFalse(state.tryStart(CombatMove.DASH_SLASH, "fg:style", 1));
        state.advance(2);
        assertFalse(state.tryStart(CombatMove.RISING_SLASH, "fg:style", 2));
        state.advance(3);
        assertEquals(CombatPhase.RECOVERY, state.phase());
        assertFalse(state.tryStart(CombatMove.DASH_SLASH, "fg:style", 3));
        state.advance(10);
        assertTrue(state.tryStart(CombatMove.DASH_SLASH, "fg:style", 10));
    }

    @Test
    void dashUsesFourActiveTicksAndNineRecoveryTicks() {
        CombatState state = new CombatState();
        assertTrue(state.tryStart(CombatMove.DASH_SLASH, "fg:style", 10));
        assertEquals(CombatPhase.ACTIVE, state.advance(13).orElseThrow());
        assertEquals(17, state.phaseEndsAtTick());
        assertEquals(CombatPhase.RECOVERY, state.advance(17).orElseThrow());
        assertEquals(26, state.phaseEndsAtTick());
        assertEquals(CombatPhase.IDLE, state.advance(26).orElseThrow());
    }

    @Test
    void activeEffectCanOnlyBeMarkedDuringActive() {
        CombatState state = new CombatState();
        state.markActiveEffectExecuted();
        assertFalse(state.activeEffectExecuted());
        state.tryStart(CombatMove.ARROW_SHOT, "fg:style", 0);
        state.advance(2);
        state.markActiveEffectExecuted();
        assertTrue(state.activeEffectExecuted());
    }
}
