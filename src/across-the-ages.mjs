import { CreatureDataModel } from "./data/actor/creature-model.mjs";
import { CreatureSheet } from "./sheets/actor/creature-sheet.mjs";

import { RaceTraitDataModel } from "./data/item/race-trait-model.mjs";
import { RaceTraitSheet } from "./sheets/item/race-trait-sheet.mjs";

import { RaceDataModel } from "./data/item/race-model.mjs";
import { RaceSheet } from "./sheets/item/race-sheet.mjs";

import { ATA } from "./config.mjs";

import { registerPointBuySettings } from "./helpers/settings.mjs";

CONFIG.ATA = ATA;

Hooks.once("init", () => {
  registerPointBuySettings();

  CONFIG.Actor.dataModels.creature = CreatureDataModel;
  foundry.documents.collections.Actors.registerSheet("across-the-ages", CreatureSheet, {
    types: ["creature"],
    makeDefault: true,
    label: "ATA.Sheet.Creature"
  });

  CONFIG.Item.dataModels.raceTrait = RaceTraitDataModel;
  foundry.documents.collections.Items.registerSheet("across-the-ages", RaceTraitSheet, {
    types: ["raceTrait"],
    makeDefault: true,
    label: "ATA.Sheet.RaceTrait"
  });

  CONFIG.Item.dataModels.race = RaceDataModel;
  foundry.documents.collections.Items.registerSheet("across-the-ages", RaceSheet, {
    types: ["race"],
    makeDefault: true,
    label: "ATA.Sheet.Race"
  });
});
