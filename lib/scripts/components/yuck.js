import { Player, } from "@minecraft/server";
import { MinecraftEffectTypes } from "@minecraft/vanilla-data";
const YuckNauseaEffectOptions = {
    showParticles: false,
};
export const ItemYuckComponent = {
    onConsume(event, params) {
        const entity = event.source;
        const num = Math.ceil(Math.random() * 4);
        if (entity instanceof Player) {
            entity.sendMessage({ translate: "meat_golem.yuck_consumption." + num });
            entity.addEffect(MinecraftEffectTypes.Nausea, 30, YuckNauseaEffectOptions);
        }
    },
};
//# sourceMappingURL=yuck.js.map