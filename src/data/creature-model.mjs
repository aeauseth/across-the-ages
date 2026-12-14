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
      ),
      race: new StringField({ initial: "human", blank: true }),
      raceTraits: new SetField(new StringField({ required: true, blank: false }), {
        initial: ["flexibleBonusFeat", "skilled"]
      })
    };
  }

  prepareDerivedData() {
    super.prepareDerivedData();

    const raceConfig = CONFIG.ATA?.races?.[this.race] ?? null;
    const traitConfigMap = CONFIG.ATA?.raceTraits ?? {};

    // Derive size and speed from the selected race (with safe defaults)
    this.size = raceConfig?.size ?? "med";
    this.speed = raceConfig?.speed ?? 30;

    // Derive total Race Points from baseRp + selected raceTraits
    const selectedTraits = Array.from(this.raceTraits ?? []);
    const traitsRp = selectedTraits.reduce((sum, key) => {
      return sum + (traitConfigMap[key]?.rp ?? 0);
    }, 0);

    this.racePoints = (raceConfig?.baseRp ?? 0) + traitsRp;
  }
}
