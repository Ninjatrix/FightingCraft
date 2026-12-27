package net.ninjatrix.fightingcraft;

import net.fabricmc.api.ModInitializer;
import net.minecraft.core.Registry;
import net.minecraft.core.registries.BuiltInRegistries;
import net.minecraft.core.registries.Registries;
import net.minecraft.resources.Identifier;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.item.Item;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/** Main entrypoint for the common (server-safe) part of FightingCraft. */
public final class FightingCraftMod implements ModInitializer {
    public static final String MOD_ID = "fightingcraft";
    public static final Logger LOGGER = LoggerFactory.getLogger(MOD_ID);

    public static Item WARRIOR_STYLE;

    @Override
    public void onInitialize() {
        WARRIOR_STYLE = registerItem("warrior_style");

        LOGGER.info("FightingCraft Java module initialized for Minecraft 26.4.1.");
        LOGGER.info("Registered item: {}", id("warrior_style"));
        LOGGER.info("Combat core and dedicated Trinkets Updated slot are present; gameplay integration is not implemented yet.");
    }

    private static Item registerItem(String path) {
        Identifier itemId = id(path);
        ResourceKey<Item> itemKey = ResourceKey.create(Registries.ITEM, itemId);
        Item item = new Item(new Item.Properties().setId(itemKey).stacksTo(1));
        return Registry.register(BuiltInRegistries.ITEM, itemId, item);
    }

    public static Identifier id(String path) {
        return Identifier.fromNamespaceAndPath(MOD_ID, path);
    }
}
