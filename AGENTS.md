# AGENTS.md

Technical roadmap and conventions for AI assistants and contributors working on **Across the Ages**.

## Source of Truth

- **Storefront / Install:** `README.md`[cite: 2]
- **Rules Specs:** `docs/combat-mechanics.md` (and future `docs/edition-differences.md`, `docs/character-creation.md`)[cite: 2]
- **Rules Specs:** `docs/combat-mechanics.md`, `docs/race-points.md` (and future `docs/edition-differences.md`, `docs/character-creation.md`)
- **Config & Localization:** `src/config.mjs` and `lang/en.json`[cite: 3]

## Conventions & Guardrails

- **Preserve Existing Contracts:** Do not reshape established config structures (such as `ATA.abilities` as an array of keys) unless explicitly requested[cite: 3].
- **Derived Traits Over Stored Copies:** Derive active race traits, RP sums, and display slug sets from embedded `raceTrait` items in `prepareDerivedData()` rather than persisting a duplicate actor trait field[cite: 3].
- **Duplicate `raceTrait` Slugs:** Keep derivation permissive for now while summing RP/changes; gate duplicate handling behind a single config mode (`allow` | `warn` | `block`) and respect `stackable` traits[cite: 3].
- **AE-Style Trait Changes:** Keep `RaceTraitDataModel` changes (`key`, `mode`, `value`, `priority`) manually evaluated in `prepareDerivedData()` rather than relying on Foundry's ActiveEffect engine[cite: 3].
- **Scoped Changes:** Keep diffs focused on the requested subsystem and note any unverified Foundry V14 / file paths explicitly[cite: 3].

## Active Focus

- Prototyping the `3d6` roll/leaky-`6` evaluator, Normal/Touch/Flat-Footed AC derivation, and `raceTrait` drop/validation guards.
