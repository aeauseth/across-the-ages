// helpers/point-buy.mjs
import { ATA } from "../config.mjs";

const FALLBACK_ABILITY_KEYS = ["str", "dex", "con", "int", "wis", "cha"];

export function getAbilityKeys() {
  const abilities = ATA?.abilities;
  if (Array.isArray(abilities) && abilities.length > 0) return abilities;
  if (abilities && typeof abilities === "object") {
    const keys = Object.keys(abilities);
    if (keys.length > 0) return keys;
  }
  return FALLBACK_ABILITY_KEYS;
}

export function getPointBuyBudget() {
  const fallback = Number(ATA?.pointBuy?.defaultBudget ?? 27);
  const raw = game?.settings?.get?.("across-the-ages", "pointBuyBudget");
  const budget = Number(raw);
  return Number.isFinite(budget) && budget >= 0 ? budget : fallback;
}

export function getPointBuyCosts() {
  const defaults = ATA?.pointBuy?.defaultCosts ?? {
    0: 0,
    1: 2,
    2: 5,
    3: 9,
    4: 14
  };
  const raw = game?.settings?.get?.("across-the-ages", "pointBuyCosts");

  if (!raw) return { ...defaults };

  try {
    const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
    if (!parsed || typeof parsed !== "object") return { ...defaults };

    const merged = { ...defaults };
    for (const [tier, cost] of Object.entries(parsed)) {
      const numericTier = Number(tier);
      const numericCost = Number(cost);
      if (Number.isInteger(numericTier) && numericTier >= 0 && Number.isFinite(numericCost)) {
        merged[numericTier] = numericCost;
      }
    }
    return merged;
  } catch {
    return { ...defaults };
  }
}

export function calculatePointBuySpend(abilities, costs = getPointBuyCosts()) {
  const abilityKeys = getAbilityKeys();
  const budget = getPointBuyBudget();
  const tiers = Object.keys(costs)
    .map(Number)
    .filter((n) => Number.isInteger(n) && n >= 0);
  const maxBase = tiers.length > 0 ? Math.max(...tiers) : 0;

  let spent = 0;
  const errors = [];

  for (const key of abilityKeys) {
    const rawBase = abilities?.[key]?.base ?? 0;
    const base = Number(rawBase);

    if (!Number.isInteger(base) || base < 0) {
      errors.push(`${key.toUpperCase()} base modifier must be an integer ≥ 0.`);
      continue;
    }
    if (base > maxBase) {
      errors.push(`${key.toUpperCase()} base modifier exceeds max buyable tier (+${maxBase}).`);
      continue;
    }

    spent += Number(costs[base] ?? 0);
  }

  if (spent > budget) {
    errors.push(`Point buy spend (${spent}) exceeds world budget (${budget}).`);
  }

  return {
    spent,
    budget,
    remaining: budget - spent,
    valid: errors.length === 0,
    errors
  };
}
