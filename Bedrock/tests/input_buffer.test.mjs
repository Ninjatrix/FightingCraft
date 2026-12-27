import test from "node:test";
import assert from "node:assert/strict";
import {
    findLongestPosturePrefix,
    prunePostureHistory,
    INPUT_SEQUENCE_WINDOW_TICKS,
} from "../FG_Addon_BP/scripts/input_buffer.js";

const events = (...pairs) => pairs.map(([input, tick]) => ({ input, tick, source: "test" }));

test("sequence window is six ticks", () => {
    assert.equal(INPUT_SEQUENCE_WINDOW_TICKS, 6);
});

test("recognizes every posture-only prefix", () => {
    const cases = [
        [events(["D", 1], ["D", 4]), "D>D"],
        [events(["D", 1], ["J", 4]), "D>J"],
        [events(["D", 1], ["D", 3], ["J", 6]), "D>D>J"],
        [events(["J", 1], ["D", 4]), "J>D"],
        [events(["J", 1], ["J", 4]), "J>J"],
        [events(["D", 1], ["J", 3], ["D", 6]), "D>J>D"],
    ];
    for (const [history, expected] of cases) {
        assert.equal(findLongestPosturePrefix(history)?.id, expected);
    }
});

test("accepts six ticks between every sequential stage", () => {
    assert.equal(findLongestPosturePrefix(events(["D", 1], ["J", 7]))?.id, "D>J");
    assert.equal(findLongestPosturePrefix(events(["D", 1], ["D", 7], ["J", 13]))?.id, "D>D>J");
});

test("rejects seven ticks between sequential stages", () => {
    assert.equal(findLongestPosturePrefix(events(["D", 1], ["J", 8])), null);
    assert.equal(findLongestPosturePrefix(events(["D", 1], ["D", 3], ["J", 10])), null);
});

test("does not treat same-tick inputs as a sequence", () => {
    assert.equal(findLongestPosturePrefix(events(["D", 5], ["J", 5])), null);
});

test("selects the longest matching suffix", () => {
    const result = findLongestPosturePrefix(events(["D", 1], ["D", 3], ["J", 5]));
    assert.equal(result?.id, "D>D>J");
});

test("retains the maximum span needed by three-stage sequences", () => {
    const history = events(["D", 1], ["J", 7], ["D", 13]);
    const trimmed = prunePostureHistory(history, 13);
    assert.equal(trimmed.length, 3);
    assert.equal(prunePostureHistory(history, 14).length, 2);
    assert.equal(prunePostureHistory(history, 26).length, 0);
});
