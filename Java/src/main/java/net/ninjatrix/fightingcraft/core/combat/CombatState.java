package net.ninjatrix.fightingcraft.core.combat;

import java.util.Optional;

/**
 * Pure temporal state machine. It does not call Minecraft APIs or apply effects.
 * The game integration should advance it once per server tick for each player.
 */
public final class CombatState {
    private CombatPhase phase = CombatPhase.IDLE;
    private CombatMove move;
    private String sourceItemId;
    private long phaseEndsAtTick = -1;
    private boolean activeEffectExecuted;

    /** Starts an action only when the player is idle. No buffering or queueing. */
    public boolean tryStart(CombatMove requestedMove, String itemId, long currentTick) {
        if (phase != CombatPhase.IDLE || requestedMove == null || currentTick < 0) {
            return false;
        }

        phase = CombatPhase.STARTUP;
        move = requestedMove;
        sourceItemId = itemId;
        phaseEndsAtTick = currentTick + requestedMove.startupTicks();
        activeEffectExecuted = false;
        return true;
    }

    /**
     * Advances at most one phase per call, matching the Bedrock tick controller.
     * The next deadline is based on the previous deadline, preserving phase
     * lengths when this method is called every tick.
     */
    public Optional<CombatPhase> advance(long currentTick) {
        if (currentTick < 0 || phase == CombatPhase.IDLE || currentTick < phaseEndsAtTick) {
            return Optional.empty();
        }

        if (move == null) {
            reset();
            return Optional.of(CombatPhase.IDLE);
        }

        return switch (phase) {
            case STARTUP -> {
                phase = CombatPhase.ACTIVE;
                phaseEndsAtTick += move.activeTicks();
                yield Optional.of(CombatPhase.ACTIVE);
            }
            case ACTIVE -> {
                phase = CombatPhase.RECOVERY;
                phaseEndsAtTick += move.recoveryTicks();
                yield Optional.of(CombatPhase.RECOVERY);
            }
            case RECOVERY -> {
                reset();
                yield Optional.of(CombatPhase.IDLE);
            }
            case IDLE -> Optional.empty();
        };
    }

    public boolean isBusy() {
        return phase != CombatPhase.IDLE;
    }

    public void markActiveEffectExecuted() {
        if (phase == CombatPhase.ACTIVE) {
            activeEffectExecuted = true;
        }
    }

    public void reset() {
        phase = CombatPhase.IDLE;
        move = null;
        sourceItemId = null;
        phaseEndsAtTick = -1;
        activeEffectExecuted = false;
    }

    public CombatPhase phase() {
        return phase;
    }

    public Optional<CombatMove> move() {
        return Optional.ofNullable(move);
    }

    public Optional<String> sourceItemId() {
        return Optional.ofNullable(sourceItemId);
    }

    public long phaseEndsAtTick() {
        return phaseEndsAtTick;
    }

    public boolean activeEffectExecuted() {
        return activeEffectExecuted;
    }
}
