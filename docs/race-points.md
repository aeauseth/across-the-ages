# Race Points & Ancestry Traits

Design specification for building races, race prefabs, and modular `raceTrait` items in **Across the Ages**.

## Core Architecture

- **Race Prefabs vs. Modular Traits:** A **race prefab** (such as _Human_) acts as a starter blueprint defining baseline chassis defaults and a default list of trait slugs. Dropping a prefab onto an actor embeds its standard `raceTrait` items, while leaving the actor open to additional trait drops, removals, or a reset to prefab defaults.
- **Derived State (Single Source of Truth):** Active race traits, total Race Points (RP), and unique display slug sets are derived directly from embedded `raceTrait` items in `prepareDerivedData()` rather than persisted on a duplicate actor field.
- **Master Compendium vs. Custom Traits:** Standard traits live in the race-traits compendium as canonical definitions. Character-specific tweaks or bespoke abilities should be authored as distinct custom traits rather than silently mutating master compendium definitions in place.

## Trait Categories & Exclusivity

Traits are organized by functional category and optional exclusivity rules so mutually exclusive choices do not unintentionally stack:

- **Categories:**
  - `typeAndSize`: Creature type and base size (e.g., _Humanoid_, _Size: Medium_ at `0` RP).
  - `abilityModifiers`: PF2e-style positive ability boosts (`BOOST`), negative ability flaws (`FLAW`), or flexible free boosts.
  - `languages`: Starting language rules (e.g., _Linguist_).
  - `featAndSkill`: Bonus feats and skill-point traits (e.g., _Flexible Bonus Feat_, _Skilled_).
  - _(Expandable)_ `defense`, `magical`, `movement`, `offense`, `senses`, `weakness`, `other`.
- **Exclusivity (`exclusiveGroup`):** Traits sharing an `exclusiveGroup` (such as `"size"` or `"abilityModifiers"`) represent competing baseline choices.
- **Duplicate Slugs:** During active prototyping, duplicate `raceTrait` slugs are permitted and summed in RP/change calculations, gated behind a single configurable rule mode (`allow` | `warn` | `block`) with an opt-in `stackable` flag for repeatable traits.

## Ability Boosts, Flaws & RP Balance

- **PF2e-Style Boosts & Flaws:** Ability modifiers use direct modifier adjustments rather than raw scores. Positive adjustments are termed **Boosts** (`+1` to an ability modifier); negative adjustments are termed **Flaws** (`-1` to an ability modifier), kept distinct from feat-granting **Drawbacks**.
- **Pricing Guidelines:**
  - **Free Ability Boost > Specific Ability Boost:** Because a free boost can always be placed on a character's primary stat, it carries a higher RP cost than a fixed single-ability boost.
  - **Conservative Flaw Discounts:** Because gestalt builds can dump secondary stats or offset penalties elsewhere, ability flaws grant conservative RP offsets and are bounded by category/group limits to prevent power-gaming loops.
  - **Baseline No-Ops (`0` RP):** Default baseline traits (such as standard _Medium_ size) carry `0` RP and an empty `changes` array so non-standard variants can cleanly replace them.

## Reference Baseline: Human (`9` RP)

| Trait                | Slug                  | Category           | Exclusive Group    | RP  | Notes                                               |
| :------------------- | :-------------------- | :----------------- | :----------------- | :-: | :-------------------------------------------------- |
| Humanoid             | `humanoid`            | `typeAndSize`      | —                  |  0  | Baseline creature type                              |
| Size (Medium)        | `size-medium`         | `typeAndSize`      | `size`             |  0  | Default size baseline                               |
| Ability Boost (Free) | `ability-boost-free`  | `abilityModifiers` | `abilityModifiers` |  0  | `+1` to one chosen ability (or fixed boost variant) |
| Linguist             | `linguist`            | `languages`        | —                  |  1  | Expanded language access                            |
| Flexible Bonus Feat  | `flexible-bonus-feat` | `featAndSkill`     | —                  |  4  | Extra starting feat                                 |
| Skilled              | `skilled`             | `featAndSkill`     | —                  |  4  | `+1` skill rank per level                           |

## Racial Preferences & Social Reactions (Optional)

- Rather than hard-banning PF1e/3.5e ancestries or maintaining a rigid pairwise matrix for every ancestry, AD&D 1e-inspired racial preferences can be modeled as **situational social-skill modifiers** (e.g., Diplomacy, Intimidate, Gather Information) using broad affinity tiers (`allied` / `neutral` / `unfamiliar` / `distrusted`) with a neutral fallback for unmapped ancestries.
