export class RaceItemDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const fields = foundry.data.fields;
    return {
      slug: new fields.StringField({ required: true, blank: false, initial: "human" }),
      creatureType: new fields.StringField({ required: true, blank: true, initial: "humanoid" }),
      subtypes: new fields.SetField(new fields.StringField({ required: true, blank: false })),
      size: new fields.StringField({
        required: true,
        initial: "med",
        choices: () => Object.keys(CONFIG.ATA?.sizes ?? { med: {} })
      }),
      speed: new fields.NumberField({ required: true, initial: 30, min: 0, integer: true }),
      baseRp: new fields.NumberField({ required: true, initial: 0, integer: true }),
      defaultTraits: new fields.ArrayField(new fields.StringField({ required: true, blank: false })),
      // Placeholder for future custom rule entries (such as auras) without building the engine yet
      rules: new fields.ArrayField(new fields.ObjectField())
    };
  }
}
