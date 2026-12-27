package net.ninjatrix.fightingcraft.core.combat;

/** Initial timing references ported from the Bedrock PoC 0.3.6. */
public enum CombatMove {
    ARROW_SHOT(2, 1, 7),
    RISING_SLASH(5, 2, 8),
    DASH_SLASH(3, 4, 9);

    private final int startupTicks;
    private final int activeTicks;
    private final int recoveryTicks;

    CombatMove(int startupTicks, int activeTicks, int recoveryTicks) {
        if (startupTicks < 1 || activeTicks < 1 || recoveryTicks < 1) {
            throw new IllegalArgumentException("Combat phase durations must be positive.");
        }
        this.startupTicks = startupTicks;
        this.activeTicks = activeTicks;
        this.recoveryTicks = recoveryTicks;
    }

    public int startupTicks() {
        return startupTicks;
    }

    public int activeTicks() {
        return activeTicks;
    }

    public int recoveryTicks() {
        return recoveryTicks;
    }
}
