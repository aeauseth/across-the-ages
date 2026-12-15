import { CreatureDataModel } from "./data/creature-model.mjs";
import { CreatureSheet } from "./sheets/creature-sheet.mjs";
import { RaceTraitDataModel } from "./data/item/race-trait-model.mjs";
import { RaceTraitSheet } from "./sheets/item/race-trait-sheet.mjs";
import { ATA } from "./config.mjs";

CONFIG.ATA = ATA;

Hooks.once("init", () => {
  CONFIG.Actor.dataModels.creature = CreatureDataModel;

  foundry.documents.collections.Actors.registerSheet("across-the-ages", CreatureSheet, {
    types: ["creature"],
    makeDefault: true,
    label: "ATA.Sheet.Creature"
  });

  CONFIG.Item.dataModels.raceTrait = RaceTraitDataModel;
  foundry.applications.apps.DocumentSheetConfig.registerSheet(Item, "across-the-ages", RaceTraitSheet, {
    types: ["raceTrait"],
    makeDefault: true,
    label: "ATA.Sheet.RaceTrait"
  });
});
