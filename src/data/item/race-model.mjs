export class RaceDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const fields = foundry.data.fields;
    return {
      slug: new fields.StringField({ required: true, blank: true, initial: "" }),
      speed: new fields.NumberField({ required: true, initial: 30, min: 0, integer: true }),
      // Array of compendium UUIDs or trait slugs unpacked when dropped on an actor
      traits: new fields.ArrayField(new fields.StringField({ required: true, blank: false })),
      description: new fields.StringField({ required: true, blank: true, initial: "" })
    };
  }
}
