const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

export class CreatureSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["across-the-ages", "sheet", "actor", "creature"],
    position: {
      width: 720,
      height: 600,
    },
    window: {
      resizable: true,
    },
    form: {
      submitOnChange: true,
    },
  };

  static PARTS = {
    sheet: {
      template: "systems/across-the-ages/templates/actor/creature-sheet.hbs",
    },
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const system = this.actor.system;

    context.actor = this.actor;
    context.system = system;
    context.editable = this.isEditable;

    // Pair abilities with localized labels for clean template iteration
    const abilityKeys = ["str", "dex", "con", "int", "wis", "cha"];
    context.abilities = abilityKeys.map((key) => ({
      key,
      label: game.i18n.localize(`ATA.Ability.${key}.abbr`),
      name: game.i18n.localize(`ATA.Ability.${key}.name`),
      mod: system.abilities[key].mod,
    }));

    const saveKeys = ["fortitude", "reflex", "will"];
    context.saves = saveKeys.map((key) => ({
      key,
      label: game.i18n.localize(`ATA.Save.${key}`),
      ability: system.saves[key].ability.toUpperCase(),
      total: system.saves[key].total,
    }));

    return context;
  }
}
