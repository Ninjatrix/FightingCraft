import { EntityDamageCause, world, system } from "@minecraft/server";
import {
    TEST_SKILL_IDS,
    TEST_SKILL_DAMAGE,
    TEST_SKILL_RANGES,
    isTestSkillItem,
    isGuardTestItem,
    shouldShowGuard,
    normalizeHorizontalDirection,
    GUARD_DAMAGE_REDUCTION_PERCENT,
    calculateGuardDamage,
    calculateHorizontalVelocityCorrection,
    calculateHorizontalStopCorrection,
    calculateVerticalVelocityCorrection,
} from "./combat_test_logic.js";
import {
    COMBAT_PHASES,
    TIMED_TEST_SKILL_TIMINGS,
    createIdleCombatState,
    tryStartTimedSkill,
    advanceCombatState,
    isCombatBusy,
} from "./combat_state.js";
import { filterSweepPoints } from "./sweep_geometry.js";

const guardStates = new Map();
const combatStates = new Map();
const pendingTestSkillPlayers = new Set();
const activeSkillRuntimes = new Map();

const ITEM_TO_TIMED_SKILL = Object.freeze({
    [TEST_SKILL_IDS.arrowShot]: "arrowShot",
    [TEST_SKILL_IDS.risingSlash]: "risingSlash",
    [TEST_SKILL_IDS.dashSlash]: "dashSlash",
});

function send(player, message) {
    try {
        player.sendMessage(`[FightingCraft] [SKILL TEST] ${message}`);
    } catch (error) {
        console.warn(`[FightingCraft] Could not send skill test message: ${error}`);
    }
}

function getGuardState(player) {
    let state = guardStates.get(player.id);
    if (!state) {
        state = { a2Held: false, sneaking: false, active: false, lastItemId: "" };
        guardStates.set(player.id, state);
    }
    return state;
}

function syncGuardState(player) {
    const state = getGuardState(player);
    const active = shouldShowGuard(state.sneaking, state.a2Held);
    if (active === state.active) return;
    state.active = active;
    if (active) {
        send(player, `GUARD INPUT ACTIVE — D agachado + A2 mantido. Redução configurada: ${GUARD_DAMAGE_REDUCTION_PERCENT}% para qualquer tipo de dano recebido.`);
    } else {
        send(player, "GUARD INPUT INACTIVE — D ou A2 foi solto.");
    }
}

/** Called once per tick from the global input poll. Uses the entity sneak state. */
export function updateGuardProbe(player, sneaking) {
    const state = getGuardState(player);
    state.sneaking = sneaking === true;
    syncGuardState(player);
}

export function clearGuardProbe(playerId) {
    guardStates.delete(playerId);
}

function getCombatState(player) {
    let state = combatStates.get(player.id);
    if (!state) {
        state = createIdleCombatState();
        combatStates.set(player.id, state);
    }
    return state;
}

export function clearCombatState(playerId) {
    combatStates.delete(playerId);
    activeSkillRuntimes.delete(playerId);
    pendingTestSkillPlayers.delete(playerId);
}

function findTargetInView(player, maxDistance = TEST_SKILL_RANGES.melee) {
    try {
        const hits = player.getEntitiesFromViewDirection({
            maxDistance,
            excludeTypes: ["minecraft:item", "minecraft:xp_orb"],
            includeLiquidBlocks: false,
            includePassableBlocks: false,
        });
        for (const hit of hits) {
            const target = hit.entity;
            if (!target || target.id === player.id || !target.isValid) continue;
            if (!target.getComponent("minecraft:health")) continue;
            return { entity: target, distance: hit.distance };
        }
    } catch (error) {
        send(player, `Não foi possível consultar o alvo pela mira: ${error}`);
    }
    return undefined;
}

function applyCombatDamage(player, target, amount, label) {
    try {
        const applied = target.applyDamage(amount, {
            cause: EntityDamageCause.entityAttack,
            damagingEntity: player,
        });
        send(player, `${label}: alvo=${target.typeId}; dano solicitado=${amount}; applyDamage=${applied}`);
        return applied;
    } catch (error) {
        send(player, `${label}: falha ao aplicar dano: ${error}`);
        return false;
    }
}

function runQuickSlash(player) {
    const hit = findTargetInView(player, TEST_SKILL_RANGES.melee);
    if (!hit) {
        send(player, "CORTE RÁPIDO: nenhum alvo vivo na mira até 3 blocos. Nenhum dano aplicado.");
        return;
    }
    applyCombatDamage(player, hit.entity, TEST_SKILL_DAMAGE.quickSlash, "CORTE RÁPIDO");
}

function runArrowShot(player) {
    try {
        const direction = player.getViewDirection();
        const origin = player.getHeadLocation();
        const spawnLocation = {
            x: origin.x + direction.x * 0.65,
            y: origin.y + direction.y * 0.65,
            z: origin.z + direction.z * 0.65,
        };
        const arrow = player.dimension.spawnEntity("minecraft:arrow", spawnLocation);
        const projectile = arrow.getComponent("minecraft:projectile");
        if (!projectile) {
            arrow.remove();
            send(player, "DISPARO DE FLECHA: minecraft:arrow não forneceu minecraft:projectile.");
            return;
        }
        projectile.owner = player;
        projectile.shoot({
            x: direction.x * TEST_SKILL_RANGES.arrowSpeed,
            y: direction.y * TEST_SKILL_RANGES.arrowSpeed,
            z: direction.z * TEST_SKILL_RANGES.arrowSpeed,
        });
        send(player, `DISPARO DE FLECHA: projétil criado; velocidade vetorial de teste=${TEST_SKILL_RANGES.arrowSpeed}. O dano observado ainda precisa ser medido no Bedrock.`);
    } catch (error) {
        send(player, `DISPARO DE FLECHA: falha ao criar/disparar o projétil: ${error}`);
    }
}

function createActiveSkillRuntime(player, skillKey) {
    return {
        skillKey,
        direction: normalizeHorizontalDirection(player.getViewDirection()),
        startLocation: { x: player.location.x, y: player.location.y, z: player.location.z },
        activeTicksProcessed: 0,
        primaryHit: false,
        hitEntityIds: new Set(),
        playerImpulseApplied: false,
    };
}

function collectSweepCandidates(player, direction, geometry) {
    try {
        const origin = player.location;
        const verticalExtent = Math.max(Math.abs(geometry.minVertical), Math.abs(geometry.maxVertical));
        const searchRadius = Math.hypot(geometry.reach, geometry.halfWidth, verticalExtent) + 0.5;
        const nearby = player.dimension.getEntities({
            location: origin,
            maxDistance: searchRadius,
            excludeTypes: ["minecraft:item", "minecraft:xp_orb"],
        });
        const points = [];
        for (const entity of nearby) {
            if (!entity || entity.id === player.id || !entity.isValid) continue;
            try {
                if (!entity.getComponent("minecraft:health")) continue;
                points.push({ id: entity.id, entity, location: entity.location });
            } catch {
                // Ignore entities that do not expose a readable health component.
            }
        }
        return filterSweepPoints(origin, direction, points, geometry);
    } catch (error) {
        send(player, `Não foi possível consultar a área do sweep: ${error}`);
        return [];
    }
}

function applySweepTargetKnockback(player, entity, direction, kind, isPrimary) {
    try {
        if (kind === "risingSlash") {
            // Normalize vertical velocity so the launch starts from the same
            // upward reference even if the creature was already rising/falling.
            const currentVelocity = entity.getVelocity();
            const verticalCorrection = calculateVerticalVelocityCorrection(
                currentVelocity,
                TEST_SKILL_RANGES.risingTargetVerticalSpeed,
            );
            if (!Number.isFinite(verticalCorrection)) {
                throw new Error("não foi possível calcular a correção vertical do alvo");
            }
            entity.applyImpulse({
                x: direction.x * (isPrimary ? 0.18 : 0.1),
                y: verticalCorrection,
                z: direction.z * (isPrimary ? 0.18 : 0.1),
            });
        } else {
            // Provisional sweep knockback values; calibrate against vanilla in-game.
            entity.applyImpulse({
                x: direction.x * (isPrimary ? 0.35 : 0.2),
                y: isPrimary ? 0.05 : 0.02,
                z: direction.z * (isPrimary ? 0.35 : 0.2),
            });
        }
    } catch (error) {
        send(player, `Dano aplicado, mas o knockback do sweep falhou: ${error}`);
    }
}

function applyActiveSweepTick(player, runtime, kind) {
    const geometry = kind === "risingSlash"
        ? TEST_SKILL_RANGES.risingSweep
        : TEST_SKILL_RANGES.dashSweep;
    const candidates = collectSweepCandidates(player, runtime.direction, geometry);
    let newlyHitPrimary = false;

    for (const candidate of candidates) {
        const target = candidate.entity;
        if (!target?.isValid || runtime.hitEntityIds.has(target.id)) continue;

        const isPrimary = !runtime.primaryHit;
        runtime.hitEntityIds.add(target.id);
        const damage = isPrimary
            ? (kind === "risingSlash" ? TEST_SKILL_DAMAGE.risingSlash : TEST_SKILL_DAMAGE.dashSlash)
            : TEST_SKILL_DAMAGE.sweepSecondary;
        const label = isPrimary
            ? (kind === "risingSlash" ? "CORTE ASCENDENTE — ALVO PRINCIPAL" : "AVANÇO CORTANTE — ALVO PRINCIPAL")
            : `${kind === "risingSlash" ? "CORTE ASCENDENTE" : "AVANÇO CORTANTE"} — ALVO SECUNDÁRIO`;

        const damaged = applyCombatDamage(player, target, damage, label);
        if (!damaged) continue;

        if (isPrimary) {
            runtime.primaryHit = true;
            newlyHitPrimary = true;
            applySweepTargetKnockback(player, target, runtime.direction, kind, true);
            if (kind === "risingSlash" && !runtime.playerImpulseApplied) {
                try {
                    player.applyImpulse({ x: 0, y: TEST_SKILL_RANGES.risingPlayerVerticalImpulse, z: 0 });
                    runtime.playerImpulseApplied = true;
                } catch (error) {
                    send(player, `CORTE ASCENDENTE: falha ao aplicar impulso vertical no jogador: ${error}`);
                }
            }
            continue;
        }

        // Secondary targets are eligible only after the primary target has
        // successfully received the special attack damage.
        if (runtime.primaryHit) {
            applySweepTargetKnockback(player, target, runtime.direction, kind, false);
        }
    }

    runtime.activeTicksProcessed += 1;
    if (newlyHitPrimary) {
        const name = kind === "risingSlash" ? "CORTE ASCENDENTE" : "AVANÇO CORTANTE";
        send(player, `${name}: alvo principal atingido; sweep secundário ativado. Alcance configurado: 2 blocos. Alvos atingidos nesta execução não podem receber outro acerto.`);
    }
}

function runDashSlashActiveTick(player, runtime) {
    try {
        const currentVelocity = player.getVelocity();
        const correction = calculateHorizontalVelocityCorrection(
            runtime.direction,
            currentVelocity,
            TEST_SKILL_RANGES.dashSpeedPerTick,
        );
        if (!correction) throw new Error("não foi possível calcular a correção horizontal");
        player.applyImpulse({ x: correction.x, y: 0, z: correction.z });
    } catch (error) {
        send(player, `AVANÇO CORTANTE: falha ao ajustar a velocidade no tick ${runtime.activeTicksProcessed + 1}: ${error}`);
    }

    applyActiveSweepTick(player, runtime, "dashSlash");
    if (runtime.activeTicksProcessed === TEST_SKILL_RANGES.dashActiveTicks) {
        send(player, `AVANÇO CORTANTE: movimento-alvo de ${TEST_SKILL_RANGES.dashDistance.toFixed(1)} blocos concluído em ${TEST_SKILL_RANGES.dashActiveTicks} ticks, em terreno livre. Colisões podem encurtar o deslocamento.`);
    }
}

function stopDashSlashHorizontalMovement(player, runtime) {
    try {
        const currentVelocity = player.getVelocity();
        const correction = calculateHorizontalStopCorrection(currentVelocity);
        if (!correction) throw new Error("velocidade horizontal inválida");
        player.applyImpulse({ x: correction.x, y: 0, z: correction.z });

        const dx = player.location.x - runtime.startLocation.x;
        const dz = player.location.z - runtime.startLocation.z;
        const travelled = Math.max(0, dx * runtime.direction.x + dz * runtime.direction.z);
        send(player, `AVANÇO CORTANTE: deslocamento observado ao fim de Active = ${travelled.toFixed(2)} bloco(s); referência = ${TEST_SKILL_RANGES.dashDistance.toFixed(2)}. Movimento horizontal residual interrompido ao entrar em Recovery.`);
    } catch (error) {
        send(player, `AVANÇO CORTANTE: não foi possível encerrar o impulso horizontal: ${error}`);
    }
}

function runRisingSlashActiveTick(player, runtime) {
    applyActiveSweepTick(player, runtime, "risingSlash");
    if (runtime.activeTicksProcessed === TIMED_TEST_SKILL_TIMINGS.risingSlash.active) {
        send(player, "CORTE ASCENDENTE: sweep vertical de até 2 blocos concluído; velocidade vertical inicial do alvo normalizada para a referência de aproximadamente 2 blocos de elevação. A altura real ainda deve ser conferida em jogo.");
    }
}

function executeTimedSkillEffect(player, itemId) {
    switch (itemId) {
        case TEST_SKILL_IDS.arrowShot:
            runArrowShot(player);
            break;
        default:
            break;
    }
}

function executeTestSkill(player, itemId) {
    if (!player.isValid) return;

    const state = getCombatState(player);
    if (isCombatBusy(state)) {
        send(player, `ENTRADA IGNORADA — ${state.phase} de ${state.skillKey}. Nenhum comando será armazenado.`);
        return;
    }

    if (itemId === TEST_SKILL_IDS.quickSlash) {
        // O Corte Rápido não recebe temporizador customizado: sua recarga final
        // deve ser herdada da espada vanilla. Este item continua sendo um gatilho de teste.
        runQuickSlash(player);
        return;
    }

    const skillKey = ITEM_TO_TIMED_SKILL[itemId];
    if (!skillKey) return;

    const started = tryStartTimedSkill(state, skillKey, itemId, system.currentTick);
    if (!started) return;

    const startupTicks = TIMED_TEST_SKILL_TIMINGS[skillKey].startup;
    send(player, `${skillKey.toUpperCase()} — STARTUP iniciado (${startupTicks} ticks).`);
}

/** Called once per tick from main.js for each online player. */
export function updateCombatState(player) {
    const state = combatStates.get(player.id);
    if (!state || state.phase === COMBAT_PHASES.IDLE || !player.isValid) return;

    const enteredPhase = advanceCombatState(state, system.currentTick);

    if (enteredPhase === COMBAT_PHASES.ACTIVE) {
        send(player, `${state.skillKey.toUpperCase()} — ACTIVE (${TIMED_TEST_SKILL_TIMINGS[state.skillKey].active} ticks).`);
        if (state.skillKey === "dashSlash" || state.skillKey === "risingSlash") {
            const runtime = createActiveSkillRuntime(player, state.skillKey);
            activeSkillRuntimes.set(player.id, runtime);
            try {
                if (state.skillKey === "dashSlash") runDashSlashActiveTick(player, runtime);
                else runRisingSlashActiveTick(player, runtime);
            } catch (error) {
                send(player, `${state.itemId}: erro inesperado na fase ACTIVE: ${error}`);
            }
        } else if (!state.activeEffectExecuted) {
            state.activeEffectExecuted = true;
            try {
                executeTimedSkillEffect(player, state.itemId);
            } catch (error) {
                send(player, `${state.itemId}: erro inesperado na fase ACTIVE: ${error}`);
            }
        }
        return;
    }

    if (!enteredPhase && state.phase === COMBAT_PHASES.ACTIVE &&
        (state.skillKey === "dashSlash" || state.skillKey === "risingSlash")) {
        const runtime = activeSkillRuntimes.get(player.id);
        if (runtime) {
            try {
                if (state.skillKey === "dashSlash") runDashSlashActiveTick(player, runtime);
                else runRisingSlashActiveTick(player, runtime);
            } catch (error) {
                send(player, `${state.itemId}: erro inesperado durante ACTIVE: ${error}`);
            }
        }
        return;
    }

    if (!enteredPhase) return;

    if (enteredPhase === COMBAT_PHASES.RECOVERY) {
        const runtime = activeSkillRuntimes.get(player.id);
        if (state.skillKey === "dashSlash" && runtime) {
            stopDashSlashHorizontalMovement(player, runtime);
        }
        activeSkillRuntimes.delete(player.id);
        send(player, `${state.skillKey.toUpperCase()} — RECOVERY (${TIMED_TEST_SKILL_TIMINGS[state.skillKey].recovery} ticks). Novas entradas serão ignoradas.`);
        return;
    }

    if (enteredPhase === COMBAT_PHASES.IDLE) {
        activeSkillRuntimes.delete(player.id);
        send(player, "COMBAT READY — Recovery concluído. Uma nova ação pode ser iniciada.");
        combatStates.delete(player.id);
    }
}

export function registerWarriorSkillTestItems() {
    // Os itens de teste não dependem dos Motion Inputs finais. O uso vanilla
    // dos quatro itens de habilidade é cancelado; o estado é iniciado em system.run.
    world.beforeEvents.itemUse.subscribe((event) => {
        const itemId = event.itemStack?.typeId ?? "";
        if (!isTestSkillItem(itemId)) return;
        const player = event.source;
        if (player?.typeId !== "minecraft:player") return;

        event.cancel = true;
        if (pendingTestSkillPlayers.has(player.id) || isCombatBusy(combatStates.get(player.id))) {
            system.run(() => send(player, "ENTRADA IGNORADA — ação de combate em andamento. Nenhum comando será armazenado."));
            return;
        }

        pendingTestSkillPlayers.add(player.id);
        system.run(() => {
            try {
                executeTestSkill(player, itemId);
            } catch (error) {
                send(player, `${itemId}: erro inesperado durante o teste: ${error}`);
            } finally {
                pendingTestSkillPlayers.delete(player.id);
            }
        });
    });

    // Enquanto D + A2 estiverem ativos, reduz qualquer dano recebido pelo
    // jogador em guarda. Não filtra causa, direção, atacante ou tipo de fonte.
    // O evento não é cancelado: somente event.damage é ajustado.
    world.beforeEvents.entityHurt.subscribe((event) => {
        const hurtEntity = event.hurtEntity;
        if (hurtEntity.typeId !== "minecraft:player") return;

        const state = guardStates.get(hurtEntity.id);
        if (!state?.active) return;

        const originalDamage = event.damage;
        if (!Number.isFinite(originalDamage) || originalDamage <= 0) return;

        event.damage = calculateGuardDamage(originalDamage);
    });

    // O item de guarda é intencionalmente carregável. Não cancelamos seu uso:
    // itemStartUse/itemReleaseUse fornecem a janela A2 do teste de manutenção.
    world.afterEvents.itemStartUse?.subscribe((event) => {
        const player = event.source;
        if (player?.typeId !== "minecraft:player" || !isGuardTestItem(event.itemStack?.typeId)) return;
        const state = getGuardState(player);
        state.a2Held = true;
        state.lastItemId = event.itemStack.typeId;
        send(player, "GUARD A2=DOWN — mantenha agachado para verificar GUARD INPUT ACTIVE.");
        syncGuardState(player);
    });

    const releaseGuard = (event, eventName) => {
        const player = event.source;
        if (player?.typeId !== "minecraft:player" || !isGuardTestItem(event.itemStack?.typeId)) return;
        const state = getGuardState(player);
        state.a2Held = false;
        send(player, `GUARD A2=UP (${eventName}).`);
        syncGuardState(player);
    };

    world.afterEvents.itemReleaseUse?.subscribe((event) => releaseGuard(event, "release"));
    world.afterEvents.itemStopUse?.subscribe((event) => releaseGuard(event, "stop"));
    world.afterEvents.itemCompleteUse?.subscribe((event) => releaseGuard(event, "complete"));
}
