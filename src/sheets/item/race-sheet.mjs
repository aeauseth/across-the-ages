const { HandlebarsApplicationMixin } = foundry.applications.api;
const { ItemSheetV2 } = foundry.applications.sheets;
export class RaceSheet extends HandlebarsApplicationMixin(ItemSheetV2) {}
