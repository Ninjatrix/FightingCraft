// Pure temporal helpers shared by the Bedrock runtime and Node-based tests.
// This module does not execute gameplay actions; it only identifies posture prefixes.

export const INPUT_SEQUENCE_WINDOW_TICKS = 6;

// These are the posture-only prefixes of the six historical command structures.
// The final attack/charge mapping remains pending approval and is intentionally absent.
export const POSTURE_PREFIX_PATTERNS = Object.freeze([
    Object.freeze({ id: "D>D", inputs: Object.freeze(["D", "D"]) }),
    Object.freeze({ id: "D>J", inputs: Object.freeze(["D", "J"]) }),
    Object.freeze({ id: "D>D>J", inputs: Object.freeze(["D", "D", "J"]) }),
    Object.freeze({ id: "J>D", inputs: Object.freeze(["J", "D"]) }),
    Object.freeze({ id: "J>J", inputs: Object.freeze(["J", "J"]) }),
    Object.freeze({ id: "D>J>D", inputs: Object.freeze(["D", "J", "D"]) }),
]);

/**
 * Returns the longest posture-only prefix ending at the newest history entry.
 * Every `>` stage must start on a later tick, no more than `windowTicks` after
 * the previous stage. Repeated buttons are only present as new press edges when
 * the caller has observed a release in between.
 */
export function findLongestPosturePrefix(history, windowTicks = INPUT_SEQUENCE_WINDOW_TICKS) {
    if (!Array.isArray(history) || history.length < 2) return null;

    const matches = [];
    for (const pattern of POSTURE_PREFIX_PATTERNS) {
        const count = pattern.inputs.length;
        if (history.length < count) continue;

        const suffix = history.slice(-count);
        let matchesInputs = true;
        for (let index = 0; index < count; index += 1) {
            if (suffix[index]?.input !== pattern.inputs[index]) {
                matchesInputs = false;
                break;
            }
        }
        if (!matchesInputs) continue;

        const gaps = [];
        let validTiming = true;
        for (let index = 1; index < suffix.length; index += 1) {
            const gap = suffix[index].tick - suffix[index - 1].tick;
            gaps.push(gap);
            if (!Number.isInteger(gap) || gap < 1 || gap > windowTicks) {
                validTiming = false;
                break;
            }
        }
        if (!validTiming) continue;

        matches.push({
            id: pattern.id,
            inputs: [...pattern.inputs],
            gaps,
            totalTicks: suffix[suffix.length - 1].tick - suffix[0].tick,
            events: suffix.map((event) => ({ ...event })),
        });
    }

    if (matches.length === 0) return null;
    matches.sort((left, right) => {
        if (right.inputs.length !== left.inputs.length) {
            return right.inputs.length - left.inputs.length;
        }
        return right.totalTicks - left.totalTicks;
    });
    return matches[0];
}

/** Keep only the maximum temporal span required by a three-stage prefix. */
export function prunePostureHistory(history, currentTick, windowTicks = INPUT_SEQUENCE_WINDOW_TICKS) {
    if (!Array.isArray(history)) return [];
    const maxSpan = windowTicks * 2;
    return history.filter((event) => currentTick - event.tick <= maxSpan);
}
