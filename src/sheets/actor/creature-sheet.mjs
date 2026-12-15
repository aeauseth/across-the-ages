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
    },
    actions: {
      editImage: CreatureSheet.#onEditImage,
      openItem: CreatureSheet.#onOpenItem,
      deleteItem: CreatureSheet.#onDeleteItem
    }
  };

  static PARTS = {
    sheet: {
      template: "systems/across-the-ages/templates/actor/creature-sheet.hbs"
    }
  };

  static async #onEditImage(event, target) {
    event.preventDefault();
    const field = target.dataset.field || "img";
    const current = foundry.utils.getProperty(this.document, field);
    const fp = new foundry.applications.apps.FilePicker({
      type: "image",
      current,
      callback: async (path) => {
        await this.document.update({ [field]: path });
      }
    });
    return fp.browse();
  }

  async _prepareContext(options) {
    globalThis.actor = this.actor;
    const context = await super._prepareContext(options);
    const system = this.actor.system;

    context.actor = this.actor;
    context.system = system;
    context.editable = this.isEditable;

    context.abilities = (CONFIG.ATA?.abilities ?? ["str", "dex", "con", "int", "wis", "cha"]).map((key) => {
      const abilityData = system.abilities?.[key] ?? {};
      return {
        key,
        abbr: game.i18n.localize(`ATA.Ability.${key}.abbr`),
        label: game.i18n.localize(`ATA.Ability.${key}.label`),
        mod: abilityData.mod ?? 0
      };
    });

    const raceTraitItems = this.actor.items
      .filter((item) => item.type === "raceTrait")
      .map((item) => ({
        id: item.id,
        name: item.name,
        img: item.img,
        slug: item.system.slug,
        category: item.system.category,
        rp: item.system.rp ?? 0,
        takenAtLevel: item.system.takenAtLevel ?? 1
      }));

    context.raceTraits = raceTraitItems;
    context.totalRacePoints = raceTraitItems.reduce((sum, t) => sum + t.rp, 0);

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

  static async #onOpenItem(_event, target) {
    const itemId = target.closest("[data-item-id]")?.dataset.itemId;
    const item = this.actor.items.get(itemId);
    item?.sheet?.render(true);
  }

  static async #onDeleteItem(_event, target) {
    const itemId = target.closest("[data-item-id]")?.dataset.itemId;
    if (!itemId) return;
    await this.actor.deleteEmbeddedDocuments("Item", [itemId]);
  }
}
