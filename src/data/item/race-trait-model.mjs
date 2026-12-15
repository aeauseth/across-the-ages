// race-trait-model.mjs — giving slug an initial value so new Item creation succeeds cleanly
export class RaceTraitDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const fields = foundry.data.fields;

    return {
      slug: new fields.StringField({ required: true, blank: true, initial: "" }),
      category: new fields.StringField({
        required: true,
        initial: "featAndSkill",
        choices: () => Object.keys(CONFIG.ATA?.raceTraitCategories ?? { featAndSkill: {} })
      }),
      rp: new fields.NumberField({ required: true, initial: 0, integer: true }),
      exclusiveGroup: new fields.StringField({ initial: "" }),
      takenAtLevel: new fields.NumberField({ required: true, initial: 1, min: 1, max: 20, integer: true }),

      // Manually evaluated in CreatureDataModel.prepareDerivedData()
      changes: new fields.ArrayField(
        new fields.SchemaField({
          key: new fields.StringField({ required: true, blank: true, initial: "" }),
          mode: new fields.StringField({
            required: true,
            initial: "add",
            choices: ["add", "multiply", "override", "upgrade", "downgrade", "custom"]
          }),
          value: new fields.StringField({ required: true, initial: "0" }),
          priority: new fields.NumberField({ initial: 20, integer: true })
        })
      ),

      description: new fields.StringField({ required: true, blank: true, initial: "" })
    };
  }
}
