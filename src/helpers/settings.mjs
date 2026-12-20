// helpers/settings.mjs
import { ATA } from "../config.mjs";
import { getPointBuyBudget, getPointBuyCosts } from "./point-buy.mjs";

export const SYSTEM_ID = "across-the-ages";

export function registerSystemSettings() {
  registerPointBuySettings();
}

export function registerPointBuySettings() {
  const defaultBudget = Number(ATA?.pointBuy?.defaultBudget ?? 27);
  const defaultCosts = ATA?.pointBuy?.defaultCosts ?? {
    0: 0,
    1: 2,
    2: 5,
    3: 9,
    4: 14
  };

  game.settings.register(SYSTEM_ID, "pointBuyBudget", {
    name: "Point Buy Budget",
    hint: `Total modifier point-buy points available during character creation (default: ${defaultBudget}).`,
    scope: "world",
    config: true,
    type: Number,
    default: defaultBudget,
    range: { min: 0, max: 100, step: 1 }
  });

  game.settings.register(SYSTEM_ID, "pointBuyCosts", {
    name: "Point Buy Modifier Costs",
    hint: "JSON map of base modifier (0–4) to point cost. Floor is 0 (no negative point-buy refunds).",
    scope: "world",
    config: true,
    type: String,
    default: JSON.stringify(defaultCosts),
    onChange: (value) => {
      try {
        const parsed = JSON.parse(value);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
          ui.notifications?.warn("Point Buy Modifier Costs must be a JSON object; falling back to defaults.");
        }
      } catch {
        ui.notifications?.warn("Invalid JSON in Point Buy Modifier Costs; falling back to defaults.");
      }
    }
  });
}

export function getPointBuyConfig() {
  return {
    budget: getPointBuyBudget(),
    costs: getPointBuyCosts()
  };
}
