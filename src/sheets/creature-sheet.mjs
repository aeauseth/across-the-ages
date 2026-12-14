const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;

export class CreatureSheet extends HandlebarsApplicationMixin(ActorSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["across-the-ages", "sheet", "actor", "creature"],
    position: {
      width: 720,
      height: 600
    },
    window: {
      resizable: true
    },
    form: {
      submitOnChange: true
    }
  };

  static PARTS = {
    sheet: {
      template: "systems/across-the-ages/templates/actor/creature-sheet.hbs"
    }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const system = this.actor.system;

    context.actor = this.actor;
    context.system = system;
    context.editable = this.isEditable;

    const abilityKeys = ["str", "dex", "con", "int", "wis", "cha"];
    context.abilities = abilityKeys.map((key) => ({
      key,
      label: game.i18n.localize(`ATA.Ability.${key}.abbr`),
      name: game.i18n.localize(`ATA.Ability.${key}.name`),
      mod: system.abilities[key].mod
    }));

    const saveKeys = ["fortitude", "reflex", "will"];
    context.saves = saveKeys.map((key) => ({
      key,
      label: game.i18n.localize(`ATA.Save.${key}`),
      ability: system.saves[key].ability.toUpperCase(),
      total: system.saves[key].total
    }));

    context.traitChoices = Object.entries(CONFIG.ATA.creatureTraits)
      .map(([key, traitConfig]) => {
        const label = game.i18n.localize(traitConfig.label) || traitConfig;
        const hint = traitConfig.hint ? game.i18n.localize(traitConfig.hint) : "";

        return {
          key,
          label,
          hint,
          journalUuid: traitConfig.journalUuid ?? "",
          selected: system.traits.has(key)
        };
      })
      .sort((a, b) => a.label.localeCompare(b.label));

    context.activeTraits = context.traitChoices.filter((trait) => trait.selected);

    return context;
  }

  _prepareSubmitData(event, form, formData) {
    const rawTraits = foundry.utils.getProperty(formData.object, "system.traits");
    const list = Array.isArray(rawTraits) ? rawTraits : rawTraits ? [rawTraits] : [];
    const cleanedTraits = list.filter((value) => typeof value === "string" && value.length > 0);

    foundry.utils.setProperty(formData.object, "system.traits", cleanedTraits);

    return super._prepareSubmitData(event, form, formData);
  }

  _onRender(context, options) {
    super._onRender(context, options);

    const traitButtons = this.element.querySelectorAll(".ata-trait-tag[data-trait]");
    for (const button of traitButtons) {
      button.addEventListener("click", async (event) => {
        event.preventDefault();
        event.stopPropagation();

        const traitKey = button.dataset.trait;
        const uuid = button.dataset.journalUuid;
        if (!uuid) {
          ui.notifications?.info(game.i18n.format("ATA.Trait.NoJournal", { trait: traitKey }));
          return;
        }

        const doc = await fromUuid(uuid);
        if (doc?.sheet) {
          doc.sheet.render(true);
        }
      });
    }
  }
}
