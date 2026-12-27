package net.ninjatrix.fightingcraft.core.input;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;

/**
 * Recognizes posture-only prefixes from the legacy input diagnostics.
 * This is not yet the final mapping from command sequences to combat moves.
 */
public final class InputBuffer {
    public static final int DEFAULT_SEQUENCE_WINDOW_TICKS = 6;

    private static final List<List<PostureInput>> PREFIX_PATTERNS = List.of(
            List.of(PostureInput.D, PostureInput.D),
            List.of(PostureInput.D, PostureInput.J),
            List.of(PostureInput.D, PostureInput.D, PostureInput.J),
            List.of(PostureInput.J, PostureInput.D),
            List.of(PostureInput.J, PostureInput.J),
            List.of(PostureInput.D, PostureInput.J, PostureInput.D)
    );

    private InputBuffer() {
    }

    public static Optional<SequenceMatch> findLongestPosturePrefix(List<InputEvent> history) {
        return findLongestPosturePrefix(history, DEFAULT_SEQUENCE_WINDOW_TICKS);
    }

    public static Optional<SequenceMatch> findLongestPosturePrefix(
            List<InputEvent> history,
            int windowTicks
    ) {
        if (history == null || history.size() < 2 || windowTicks < 1) {
            return Optional.empty();
        }

        List<SequenceMatch> matches = new ArrayList<>();
        for (List<PostureInput> pattern : PREFIX_PATTERNS) {
            int count = pattern.size();
            if (history.size() < count) {
                continue;
            }

            List<InputEvent> suffix = history.subList(history.size() - count, history.size());
            boolean matchesInputs = true;
            for (int index = 0; index < count; index++) {
                if (suffix.get(index).input() != pattern.get(index)) {
                    matchesInputs = false;
                    break;
                }
            }
            if (!matchesInputs) {
                continue;
            }

            List<Long> gaps = new ArrayList<>();
            boolean validTiming = true;
            for (int index = 1; index < suffix.size(); index++) {
                long gap = suffix.get(index).tick() - suffix.get(index - 1).tick();
                gaps.add(gap);
                if (gap < 1 || gap > windowTicks) {
                    validTiming = false;
                    break;
                }
            }
            if (!validTiming) {
                continue;
            }

            long totalTicks = suffix.get(suffix.size() - 1).tick() - suffix.get(0).tick();
            String id = pattern.stream().map(Enum::name).reduce((a, b) -> a + ">" + b).orElse("");
            matches.add(new SequenceMatch(id, pattern, gaps, totalTicks, suffix));
        }

        return matches.stream()
                .sorted(Comparator
                        .comparingInt((SequenceMatch match) -> match.inputs().size()).reversed()
                        .thenComparing(SequenceMatch::totalTicks, Comparator.reverseOrder()))
                .findFirst();
    }

    /** Retains the maximum temporal span required by a three-stage prefix. */
    public static List<InputEvent> prunePostureHistory(List<InputEvent> history, long currentTick) {
        return prunePostureHistory(history, currentTick, DEFAULT_SEQUENCE_WINDOW_TICKS);
    }

    public static List<InputEvent> prunePostureHistory(
            List<InputEvent> history,
            long currentTick,
            int windowTicks
    ) {
        if (history == null || windowTicks < 0) {
            return List.of();
        }
        long maxSpan = (long) windowTicks * 2L;
        return history.stream()
                .filter(event -> currentTick - event.tick() <= maxSpan)
                .toList();
    }
}
