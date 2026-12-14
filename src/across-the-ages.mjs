import { CreatureDataModel } from "./data/creature-model.mjs";
import { CreatureSheet } from "./sheets/creature-sheet.mjs";
import { ATA } from "./config.mjs";

CONFIG.ATA = ATA;

Hooks.once("init", () => {
  CONFIG.Actor.dataModels.creature = CreatureDataModel;

  foundry.documents.collections.Actors.registerSheet("across-the-ages", CreatureSheet, {
    types: ["creature"],
    makeDefault: true,
    label: "ATA.Sheet.Creature"
  });
});
