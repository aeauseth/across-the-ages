import { applyRaceToActor } from "../../documents/race-applier.mjs";

const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ActorSheetV2 } = foundry.applications.sheets;
const { Item } = foundry.documents;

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
      browseRaces: CreatureSheet.#onBrowseRaces,
      browseTraits: CreatureSheet.#onBrowseTraits,
      openItem: CreatureSheet.#onOpenItem,
      deleteItem: CreatureSheet.#onDeleteItem
    }
  };

  static PARTS = {
    sheet: {
      template: "systems/across-the-ages/templates/actor/creature-sheet.hbs"
    }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const system = this.document.system;

    context.actor = this.document;
    context.system = system;
    context.editable = this.isEditable;

    const abilityKeys = ["str", "dex", "con", "int", "wis", "cha"];
    context.abilities = abilityKeys.map((key) => ({
      key,
      label: game.i18n.localize(`ATA.Ability.${key}.abbr`),
      name: game.i18n.localize(`ATA.Ability.${key}.label`),
      mod: system.abilities?.[key]?.mod ?? 0
    }));

    const saveKeys = ["fortitude", "reflex", "will"];
    context.saves = saveKeys.map((key) => ({
      key,
      label: game.i18n.localize(`ATA.Save.${key}`),
      ability: (system.saves?.[key]?.ability ?? "").toUpperCase(),
      total: system.saves?.[key]?.total ?? 0
    }));

    const creatureTraits = CONFIG.ATA?.creatureTraits ?? {};
    const selectedTraits = system.traits ?? new Set();

    context.traitChoices = Object.entries(creatureTraits)
      .map(([key, cfg]) => {
        const isObj = typeof cfg === "object" && cfg !== null;
        const labelKey = isObj ? cfg.label : cfg;
        const hintKey = isObj ? cfg.hint : "";
        return {
          key,
          label: labelKey ? game.i18n.localize(labelKey) : key,
          hint: hintKey ? game.i18n.localize(hintKey) : "",
          journalUuid: isObj ? (cfg.journalUuid ?? "") : "",
          selected: selectedTraits instanceof Set ? selectedTraits.has(key) : Boolean(selectedTraits?.[key])
        };
      })
      .sort((a, b) => a.label.localeCompare(b.label));

    context.activeTraits = context.traitChoices.filter((trait) => trait.selected);

    const raceTraitItems = this.document.items
      .filter((item) => item.type === "raceTrait")
      .map((item) => ({
        id: item.id,
        name: item.name,
        img: item.img,
        category: item.system?.category ?? "",
        rp: Number(item.system?.rp ?? 0) || 0,
        takenAtLevel: item.system?.takenAtLevel ?? 1
      }))
      .sort((a, b) => a.name.localeCompare(b.name));

    context.raceTraits = raceTraitItems;
    context.totalRacePoints = raceTraitItems.reduce((sum, trait) => sum + trait.rp, 0);

    return context;
  }

  _prepareSubmitData(event, form, formData, updateData) {
    const submitData = super._prepareSubmitData(event, form, formData, updateData);

    // Ensure unchecking every trait checkbox clears system.traits rather than leaving it untouched
    const rawTraits = foundry.utils.getProperty(submitData, "system.traits");
    if (rawTraits === undefined) {
      foundry.utils.setProperty(submitData, "system.traits", []);
    } else if (!Array.isArray(rawTraits)) {
      foundry.utils.setProperty(submitData, "system.traits", [rawTraits]);
    }

    return submitData;
  }

  async _onRender(context, options) {
    await super._onRender(context, options);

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

  async _onDropItem(event, data) {
    const item = await Item.implementation.fromDropData(data);
    if (!item) return false;

    if (item.type === "race") {
      if (!this.document.isOwner) return false;
      await applyRaceToActor(this.document, item);
      return false;
    }

    if (item.type === "raceTrait") {
      if (!this.document.isOwner) return false;

      const incomingSlug = item.system?.slug?.trim();
      const isDuplicate = this.document.items.some((existing) => {
        if (existing.type !== "raceTrait") return false;
        if (incomingSlug && existing.system?.slug?.trim() === incomingSlug) return true;
        const sourceUuid = existing.getFlag("across-the-ages", "sourceTraitUuid");
        if (sourceUuid && sourceUuid === item.uuid) return true;
        return !incomingSlug && existing.name === item.name;
      });

      if (isDuplicate) {
        ui.notifications?.warn(`${item.name} is already on ${this.document.name}.`);
        return false;
      }
    }

    return super._onDropItem(event, data);
  }

  static async #onBrowseRaces(_event, _target) {
    const pack =
      game.packs.get("across-the-ages.races") ??
      game.packs.find((p) => p.documentName === "Item" && p.metadata.name === "races");

    if (pack) {
      pack.render(true);
      return;
    }

    ui.items?.renderPopout?.() ?? ui.sidebar?.activateTab?.("items");
  }

  static async #onBrowseTraits(_event, _target) {
    const pack =
      game.packs.get("across-the-ages.race-traits") ??
      game.packs.find((p) => p.documentName === "Item" && p.metadata.name === "race-traits");

    if (pack) {
      pack.render(true);
      return;
    }

    ui.items?.renderPopout?.() ?? ui.sidebar?.activateTab?.("items");
  }

  static async #onOpenItem(_event, target) {
    const itemId = target.closest("[data-item-id]")?.dataset.itemId;
    const item = this.document.items.get(itemId);
    item?.sheet?.render(true);
  }

  static async #onDeleteItem(_event, target) {
    const itemId = target.closest("[data-item-id]")?.dataset.itemId;
    if (!itemId) return;
    await this.document.deleteEmbeddedDocuments("Item", [itemId]);
  }
}
