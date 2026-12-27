package net.ninjatrix.fightingcraft.core.input;

public record InputEvent(PostureInput input, long tick, String source) {
    public InputEvent {
        if (input == null) {
            throw new IllegalArgumentException("Input cannot be null.");
        }
        if (tick < 0) {
            throw new IllegalArgumentException("Tick cannot be negative.");
        }
        source = source == null ? "" : source;
    }
}
