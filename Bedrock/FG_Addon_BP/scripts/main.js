import { ButtonState, EntitySwingSource, InputButton, ItemStack, system, world } from "@minecraft/server";
import { registerWarriorSkillTestItems, updateGuardProbe, clearGuardProbe, updateCombatState, clearCombatState } from "./combat_test.js";
import {
    findLongestPosturePrefix,
    prunePostureHistory,
    INPUT_SEQUENCE_WINDOW_TICKS,
} from "./input_buffer.js";

// FightingCraft — PoC 0.3.5
// Diagnostico global de entradas D/J e itens de teste isolado do Warrior Style.
// Preserva a ativacao/saida da Postura e a gestao segura dos itens da build 0.2.6.
// Reconhece D>D por fonte e os seis prefixos historicos em modo diagnostico.
// A guarda reduz qualquer dano recebido enquanto D + A2 estiverem ativos;
// os golpes temporizados usam estados individuais sem integrar o Input Buffer final.

const ITEM_IDS = {
    warriorStyle: "fg:warrior_style",
    exitStance: "fg:exit_stance",
    switchTarget: "fg:switch_target",
    warriorWeapon: "fg:warrior_weapon",
};

const AUXILIARY_ITEM_IDS = new Set([ITEM_IDS.switchTarget, ITEM_IDS.warriorWeapon]);
const PROPERTIES = {
    stanceActive: "fg:stance_active",
    stanceSession: "fg:stance_session",
    stanceStyle: "fg:stance_style",
    itemSession: "fg:session_id",
};

const HOTBAR_SIZE = 9;
const pendingPlayers = new Set();
let sessionSequence = 0;
const inputDiagnosticStates = new Map();
const INPUT_EVENT_PULSE_TICKS = 2;
const INPUT_BUFFER_SEQUENCE_WINDOW_TICKS = INPUT_SEQUENCE_WINDOW_TICKS;
const INPUT_BUFFER_SIGNAL_HISTORY_LIMIT = 64;
const MOVEMENT_DEADZONE = 0.25;
const DIAGONAL_RATIO = 2.41421356237;

function sendPlayerMessage(player, message) {
    try {
        player.sendMessage(`[FightingCraft] ${message}`);
    } catch (error) {
        console.warn(`[FightingCraft] Nao foi possivel enviar mensagem ao jogador: ${error}`);
    }
}

function getPlayerContainer(player) {
    const inventoryComponent = player.getComponent("minecraft:inventory");
    return inventoryComponent?.container;
}

function isStanceActive(player) {
    return player.getDynamicProperty(PROPERTIES.stanceActive) === true;
}

function createSneakTracker() {
    return {
        initialized: false,
        pressed: false,
        lastPressTick: -1,
        lastReleaseTick: -1,
        pendingFirstPressTick: -1,
    };
}

function createButtonTracker() {
    return { initialized: false, pressed: false, lastPressTick: -1, lastReleaseTick: -1 };
}

function getInputDiagnosticState(player) {
    let state = inputDiagnosticStates.get(player.id);
    if (!state) {
        state = {
            // Leituras independentes de D: evento, polling de InputInfo e estado real da entidade.
            dEventPressed: null,
            dPollPressed: null,
            dEntitySneaking: null,
            jEventPressed: null,
            jPollPressed: null,
            lastDPressTick: -1000,
            lastJPressTick: -1000,
            lastA1Tick: -1000,
            lastA2Tick: -1000,
            lastSwingTick: -1000,
            lastSwingSource: "",
            lastA2Source: "",
            lastActionBar: "",
            actionBarShown: false,
            chargeStartTick: -1,
            chargeItemId: "",
            sneakTrackers: {
                playerButtonInput: createSneakTracker(),
                inputInfoPoll: createSneakTracker(),
                entityIsSneaking: createSneakTracker(),
            },
            jumpTrackers: {
                playerButtonInput: createButtonTracker(),
                inputInfoPoll: createButtonTracker(),
            },
            postureHistories: {
                playerButtonInput: [],
                inputInfoPoll: [],
            },
            inputBufferSignals: [],
        };
        inputDiagnosticStates.set(player.id, state);
    }
    return state;
}

function sendInputTrace(player, message) {
    sendPlayerMessage(player, `[FG INPUT] ${message}`);
}

// Mantem uma trilha curta de sinais brutos por jogador. Ela e diagnostica:
// nao converte automaticamente HIT em pressao A1 nem USE em A2 mantido.
function recordInputBufferSignal(player, input, kind, source, tick, details = {}) {
    const state = getInputDiagnosticState(player);
    state.inputBufferSignals.push({ input, kind, source, tick, details });
    if (state.inputBufferSignals.length > INPUT_BUFFER_SIGNAL_HISTORY_LIMIT) {
        state.inputBufferSignals.splice(0, state.inputBufferSignals.length - INPUT_BUFFER_SIGNAL_HISTORY_LIMIT);
    }
}

// D/J entram em canais separados por fonte. Assim, uma borda de playerButtonInput
// nunca e combinada com uma borda obtida por polling de InputInfo.
function recordPostureInputEdge(player, source, input, tick) {
    const state = getInputDiagnosticState(player);
    const history = state.postureHistories[source];
    if (!history) return;

    const event = { input, tick, source };
    history.push(event);
    const pruned = prunePostureHistory(history, tick, INPUT_BUFFER_SEQUENCE_WINDOW_TICKS);
    history.splice(0, history.length, ...pruned);

    recordInputBufferSignal(player, input, "PRESS_EDGE", source, tick);

    const match = findLongestPosturePrefix(history, INPUT_BUFFER_SEQUENCE_WINDOW_TICKS);
    if (!match || match.id === "D>D") return; // D>D ja possui trace detalhado proprio.

    const lastEvent = match.events[match.events.length - 1];
    const details = [];
    if (input === "J") {
        const dTracker = state.sneakTrackers[source];
        details.push(`d_held_at_j=${dTracker?.pressed === true}`);
    }
    details.push(`gaps=${match.gaps.join(",")}t`);
    details.push(`total=${match.totalTicks}t`);
    sendInputTrace(
        player,
        `IB PREFIX MATCH source=${source} pattern=${match.id} ${details.join(" ")} window=${INPUT_BUFFER_SEQUENCE_WINDOW_TICKS}t`
    );
}

function registerJumpSample(player, source, pressed, tick = system.currentTick) {
    const state = getInputDiagnosticState(player);
    const tracker = state.jumpTrackers[source];
    if (!tracker) return;

    if (!tracker.initialized) {
        tracker.initialized = true;
        tracker.pressed = pressed;
        if (pressed) {
            tracker.lastPressTick = tick;
            sendInputTrace(player, `J ${source}=DOWN (primeira leitura)@${tick}`);
            recordPostureInputEdge(player, source, "J", tick);
        }
        return;
    }

    if (tracker.pressed === pressed) return;
    tracker.pressed = pressed;

    if (pressed) {
        tracker.lastPressTick = tick;
        sendInputTrace(player, `J ${source}=DOWN@${tick}`);
        recordPostureInputEdge(player, source, "J", tick);
    } else {
        tracker.lastReleaseTick = tick;
        recordInputBufferSignal(player, "J", "RELEASE_EDGE", source, tick);
        sendInputTrace(player, `J ${source}=UP@${tick}`);
    }
}

// Expira o candidato D>D depois de 6 ticks. Cada fonte tem seu proprio
// reconhecedor: nunca misturamos eventos, polling e estado da entidade.
function expireSneakCandidate(player, source, tracker, tick) {
    if (tracker.pendingFirstPressTick < 0) return;

    const age = tick - tracker.pendingFirstPressTick;
    if (age > INPUT_BUFFER_SEQUENCE_WINDOW_TICKS) {
        sendInputTrace(
            player,
            `IB D>D EXPIRED source=${source} first=${tracker.pendingFirstPressTick} age=${age}t window=${INPUT_BUFFER_SEQUENCE_WINDOW_TICKS}t`
        );
        tracker.pendingFirstPressTick = -1;
    }
}

function expireAllSneakCandidates(player, tick = system.currentTick) {
    const state = getInputDiagnosticState(player);
    for (const [source, tracker] of Object.entries(state.sneakTrackers)) {
        expireSneakCandidate(player, source, tracker, tick);
    }
}

// Primeiro reconhecedor temporal do Input Buffer: D > D.
// Exige duas bordas de subida da mesma fonte, com uma soltura entre elas.
// A segunda borda precisa ocorrer ate 6 ticks apos a primeira (limite inclusivo).
function registerSneakSample(player, source, pressed, tick = system.currentTick) {
    const state = getInputDiagnosticState(player);
    const tracker = state.sneakTrackers[source];
    if (!tracker) return;

    expireSneakCandidate(player, source, tracker, tick);

    if (!tracker.initialized) {
        tracker.initialized = true;
        tracker.pressed = pressed;
        if (pressed) {
            tracker.lastPressTick = tick;
            tracker.pendingFirstPressTick = tick;
            sendInputTrace(player, `IB D>D START source=${source} first=${tick}`);
            sendInputTrace(player, `D ${source}=DOWN (primeira leitura)`);
            if (source !== "entityIsSneaking") recordPostureInputEdge(player, source, "D", tick);
        }
        return;
    }

    if (tracker.pressed === pressed) return;
    tracker.pressed = pressed;

    if (pressed) {
        const firstPressTick = tracker.pendingFirstPressTick;
        if (firstPressTick >= 0) {
            const delta = tick - firstPressTick;
            if (delta <= INPUT_BUFFER_SEQUENCE_WINDOW_TICKS) {
                sendInputTrace(
                    player,
                    `IB D>D MATCH source=${source} delta=${delta}t window=${INPUT_BUFFER_SEQUENCE_WINDOW_TICKS}t`
                );
                tracker.pendingFirstPressTick = -1;
            } else {
                // Salvaguarda para eventos que cheguem antes da rotina de expiracao.
                sendInputTrace(
                    player,
                    `IB D>D EXPIRED source=${source} first=${firstPressTick} age=${delta}t window=${INPUT_BUFFER_SEQUENCE_WINDOW_TICKS}t`
                );
                tracker.pendingFirstPressTick = tick;
                sendInputTrace(player, `IB D>D START source=${source} first=${tick}`);
            }
        } else {
            tracker.pendingFirstPressTick = tick;
            sendInputTrace(player, `IB D>D START source=${source} first=${tick}`);
        }

        tracker.lastPressTick = tick;
        sendInputTrace(player, `D ${source}=DOWN@${tick}`);
        if (source !== "entityIsSneaking") recordPostureInputEdge(player, source, "D", tick);
    } else {
        tracker.lastReleaseTick = tick;
        recordInputBufferSignal(player, "D", "RELEASE_EDGE", source, tick);
        sendInputTrace(player, `D ${source}=UP@${tick}`);
    }
}

function getInputModeLabel(player) {
    try {
        const mode = player.inputInfo.lastInputModeUsed;
        const labels = {
            KeyboardAndMouse: "K+M",
            Gamepad: "PAD",
            GamepadAndMouse: "PAD+M",
            Touch: "TOUCH",
            MotionController: "MOTION",
        };
        return labels[mode] ?? String(mode).toUpperCase();
    } catch (error) {
        return "INPUT?";
    }
}

function formatInputVector(value) {
    return Number.isFinite(value) ? value.toFixed(2) : "?";
}

function classifyMovementDirection(movement) {
    const x = movement?.x;
    const y = movement?.y;
    if (!Number.isFinite(x) || !Number.isFinite(y)) return "UNK";
    if (Math.hypot(x, y) < MOVEMENT_DEADZONE) return "N";
    const absX = Math.abs(x);
    const absY = Math.abs(y);
    if (absY >= absX * DIAGONAL_RATIO) return y > 0 ? "F" : "B";
    if (absX >= absY * DIAGONAL_RATIO) return x > 0 ? "L" : "R";
    if (y > 0) return x > 0 ? "FL" : "FR";
    return x > 0 ? "BL" : "BR";
}

function pollGlobalInputState(player) {
    const state = getInputDiagnosticState(player);
    const tick = system.currentTick;
    expireAllSneakCandidates(player, tick);

    try {
        const inputInfo = player.inputInfo;
        const sneakPressed = inputInfo.getButtonState(InputButton.Sneak) === ButtonState.Pressed;
        const jumpPressed = inputInfo.getButtonState(InputButton.Jump) === ButtonState.Pressed;
        state.dPollPressed = sneakPressed;
        state.jPollPressed = jumpPressed;
        registerSneakSample(player, "inputInfoPoll", sneakPressed, tick);
        registerJumpSample(player, "inputInfoPoll", jumpPressed, tick);
    } catch (error) {
        // A leitura indisponivel nao deve apagar o ultimo valor observado.
    }

    try {
        const sneaking = player.isSneaking === true;
        state.dEntitySneaking = sneaking;
        registerSneakSample(player, "entityIsSneaking", sneaking, tick);
        updateGuardProbe(player, sneaking);
    } catch (error) {
        // A entidade pode estar em transicao ou indisponivel neste tick.
    }
}

function updateInputDiagnostic(player) {
    const state = getInputDiagnosticState(player);
    let movement;
    let vectorX = NaN;
    let vectorY = NaN;
    try {
        movement = player.inputInfo.getMovementVector();
        vectorX = movement.x;
        vectorY = movement.y;
    } catch (error) {
        // Mantem ? para o vetor sem interromper o diagnostico.
    }

    const pulse = (lastTick) => system.currentTick - lastTick <= INPUT_EVENT_PULSE_TICKS ? "+" : "-";
    const mode = getInputModeLabel(player);
    const dEvent = state.dEventPressed === null ? "?" : state.dEventPressed ? "1" : "0";
    const dPoll = state.dPollPressed === null ? "?" : state.dPollPressed ? "1" : "0";
    const dEntity = state.dEntitySneaking === null ? "?" : state.dEntitySneaking ? "1" : "0";
    const jump = state.jPollPressed === null ? "?" : state.jPollPressed ? "1" : "0";
    const actionBar = `FG DIAG | ${mode} | D E${dEvent}/P${dPoll}/S${dEntity} J${jump} | MV ${formatInputVector(vectorX)},${formatInputVector(vectorY)} ${classifyMovementDirection(movement)} | A1${pulse(state.lastA1Tick)} A2${pulse(state.lastA2Tick)}`;

    if (actionBar !== state.lastActionBar) {
        try {
            player.onScreenDisplay.setActionBar(actionBar);
            state.lastActionBar = actionBar;
            state.actionBarShown = true;
        } catch (error) {
            // Falha de interface nao interfere nas entradas.
        }
    }
}

function clearInputDiagnostic(player) {
    const state = getInputDiagnosticState(player);
    try {
        player.onScreenDisplay.setActionBar("");
        state.lastActionBar = "";
        state.actionBarShown = false;
    } catch (error) {
        // O jogador pode estar sendo removido.
    }
}

// D: registra transicoes de Sneak mesmo fora da Postura e sem fg:warrior_weapon.
world.afterEvents.playerButtonInput.subscribe((event) => {
    const player = event.player;
    const state = getInputDiagnosticState(player);
    const tick = system.currentTick;

    if (event.button === InputButton.Sneak) {
        const pressed = event.newButtonState === ButtonState.Pressed;
        state.dEventPressed = pressed;
        if (pressed) state.lastDPressTick = tick;
        registerSneakSample(player, "playerButtonInput", pressed, tick);
    } else if (event.button === InputButton.Jump) {
        const pressed = event.newButtonState === ButtonState.Pressed;
        state.jEventPressed = pressed;
        if (pressed) state.lastJPressTick = tick;
        registerJumpSample(player, "playerButtonInput", pressed, tick);
        sendInputTrace(player, `J playerButtonInput=${pressed ? "DOWN" : "UP"}@${tick}`);
    }
});

// A1: registra o swing de qualquer item, em qualquer estado de Postura.
world.afterEvents.playerSwingStart.subscribe((event) => {
    const player = event.player;
    const state = getInputDiagnosticState(player);
    const tick = system.currentTick;
    const source = String(event.swingSource);
    const heldStack = event.heldItemStack ?? getPlayerContainer(player)?.getItem(player.selectedSlotIndex);
    const itemId = heldStack?.typeId ?? "empty_or_unknown";
    state.lastSwingTick = tick;
    state.lastSwingSource = source;
    if (event.swingSource === EntitySwingSource.Attack) {
        state.lastA1Tick = tick;
        recordInputBufferSignal(player, "A1", "SWING_ATTACK", "playerSwingStart", tick, { itemId });
    }
    sendInputTrace(
        player,
        `SWING@${tick} source=${source} item=${itemId}${event.swingSource === EntitySwingSource.Attack ? " [A1?]" : ""}`
    );
});

// HIT: confirmacao de contato, registrada independentemente do item e da Postura.
world.afterEvents.entityHitEntity.subscribe((event) => {
    if (event.damagingEntity.typeId !== "minecraft:player") return;
    const player = world.getPlayers().find((candidate) => candidate.id === event.damagingEntity.id);
    if (!player) return;
    const heldStack = getPlayerContainer(player)?.getItem(player.selectedSlotIndex);
    const hitTick = system.currentTick;
    recordInputBufferSignal(player, "A1", "CONTACT", "entityHitEntity", hitTick, { targetId: event.hitEntity.typeId });
    sendInputTrace(
        player,
        `HIT@${hitTick} target=${event.hitEntity.typeId} held=${heldStack?.typeId ?? "empty"}`
    );
});

// Preserva a protecao de blocos exclusivamente para a arma FG da sessao ativa.
world.beforeEvents.playerBreakBlock.subscribe((event) => {
    const player = event.player;
    const weaponStack = event.itemStack;
    if (!isStanceActive(player) || !weaponStack) return;
    const sessionId = player.getDynamicProperty(PROPERTIES.stanceSession);
    if (typeof sessionId !== "string" || sessionId.length === 0) return;
    if (!isCurrentSessionItem(weaponStack, ITEM_IDS.warriorWeapon, sessionId)) return;

    event.cancel = true;
    system.run(() => {
        try {
            if (!player.isValid || !isStanceActive(player)) return;
            if (player.getDynamicProperty(PROPERTIES.stanceSession) !== sessionId) return;
            sendInputTrace(player, `BLOCK_BREAK@${system.currentTick} item=${weaponStack.typeId} cancelado`);
        } catch (error) {
            console.warn(`[FightingCraft] Falha ao registrar tentativa de mineracao: ${error}`);
        }
    });
});

system.runInterval(() => {
    const players = world.getPlayers();
    const onlinePlayerIds = new Set();

    for (const player of players) {
        onlinePlayerIds.add(player.id);
        getInputDiagnosticState(player);
        pollGlobalInputState(player);
        updateCombatState(player);
        if (isStanceActive(player)) {
            updateInputDiagnostic(player);
        } else {
            const state = getInputDiagnosticState(player);
            if (state.actionBarShown) clearInputDiagnostic(player);
        }
    }

    for (const playerId of inputDiagnosticStates.keys()) {
        if (!onlinePlayerIds.has(playerId)) {
            inputDiagnosticStates.delete(playerId);
            clearGuardProbe(playerId);
            clearCombatState(playerId);
        }
    }
}, 1);

function findEmptyHotbarSlots(container, excludedSlot, requiredCount) {
    const emptySlots = [];
    const limit = Math.min(HOTBAR_SIZE, container.size);

    for (let slot = 0; slot < limit; slot++) {
        if (slot === excludedSlot) {
            continue;
        }

        if (container.getItem(slot) === undefined) {
            emptySlots.push(slot);
        }

        if (emptySlots.length === requiredCount) {
            return emptySlots;
        }
    }

    return undefined;
}

function createSessionItem(itemId, sessionId) {
    const stack = new ItemStack(itemId, 1);
    stack.setDynamicProperty(PROPERTIES.itemSession, sessionId);
    return stack;
}

function isCurrentSessionItem(stack, itemId, sessionId) {
    return Boolean(
        stack &&
        stack.typeId === itemId &&
        stack.getDynamicProperty(PROPERTIES.itemSession) === sessionId
    );
}

function clearStanceProperties(player) {
    player.setDynamicProperty(PROPERTIES.stanceActive, false);
    player.setDynamicProperty(PROPERTIES.stanceSession, "");
    player.setDynamicProperty(PROPERTIES.stanceStyle, "");
}

function rollbackActivation(container, styleSlot, originalStyleStack, utilitySlots, sessionId) {
    // Reverte somente itens gravados por esta tentativa e com o mesmo ID de sessão.
    for (const slot of utilitySlots) {
        try {
            const current = container.getItem(slot);
            if (
                current &&
                AUXILIARY_ITEM_IDS.has(current.typeId) &&
                current.getDynamicProperty(PROPERTIES.itemSession) === sessionId
            ) {
                container.setItem(slot, undefined);
            }
        } catch (error) {
            console.warn(`[FightingCraft] Falha ao reverter slot ${slot}: ${error}`);
        }
    }

    // O slot original só é restaurado se ainda contiver o exit_stance desta tentativa.
    try {
        const current = container.getItem(styleSlot);
        if (isCurrentSessionItem(current, ITEM_IDS.exitStance, sessionId)) {
            container.setItem(styleSlot, originalStyleStack);
        }
    } catch (error) {
        console.warn(`[FightingCraft] Falha ao restaurar o item de estilo: ${error}`);
    }
}

function activateWarriorStance(player) {
    if (isStanceActive(player)) {
        sendPlayerMessage(
            player,
            "A Postura Warrior Style já está ativa. Não foi criada outra sessão."
        );
        return;
    }

    const container = getPlayerContainer(player);
    if (!container) {
        sendPlayerMessage(
            player,
            "Não foi possível acessar seu inventário. A postura não foi ativada."
        );
        return;
    }

    const styleSlot = player.selectedSlotIndex;
    const originalStyleStack = container.getItem(styleSlot);

    if (!originalStyleStack || originalStyleStack.typeId !== ITEM_IDS.warriorStyle) {
        sendPlayerMessage(
            player,
            "Não consegui confirmar o item Estilo Guerreiro na mão. Nada foi alterado."
        );
        return;
    }

    // O próprio slot do item de estilo será ocupado pelo item de saída.
    // Apenas dois espaços vazios extras são necessários.
    const utilitySlots = findEmptyHotbarSlots(container, styleSlot, 2);
    if (!utilitySlots) {
        sendPlayerMessage(
            player,
            "Libere 2 espaços vazios na hotbar (além do slot do Estilo Guerreiro) e tente novamente. Nenhum item foi movido."
        );
        return;
    }

    sessionSequence += 1;
    const sessionId = `${player.id}:${system.currentTick}:${sessionSequence}`;

    try {
        const exitStack = createSessionItem(ITEM_IDS.exitStance, sessionId);
        const switchStack = createSessionItem(ITEM_IDS.switchTarget, sessionId);
        const weaponStack = createSessionItem(ITEM_IDS.warriorWeapon, sessionId);

        // Transforma primeiro o item de estilo no item de saída, no mesmo slot.
        container.setItem(styleSlot, exitStack);
        if (!isCurrentSessionItem(container.getItem(styleSlot), ITEM_IDS.exitStance, sessionId)) {
            throw new Error("Não foi possível substituir o item de estilo pelo item de saída.");
        }

        // Os outros dois utilitários usam somente espaços que estavam vazios.
        const auxiliaryStacks = [switchStack, weaponStack];
        for (let index = 0; index < utilitySlots.length; index++) {
            const slot = utilitySlots[index];
            if (container.getItem(slot) !== undefined) {
                throw new Error(`O slot ${slot} deixou de estar vazio antes da inserção.`);
            }
            container.setItem(slot, auxiliaryStacks[index]);

            const expectedId = index === 0 ? ITEM_IDS.switchTarget : ITEM_IDS.warriorWeapon;
            if (!isCurrentSessionItem(container.getItem(slot), expectedId, sessionId)) {
                throw new Error(`Não foi possível confirmar a inserção de ${expectedId}.`);
            }
        }

        // Só marca a postura como ativa depois da inserção dos três itens temporários.
        player.setDynamicProperty(PROPERTIES.stanceSession, sessionId);
        player.setDynamicProperty(PROPERTIES.stanceStyle, ITEM_IDS.warriorStyle);
        player.setDynamicProperty(PROPERTIES.stanceActive, true);

        sendPlayerMessage(
            player,
            "Postura Warrior Style ativada. O item de estilo foi substituído por Sair da Postura."
        );
    } catch (error) {
        rollbackActivation(container, styleSlot, originalStyleStack, utilitySlots, sessionId);
        try {
            clearStanceProperties(player);
        } catch (stateError) {
            console.warn(`[FightingCraft] Falha ao limpar estado após rollback: ${stateError}`);
        }

        console.warn(`[FightingCraft] Falha ao ativar a postura: ${error}`);
        sendPlayerMessage(
            player,
            "Não consegui concluir a ativação. A tentativa foi revertida quando possível; confira sua hotbar."
        );
    }
}

function exitWarriorStance(player, itemSessionId) {
    if (!isStanceActive(player)) {
        sendPlayerMessage(player, "A Postura Warrior Style não está ativa.");
        return;
    }

    const sessionId = player.getDynamicProperty(PROPERTIES.stanceSession);
    if (
        typeof sessionId !== "string" ||
        sessionId.length === 0 ||
        itemSessionId !== sessionId
    ) {
        sendPlayerMessage(
            player,
            "Este item de saída não pertence à sessão ativa do FightingCraft. Nenhum item foi alterado."
        );
        return;
    }

    const container = getPlayerContainer(player);
    if (!container) {
        sendPlayerMessage(
            player,
            "Não foi possível acessar seu inventário. A postura continua ativa; tente sair novamente."
        );
        return;
    }

    // Procura o exit_stance da sessão em qualquer slot do inventário.
    let exitSlot = -1;
    for (let slot = 0; slot < container.size; slot++) {
        if (isCurrentSessionItem(container.getItem(slot), ITEM_IDS.exitStance, sessionId)) {
            exitSlot = slot;
            break;
        }
    }

    if (exitSlot < 0) {
        sendPlayerMessage(
            player,
            "Não encontrei o item de saída desta sessão. A postura continua ativa para proteger seu inventário."
        );
        return;
    }

    try {
        // Remove primeiro os dois utilitários auxiliares. Se algo falhar,
        // o exit_stance continua no inventário e a saída pode ser tentada novamente.
        let removedCount = 0;
        for (let slot = 0; slot < container.size; slot++) {
            const stack = container.getItem(slot);
            if (
                stack &&
                AUXILIARY_ITEM_IDS.has(stack.typeId) &&
                stack.getDynamicProperty(PROPERTIES.itemSession) === sessionId
            ) {
                container.setItem(slot, undefined);
                removedCount++;
            }
        }

        // Restaura o item de ativação exatamente no slot em que está o exit_stance.
        const restoredStyle = new ItemStack(ITEM_IDS.warriorStyle, 1);
        container.setItem(exitSlot, restoredStyle);

        const verification = container.getItem(exitSlot);
        if (!verification || verification.typeId !== ITEM_IDS.warriorStyle) {
            // Recuperação defensiva: tenta devolver o exit_stance com o ID da sessão.
            container.setItem(exitSlot, createSessionItem(ITEM_IDS.exitStance, sessionId));
            throw new Error("Não foi possível restaurar fg:warrior_style no slot do exit_stance.");
        }

        clearStanceProperties(player);
        clearInputDiagnostic(player);
        sendPlayerMessage(
            player,
            `Postura encerrada. O item Estilo Guerreiro foi restaurado; ${removedCount} utilitário(s) auxiliar(es) removido(s).`
        );
    } catch (error) {
        console.warn(`[FightingCraft] Falha ao encerrar a postura: ${error}`);
        sendPlayerMessage(
            player,
            "Ocorreu um erro durante a limpeza. A sessão continua ativa; tente usar Sair da Postura novamente."
        );
    }
}

function handleUtilityUse(player, itemId, itemSessionId) {
    if (itemId === ITEM_IDS.exitStance) {
        exitWarriorStance(player, itemSessionId);
        return;
    }

    if (!isStanceActive(player)) {
        sendPlayerMessage(
            player,
            "Ative primeiro a Postura Warrior Style usando o item Estilo Guerreiro."
        );
        return;
    }

    const sessionId = player.getDynamicProperty(PROPERTIES.stanceSession);
    if (itemSessionId !== sessionId) {
        sendPlayerMessage(
            player,
            "Este utilitário não pertence à sessão ativa do FightingCraft."
        );
        return;
    }

    if (itemId === ITEM_IDS.switchTarget) {
        sendPlayerMessage(
            player,
            "Item Trocar Alvo reconhecido. O sistema Lock-on será implementado na Fase 3."
        );
        return;
    }

    if (itemId === ITEM_IDS.warriorWeapon) {
        // A captura A1/A2 e os traces da prova de conceito são exibidos pelo diagnóstico temporário.
        return;
    }
}

function handleItemUse(player, itemId, itemSessionId) {
    if (itemId === ITEM_IDS.warriorStyle) {
        activateWarriorStance(player);
        return;
    }
    handleUtilityUse(player, itemId, itemSessionId);
}

// Diagnostico global de A2: observa o uso de qualquer item, mas só cancela os quatro
// itens próprios do FightingCraft para preservar a lógica da Postura.
world.beforeEvents.itemUse.subscribe((event) => {
    const player = event.source;
    const itemId = event.itemStack?.typeId ?? "unknown";
    const eventTick = system.currentTick;

    // WorldBeforeEvents pode operar em contexto restrito. A mensagem é enviada no tick seguinte.
    system.run(() => {
        try {
            if (!player.isValid) return;
            const state = getInputDiagnosticState(player);
            state.lastA2Tick = eventTick;
            state.lastA2Source = "itemUse:before";
            recordInputBufferSignal(player, "A2", "USE_BEFORE", "itemUse:before", eventTick, { itemId });
            sendInputTrace(player, `ITEM_USE_BEFORE@${eventTick} item=${itemId}`);
        } catch (error) {
            console.warn(`[FightingCraft] Falha no trace global de itemUse: ${error}`);
        }
    });

    if (!Object.values(ITEM_IDS).includes(itemId)) {
        return;
    }

    // Os componentes food/use_modifiers fornecem o gesto de uso dos itens FG.
    // O consumo vanilla é cancelado apenas para os itens próprios do FightingCraft.
    event.cancel = true;

    const playerId = player.id;
    const itemSessionId = event.itemStack.getDynamicProperty(PROPERTIES.itemSession);

    if (pendingPlayers.has(playerId)) {
        return;
    }

    pendingPlayers.add(playerId);

    system.run(() => {
        try {
            if (!player.isValid) return;
            handleItemUse(player, itemId, itemSessionId);
        } catch (error) {
            console.warn(`[FightingCraft] Erro ao processar ${itemId}: ${error}`);
            sendPlayerMessage(player, "Ocorreu um erro ao processar esse item. Consulte o Content Log.");
        } finally {
            pendingPlayers.delete(playerId);
        }
    });
});

// Eventos posteriores de uso também são registrados globalmente. Eles não alteram o item.
world.afterEvents.itemUse?.subscribe((event) => {
    const player = event.source;
    const itemId = event.itemStack?.typeId ?? "unknown";
    const tick = system.currentTick;
    const state = getInputDiagnosticState(player);
    state.lastA2Tick = tick;
    state.lastA2Source = "itemUse:after";
    recordInputBufferSignal(player, "A2", "USE_AFTER", "itemUse:after", tick, { itemId });
    sendInputTrace(player, `ITEM_USE_AFTER@${tick} item=${itemId}`);
});

function logChargeEvent(eventName, event) {
    const player = event.source;
    if (!player) return;

    const tick = system.currentTick;
    const itemId = event.itemStack?.typeId ?? "unknown";
    const state = getInputDiagnosticState(player);
    const duration = Number.isFinite(event.useDuration) ? event.useDuration : "?";
    const signalKind = eventName.replace(/^ITEM_/, "");
    recordInputBufferSignal(player, "A2", `CHARGE_${signalKind}`, eventName, tick, { itemId, useDuration: duration });

    if (eventName === "ITEM_START_USE") {
        state.chargeStartTick = tick;
        state.chargeItemId = itemId;
        sendInputTrace(player, `${eventName}@${tick} item=${itemId} useDuration=${duration}t`);
        return;
    }

    if (eventName === "ITEM_RELEASE_USE") {
        const elapsed = state.chargeStartTick >= 0 ? tick - state.chargeStartTick : "?";
        sendInputTrace(
            player,
            `${eventName}@${tick} item=${itemId} held=${elapsed}t remaining=${duration}t`
        );
        state.chargeStartTick = -1;
        state.chargeItemId = "";
        return;
    }

    sendInputTrace(player, `${eventName}@${tick} item=${itemId} useDuration=${duration}t`);
    if (eventName === "ITEM_STOP_USE" || eventName === "ITEM_COMPLETE_USE") {
        state.chargeStartTick = -1;
        state.chargeItemId = "";
    }
}

world.afterEvents.itemStartUse?.subscribe((event) => logChargeEvent("ITEM_START_USE", event));
world.afterEvents.itemReleaseUse?.subscribe((event) => logChargeEvent("ITEM_RELEASE_USE", event));
world.afterEvents.itemStopUse?.subscribe((event) => logChargeEvent("ITEM_STOP_USE", event));
world.afterEvents.itemCompleteUse?.subscribe((event) => logChargeEvent("ITEM_COMPLETE_USE", event));

// Também registra o ciclo de uso/colocação em blocos, quando o item e a ação o suportam.
world.afterEvents.itemStartUseOn?.subscribe((event) => {
    const player = event.source;
    const itemId = event.itemStack?.typeId ?? "unknown";
    const blockId = event.block?.typeId ?? "unknown_block";
    sendInputTrace(player, `ITEM_START_USE_ON@${system.currentTick} item=${itemId} block=${blockId}`);
});
world.afterEvents.itemStopUseOn?.subscribe((event) => {
    const player = event.source;
    const itemId = event.itemStack?.typeId ?? "unknown";
    const blockId = event.block?.typeId ?? "unknown_block";
    sendInputTrace(player, `ITEM_STOP_USE_ON@${system.currentTick} item=${itemId} block=${blockId}`);
});

registerWarriorSkillTestItems();

system.run(() => {
    console.warn(
        "[FightingCraft] PoC 0.3.4 carregada: diagnóstico D/J, sinais A1/A2, guarda ampla e estados Startup/Active/Recovery."
    );
    for (const player of world.getPlayers()) {
        sendPlayerMessage(
            player,
            "PoC 0.3.4 ativa: guarda reduz qualquer tipo de dano com D + A2; golpes temporizados usam Startup/Active/Recovery. Use /give @s fg:test_quick_slash (etc.). Os itens de teste não dependem dos Motion Inputs."
        );
    }
});
