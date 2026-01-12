import {
  ItemCustomComponent,
  ItemComponentConsumeEvent,
  CustomComponentParameters,
  Entity,
  Player,
  EntityEffectOptions,
} from "@minecraft/server";
import { MinecraftEffectTypes } from "@minecraft/vanilla-data";

const YuckNauseaEffectOptions: EntityEffectOptions = {
  showParticles: false,
};

export const ItemYuckComponent: ItemCustomComponent = {
  onConsume(event: ItemComponentConsumeEvent, params: CustomComponentParameters): void {
    const entity: Entity = event.source;

    const num: number = Math.ceil(Math.random() * 4);

    if (entity instanceof Player) {
      entity.sendMessage({ translate: "meat_golem.yuck_consumption." + num });

      entity.addEffect(MinecraftEffectTypes.Nausea, 30, YuckNauseaEffectOptions);
    }
  },
};
