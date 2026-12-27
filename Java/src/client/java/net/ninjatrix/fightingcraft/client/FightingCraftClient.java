package net.ninjatrix.fightingcraft.client;

import net.fabricmc.api.ClientModInitializer;
import net.ninjatrix.fightingcraft.FightingCraftMod;

/** Client entrypoint reserved for input mappings, rendering and camera systems. */
public final class FightingCraftClient implements ClientModInitializer {
    @Override
    public void onInitializeClient() {
        FightingCraftMod.LOGGER.info("FightingCraft client module initialized.");
    }
}
