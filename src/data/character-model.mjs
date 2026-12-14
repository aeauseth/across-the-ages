const { SchemaField, NumberField } = foundry.data.fields;

export class CreatureDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const abilityField = () =>
      new SchemaField({
        mod: new NumberField({ required: true, integer: true, initial: 0 }),
      });

    return {
      abilities: new SchemaField({
        str: abilityField(),
        dex: abilityField(),
        con: abilityField(),
        int: abilityField(),
        wis: abilityField(),
        cha: abilityField(),
      }),
    };
  }

  prepareDerivedData() {
    const { str, dex, con, wis } = this.abilities;

    // Calculated in memory each cycle; not persisted to the database
    this.saves = {
      fortitude: {
        ability: "con",
        total: con.mod,
      },
      reflex: {
        ability: "dex",
        total: dex.mod,
      },
      will: {
        ability: "wis",
        total: wis.mod,
      },
    };

    // Keep strength and intelligence accessible for future derived rules
    this.abilities.str.total = str.mod;
    this.abilities.int.total = int.mod;
  }
}
