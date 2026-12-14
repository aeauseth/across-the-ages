import { CreatureDataModel } from "./data/creature-model.mjs";

Hooks.once("init", () => {
  CONFIG.Actor.dataModels.creature = CreatureDataModel;
});
