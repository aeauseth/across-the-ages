import { getAbilityKeys, getPointBuyCosts, calculatePointBuySpend } from "../../helpers/point-buy.mjs";

const { SchemaField, NumberField } = foundry.data.fields;

export class CreatureDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const abilityKeys = getAbilityKeys();
    const abilityFields = {};

    for (const key of abilityKeys) {
      abilityFields[key] = new SchemaField({
        base: new NumberField({
          required: true,
          integer: true,
          min: 0,
          initial: 0
        }),
        race: new NumberField({
          required: true,
          integer: true,
          initial: 0
        }),
        level: new NumberField({
          required: true,
          integer: true,
          initial: 0
        }),
        temp: new NumberField({
          required: true,
          integer: true,
          initial: 0
        })
      });
    }

    return {
      race: new foundry.data.fields.StringField({ initial: "" }),
      abilities: new SchemaField(abilityFields)
    };
  }

  prepareDerivedData() {
    super.prepareDerivedData();

    for (const key of CONFIG.ATA.abilities) {
      const ability = this.abilities[key];
      ability.base = Math.max(0, Number(ability.base ?? 0));
      ability.race = Number(ability.race ?? 0);
      ability.level = Number(ability.level ?? 0);
      ability.temp = Number(ability.temp ?? 0);
    }

    const raceDef = CONFIG.ATA?.races?.[this.race] ?? null;
    this.size = raceDef?.size ?? "med";
    this.speed = raceDef?.speed ?? 30;

    const traitItems = this.parent?.items?.filter((i) => i.type === "raceTrait") ?? [];
    this.characterTraits = new Set(traitItems.map((i) => i.system.slug).filter(Boolean));
    this.racePoints = traitItems.reduce((acc, i) => acc + (i.system.rp ?? 0), 0);

    const ops = traitItems
      .flatMap((i) => i.system.changes ?? [])
      .sort((a, b) => (a.priority ?? 20) - (b.priority ?? 20));

    for (const op of ops) {
      if (!op.key) continue;
      const cur = foundry.utils.getProperty(this.parent, op.key);
      const val = Number(op.value);
      const numVal = Number.isNaN(val) ? op.value : val;

      if (op.mode === "add" && typeof cur === "number") {
        foundry.utils.setProperty(this.parent, op.key, cur + numVal);
      } else if (op.mode === "multiply" && typeof cur === "number") {
        foundry.utils.setProperty(this.parent, op.key, cur * numVal);
      } else if (op.mode === "override") {
        foundry.utils.setProperty(this.parent, op.key, numVal);
      } else if (op.mode === "upgrade" && typeof cur === "number") {
        foundry.utils.setProperty(this.parent, op.key, Math.max(cur, numVal));
      } else if (op.mode === "downgrade" && typeof cur === "number") {
        foundry.utils.setProperty(this.parent, op.key, Math.min(cur, numVal));
      }
    }

    const costs = getPointBuyCosts();
    this.pointBuy = calculatePointBuySpend(this.abilities, costs);

    for (const key of CONFIG.ATA.abilities) {
      const ability = this.abilities[key];
      ability.mod = ability.base + ability.race + ability.level + ability.temp;
      ability.total = ability.mod;
    }

    this.saves = {
      fortitude: { ability: "con", total: this.abilities.con.mod },
      reflex: { ability: "dex", total: this.abilities.dex.mod },
      will: { ability: "wis", total: this.abilities.wis.mod }
    };
  }
}
