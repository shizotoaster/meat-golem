import { world, system } from "@minecraft/server";
import { MinecraftBlockTypes } from "@minecraft/vanilla-data";
import { MeatGolemBlockTypes } from "./types/block";
import { ItemYuckComponent } from "./components/yuck";
import { MeatGolemEntityTypes } from "./types/entity";
/* Carved Pumpkin placement event */
world.afterEvents.playerPlaceBlock.subscribe((e) => {
    var _a;
    let block = e.block;
    if (block.typeId == MinecraftBlockTypes.CarvedPumpkin) {
        let block_1 = block.below();
        let block_2 = block.below(2);
        if ((block_1 === null || block_1 === void 0 ? void 0 : block_1.typeId) == MeatGolemBlockTypes.MeatBlock && (block_2 === null || block_2 === void 0 ? void 0 : block_2.typeId) == MeatGolemBlockTypes.MeatBlock) {
            const rotations = {
                north: 180,
                south: 0,
                west: 90,
                east: 270,
            };
            const direction = block.permutation.getState("minecraft:cardinal_direction");
            const golemSpawnOptions = {
                initialRotation: (_a = rotations[direction]) !== null && _a !== void 0 ? _a : 0,
            };
            block.setType(MinecraftBlockTypes.Air);
            block_1.setType(MinecraftBlockTypes.Air);
            block_2.setType(MinecraftBlockTypes.Air);
            world
                .getDimension(block_2.dimension.id)
                .spawnEntity(MeatGolemEntityTypes.Golem, block_2.bottomCenter(), golemSpawnOptions);
        }
    }
});
system.beforeEvents.startup.subscribe((e) => {
    e.itemComponentRegistry.registerCustomComponent("meat_golem:yuck", ItemYuckComponent);
});
world.afterEvents.playerSpawn.subscribe((e) => {
    const player = e.player;
    if (!player.hasTag("meat_golem:seen_message")) {
        player.sendMessage("[Meat Golem] Hi there! Thanks for downloading my add-on :). Here's a quickstart guide: obtain 1 bone and 2 pieces of any kind of meat to craft Meat item. Combine 4 pieces of Meat to create a Meat Block. After that ypu'll be able to build a Meat Golem just like you build Snow Golem. Hope you enjoy my small creation");
    }
    player.addTag("meat_golem:seen_message");
});
//# sourceMappingURL=main.js.map