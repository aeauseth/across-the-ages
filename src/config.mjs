// config.mjs
export const ATA = {};

ATA.pointBuy = Object.freeze({
  defaultBudget: 27,
  defaultCosts: Object.freeze({
    0: 0,
    1: 2,
    2: 5,
    3: 9,
    4: 14
  })
});

ATA.abilities = ["str", "dex", "con", "int", "wis", "cha"];
// ATA.abilities = {
//   str: { abbr: "ATA.Ability.str.abbr", label: "ATA.Ability.str.label" },
//   dex: { abbr: "ATA.Ability.dex.abbr", label: "ATA.Ability.dex.label" },
//   con: { abbr: "ATA.Ability.con.abbr", label: "ATA.Ability.con.label" },
//   int: { abbr: "ATA.Ability.int.abbr", label: "ATA.Ability.int.label" },
//   wis: { abbr: "ATA.Ability.wis.abbr", label: "ATA.Ability.wis.label" },
//   cha: { abbr: "ATA.Ability.cha.abbr", label: "ATA.Ability.cha.label" }
// };

ATA.raceTraitCategories = {
  featAndSkill: {
    label: "ATA.RaceTraitCategory.featAndSkill",
    exclusive: false
  },
  typeQuality: {
    label: "ATA.RaceTraitCategory.typeQuality",
    exclusive: true
  },
  sizeQuality: {
    label: "ATA.RaceTraitCategory.sizeQuality",
    exclusive: true
  },
  abilityModifiers: {
    label: "ATA.RaceTraitCategory.abilityModifiers",
    exclusive: false
  },
  languages: {
    label: "ATA.RaceTraitCategory.languages",
    exclusive: false
  }
};

ATA.raceTraits = {
  flexibleBonusFeat: {
    label: "ATA.RaceTrait.flexibleBonusFeat",
    category: "featAndSkill",
    rp: 4
  },
  skilled: {
    label: "ATA.RaceTrait.skilled",
    category: "featAndSkill",
    rp: 4
  }
};

ATA.races = {
  human: {
    label: "ATA.Race.human",
    type: "humanoid",
    size: "med",
    speed: 30,
    baseRp: 1, // e.g. Linguist / baseline adjustment
    traits: ["flexibleBonusFeat", "skilled"]
  }
};

ATA.saves = {
  fortitude: "con",
  reflex: "dex",
  will: "wis"
};

ATA.creatureTraits = {
  aberration: {
    label: "ATA.Trait.Aberration.Label",
    hint: "ATA.Trait.Aberration.Hint",
    journalUuid: ""
  },
  animal: {
    label: "ATA.Trait.Animal.Label",
    hint: "ATA.Trait.Animal.Hint",
    journalUuid: ""
  },
  celestial: {
    label: "ATA.Trait.Celestial.Label",
    hint: "ATA.Trait.Celestial.Hint",
    journalUuid: "Compendium.across-the-ages.rules.JournalEntry.ysL0ccXpzJpbE3cE.JournalEntryPage.Nv8iEhwsLCUvykpA"
  },
  construct: {
    label: "ATA.Trait.Construct.Label",
    hint: "ATA.Trait.Construct.Hint",
    journalUuid: ""
  },
  dragon: {
    label: "ATA.Trait.Dragon.Label",
    hint: "ATA.Trait.Dragon.Hint",
    journalUuid: ""
  },
  elemental: {
    label: "ATA.Trait.Elemental.Label",
    hint: "ATA.Trait.Elemental.Hint",
    journalUuid: ""
  },
  fey: {
    label: "ATA.Trait.Fey.Label",
    hint: "ATA.Trait.Fey.Hint",
    journalUuid: ""
  },
  fiend: {
    label: "ATA.Trait.Fiend.Label",
    hint: "ATA.Trait.Fiend.Hint",
    journalUuid: ""
  },
  giant: {
    label: "ATA.Trait.Giant.Label",
    hint: "ATA.Trait.Giant.Hint",
    journalUuid: ""
  },
  humanoid: {
    label: "ATA.Trait.Humanoid.Label",
    hint: "ATA.Trait.Humanoid.Hint",
    journalUuid: ""
  },
  mindless: {
    label: "ATA.Trait.Mindless.Label",
    hint: "ATA.Trait.Mindless.Hint",
    journalUuid: ""
  },
  monstrosity: {
    label: "ATA.Trait.Monstrosity.Label",
    hint: "ATA.Trait.Monstrosity.Hint",
    journalUuid: ""
  },
  ooze: {
    label: "ATA.Trait.Ooze.Label",
    hint: "ATA.Trait.Ooze.Hint",
    journalUuid: ""
  },
  plant: {
    label: "ATA.Trait.Plant.Label",
    hint: "ATA.Trait.Plant.Hint",
    journalUuid: ""
  },
  undead: {
    label: "ATA.Trait.Undead.Label",
    hint: "ATA.Trait.Undead.Hint",
    journalUuid: ""
  }
};

// Size definitions in config.mjs (leaving ATA.abilities untouched)
ATA.sizes = {
  fine: {
    label: "ATA.Size.fine",
    rank: 0,
    sizeMod: 8,
    specialSizeMod: -8,
    flyMod: 8,
    stealthMod: 16,
    space: 0.5,
    reach: 0
  },
  diminutive: {
    label: "ATA.Size.diminutive",
    rank: 1,
    sizeMod: 4,
    specialSizeMod: -4,
    flyMod: 6,
    stealthMod: 12,
    space: 1,
    reach: 0
  },
  tiny: {
    label: "ATA.Size.tiny",
    rank: 2,
    sizeMod: 2,
    specialSizeMod: -2,
    flyMod: 4,
    stealthMod: 8,
    space: 2.5,
    reach: 0
  },
  sm: {
    label: "ATA.Size.sm",
    rank: 3,
    sizeMod: 1,
    specialSizeMod: -1,
    flyMod: 2,
    stealthMod: 4,
    space: 5,
    reach: 5
  },
  med: {
    label: "ATA.Size.med",
    rank: 4,
    sizeMod: 0,
    specialSizeMod: 0,
    flyMod: 0,
    stealthMod: 0,
    space: 5,
    reach: 5
  },
  lgTall: {
    label: "ATA.Size.lgTall",
    rank: 5,
    sizeMod: -1,
    specialSizeMod: 1,
    flyMod: -2,
    stealthMod: -4,
    space: 10,
    reach: 10
  },
  lgLong: {
    label: "ATA.Size.lgLong",
    rank: 5,
    sizeMod: -1,
    specialSizeMod: 1,
    flyMod: -2,
    stealthMod: -4,
    space: 10,
    reach: 5
  },
  hugeTall: {
    label: "ATA.Size.hugeTall",
    rank: 6,
    sizeMod: -2,
    specialSizeMod: 2,
    flyMod: -4,
    stealthMod: -8,
    space: 15,
    reach: 15
  },
  hugeLong: {
    label: "ATA.Size.hugeLong",
    rank: 6,
    sizeMod: -2,
    specialSizeMod: 2,
    flyMod: -4,
    stealthMod: -8,
    space: 15,
    reach: 10
  },
  gargantuanTall: {
    label: "ATA.Size.gargantuanTall",
    rank: 7,
    sizeMod: -4,
    specialSizeMod: 4,
    flyMod: -6,
    stealthMod: -12,
    space: 20,
    reach: 20
  },
  gargantuanLong: {
    label: "ATA.Size.gargantuanLong",
    rank: 7,
    sizeMod: -4,
    specialSizeMod: 4,
    flyMod: -6,
    stealthMod: -12,
    space: 20,
    reach: 15
  },
  colossalTall: {
    label: "ATA.Size.colossalTall",
    rank: 8,
    sizeMod: -8,
    specialSizeMod: 8,
    flyMod: -8,
    stealthMod: -16,
    space: 30,
    reach: 30
  },
  colossalLong: {
    label: "ATA.Size.colossalLong",
    rank: 8,
    sizeMod: -8,
    specialSizeMod: 8,
    flyMod: -8,
    stealthMod: -16,
    space: 30,
    reach: 20
  }
};

// Helper functions using size rank rather than inverted attack/AC modifiers
// TODO: Should these really be here, perhaps a dedicated helper file?
export function getSizeConfig(sizeKey) {
  return CONFIG.ATA?.sizes?.[sizeKey] ?? null;
}

export function getSizeRank(sizeKey) {
  return getSizeConfig(sizeKey)?.rank ?? 4; // default to Medium rank (4)
}

export function compareSizes(sizeA, sizeB) {
  const rankA = getSizeRank(sizeA);
  const rankB = getSizeRank(sizeB);
  if (rankA === rankB) return 0;
  return rankA > rankB ? 1 : -1;
}

export function isLargerSize(sizeA, sizeB) {
  return compareSizes(sizeA, sizeB) > 0;
}
