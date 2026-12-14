const { SchemaField, NumberField, SetField, StringField } = foundry.data.fields;

export class CreatureDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const abilityField = () =>
      new SchemaField({
        mod: new NumberField({ required: true, integer: true, initial: 0 })
      });

    return {
      abilities: new SchemaField({
        str: abilityField(),
        dex: abilityField(),
        con: abilityField(),
        int: abilityField(),
        wis: abilityField(),
        cha: abilityField()
      }),
      traits: new SetField(
        new StringField({
          required: true,
          blank: false,
          choices: () => CONFIG.ATA.creatureTraits
        })
      )
    };
  }

  prepareDerivedData() {
    this.saves = {
      fortitude: {
        ability: "con",
        total: this.abilities.con.mod
      },
      reflex: {
        ability: "dex",
        total: this.abilities.dex.mod
      },
      will: {
        ability: "wis",
        total: this.abilities.wis.mod
      }
    };

    for (const ability of Object.values(this.abilities)) {
      ability.total = ability.mod;
    }
  }
}
