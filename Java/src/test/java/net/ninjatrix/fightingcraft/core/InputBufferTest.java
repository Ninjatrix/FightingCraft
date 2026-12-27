package net.ninjatrix.fightingcraft.core;

import net.ninjatrix.fightingcraft.core.input.InputBuffer;
import net.ninjatrix.fightingcraft.core.input.InputEvent;
import net.ninjatrix.fightingcraft.core.input.PostureInput;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class InputBufferTest {
    private static InputEvent event(PostureInput input, long tick) {
        return new InputEvent(input, tick, "test");
    }

    @Test
    void recognizesAllSixPostureOnlyPrefixes() {
        assertEquals("D>D", InputBuffer.findLongestPosturePrefix(List.of(event(PostureInput.D, 1), event(PostureInput.D, 4))).orElseThrow().id());
        assertEquals("D>J", InputBuffer.findLongestPosturePrefix(List.of(event(PostureInput.D, 1), event(PostureInput.J, 4))).orElseThrow().id());
        assertEquals("D>D>J", InputBuffer.findLongestPosturePrefix(List.of(event(PostureInput.D, 1), event(PostureInput.D, 3), event(PostureInput.J, 6))).orElseThrow().id());
        assertEquals("J>D", InputBuffer.findLongestPosturePrefix(List.of(event(PostureInput.J, 1), event(PostureInput.D, 4))).orElseThrow().id());
        assertEquals("J>J", InputBuffer.findLongestPosturePrefix(List.of(event(PostureInput.J, 1), event(PostureInput.J, 4))).orElseThrow().id());
        assertEquals("D>J>D", InputBuffer.findLongestPosturePrefix(List.of(event(PostureInput.D, 1), event(PostureInput.J, 3), event(PostureInput.D, 6))).orElseThrow().id());
    }

    @Test
    void acceptsSixTicksAndRejectsSevenTicksBetweenStages() {
        assertEquals("D>J", InputBuffer.findLongestPosturePrefix(List.of(event(PostureInput.D, 1), event(PostureInput.J, 7))).orElseThrow().id());
        assertTrue(InputBuffer.findLongestPosturePrefix(List.of(event(PostureInput.D, 1), event(PostureInput.J, 8))).isEmpty());
    }

    @Test
    void requiresDifferentTicksAndPrefersTheLongestSuffix() {
        assertTrue(InputBuffer.findLongestPosturePrefix(List.of(event(PostureInput.D, 5), event(PostureInput.J, 5))).isEmpty());
        assertEquals("D>D>J", InputBuffer.findLongestPosturePrefix(List.of(event(PostureInput.D, 1), event(PostureInput.D, 3), event(PostureInput.J, 5))).orElseThrow().id());
    }

    @Test
    void prunesHistoryToTheMaximumThreeStageSpan() {
        List<InputEvent> history = List.of(event(PostureInput.D, 1), event(PostureInput.J, 7), event(PostureInput.D, 13));
        assertEquals(3, InputBuffer.prunePostureHistory(history, 13).size());
        assertEquals(2, InputBuffer.prunePostureHistory(history, 14).size());
        assertEquals(0, InputBuffer.prunePostureHistory(history, 26).size());
    }
}
