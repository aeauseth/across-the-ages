export class RaceDataModel extends foundry.abstract.TypeDataModel {
  static defineSchema() {
    const fields = foundry.data.fields;

    return {
      // Array of compendium UUIDs unpacked when dropped on an actor
      traits: new fields.ArrayField(new fields.StringField({ required: true, blank: false })),
      description: new fields.StringField({ required: true, blank: true, initial: "" })
    };
  }
}
