const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ItemSheetV2 } = foundry.applications.sheets;
const { TextEditor } = foundry.applications.ux;

export class RaceSheet extends HandlebarsApplicationMixin(ItemSheetV2) {
  static DEFAULT_OPTIONS = {
    classes: ["ata-item-sheet", "race-sheet"],
    position: { width: 560, height: 600 },
    window: { resizable: true },
    form: {
      submitOnChange: true,
      closeOnSubmit: false
    },
    actions: {
      browseTraits: RaceSheet.#onBrowseTraits,
      removeTrait: RaceSheet.#onRemoveTrait,
      openTrait: RaceSheet.#onOpenTrait
    }
  };

  static PARTS = {
    form: {
      template: "systems/across-the-ages/templates/item/race-sheet.hbs"
    }
  };

  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    const system = this.document.system;
    const uuids = system.traits ?? [];

    let totalRp = 0;
    const traits = (
      await Promise.all(
        uuids.map(async (uuid, index) => {
          const doc = await fromUuid(uuid).catch(() => null);
          const rp = Number(doc?.system?.rp ?? 0) || 0;
          totalRp += rp;

          return {
            index,
            uuid,
            name: doc?.name ?? "Unresolved Trait",
            img: doc?.img ?? "icons/svg/mystery-man.svg",
            rp,
            category: doc?.system?.category ?? "",
            missing: !doc
          };
        })
      )
    ).sort((a, b) => a.name.localeCompare(b.name));

    const enrichedDescription = await TextEditor.implementation.enrichHTML(system.description ?? "", {
      async: true,
      secrets: this.document.isOwner
    });

    return {
      ...context,
      item: this.document,
      system,
      traits,
      totalRp,
      enrichedDescription
    };
  }

  async _onRender(context, options) {
    await super._onRender(context, options);

    const el = this.element;
    if (!el || el.dataset.dropBound === "true") return;
    el.dataset.dropBound = "true";

    el.addEventListener("dragover", (event) => {
      event.preventDefault();
      event.dataTransfer.dropEffect = "copy";
    });

    el.addEventListener("drop", (event) => this.#onDrop(event));
  }

  async #onDrop(event) {
    event.preventDefault();
    event.stopPropagation();

    const data = TextEditor.getDragEventData(event);
    if (data?.type !== "Item" || !data.uuid) return;

    const doc = await fromUuid(data.uuid).catch(() => null);
    if (!doc || doc.type !== "raceTrait") {
      ui.notifications?.warn("Only Race Trait items can be dropped onto a Race sheet.");
      return;
    }

    const traits = foundry.utils.deepClone(this.document.system.traits ?? []);
    if (traits.includes(doc.uuid)) {
      ui.notifications?.info(`${doc.name} is already linked to this race.`);
      return;
    }

    traits.push(doc.uuid);
    await this.document.update({ "system.traits": traits });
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

  static async #onRemoveTrait(_event, target) {
    const index = Number(target.dataset.index);
    if (!Number.isInteger(index) || index < 0) return;
    const traits = foundry.utils.deepClone(this.document.system.traits ?? []);
    traits.splice(index, 1);
    await this.document.update({ "system.traits": traits });
  }

  static async #onOpenTrait(_event, target) {
    const uuid = target.dataset.uuid;
    if (!uuid) return;
    const doc = await fromUuid(uuid).catch(() => null);
    doc?.sheet?.render(true);
  }
}
