const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ItemSheetV2 } = foundry.applications.sheets;

export class RaceTraitSheet extends HandlebarsApplicationMixin(ItemSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["ata", "sheet", "item", "race-trait"],
    position: { width: 520, height: 540 },
    window: { resizable: true },
    form: {
      submitOnChange: true,
      closeOnSubmit: false
    },
    actions: {
      addChange: RaceTraitSheet.#onAddChange,
      deleteChange: RaceTraitSheet.#onDeleteChange
    }
  };

  static PARTS = {
    form: {
      template: "systems/across-the-ages/templates/item/race-trait-sheet.hbs"
    }
  };

  async _prepareContext(options) {
    globalThis.item = this.item;
    const context = await super._prepareContext(options);
    const categories = CONFIG.ATA?.raceTraitCategories ?? {};

    const rawDescription = this.document.system.description ?? "";
    const enrichedDescription = await foundry.applications.ux.TextEditor.implementation.enrichHTML(rawDescription, {
      async: true,
      secrets: this.document.isOwner,
      relativeTo: this.document
    });

    return {
      ...context,
      system: this.document.system,
      enrichedDescription,
      categoryOptions: Object.entries(categories).map(([value, cfg]) => ({
        value,
        label: cfg.label ? game.i18n.localize(cfg.label) : value,
        selected: value === this.document.system.category
      })),
      modeOptions: [
        { value: "add", label: "Add" },
        { value: "multiply", label: "Multiply" },
        { value: "override", label: "Override" },
        { value: "upgrade", label: "Upgrade" },
        { value: "downgrade", label: "Downgrade" },
        { value: "custom", label: "Custom" }
      ],
      changes: (this.document.system.changes ?? []).map((change, index) => ({
        ...change,
        index
      }))
    };
  }

  static async #onAddChange(_event, _target) {
    const current = foundry.utils.deepClone(this.document.system.changes ?? []);
    current.push({
      key: "",
      mode: "add",
      value: "0",
      priority: 20
    });
    await this.document.update({ "system.changes": current });
  }

  static async #onDeleteChange(_event, target) {
    const index = Number(target.dataset.index);
    if (Number.isNaN(index)) return;
    const current = foundry.utils.deepClone(this.document.system.changes ?? []);
    current.splice(index, 1);
    await this.document.update({ "system.changes": current });
  }
}
