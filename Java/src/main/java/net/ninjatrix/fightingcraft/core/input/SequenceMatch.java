package net.ninjatrix.fightingcraft.core.input;

import java.util.List;

public record SequenceMatch(
        String id,
        List<PostureInput> inputs,
        List<Long> gaps,
        long totalTicks,
        List<InputEvent> events
) {
    public SequenceMatch {
        inputs = List.copyOf(inputs);
        gaps = List.copyOf(gaps);
        events = List.copyOf(events);
    }
}
