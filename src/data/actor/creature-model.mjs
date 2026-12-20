const { SchemaField, NumberField, StringField } = foundry.data.fields;

export class CreatureDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const statBlock = () =>
      new SchemaField({
        mod: new NumberField({ required: true, integer: true, initial: 0 })
      });

    return {
      abilities: new SchemaField({
        str: statBlock(),
        dex: statBlock(),
        con: statBlock(),
        int: statBlock(),
        wis: statBlock(),
        cha: statBlock()
      }),
      race: new StringField({ initial: "human", blank: true })
    };
  }

  prepareDerivedData() {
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

    for (const stat of Object.values(this.abilities)) stat.total = stat.mod;
    this.saves = {
      fortitude: { ability: "con", total: this.abilities.con.mod },
      reflex: { ability: "dex", total: this.abilities.dex.mod },
      will: { ability: "wis", total: this.abilities.wis.mod }
    };
  }
}
