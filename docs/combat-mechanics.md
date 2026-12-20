# Combat Mechanics

Working design notes for the **Across the Ages** combat loop. Treat optional toggles as experimental until playtested.

## Core Dice Pools (All-Positive Roll-Over)

- **Baseline:** `3d6 + mod` (mean `10.50`) against target AC or DC.
- **Net Dice Stacking:** Buffs and penalties cancel into a net die delta (`netDice`) rather than stacking unbounded flat modifiers:
  - Positive net dice use keep-highest-3 pools (e.g., `4d6k3`, `5d6kh3`).
  - Negative net dice use keep-lowest-3 pools (e.g., `5d6kl3`).
- **Attacker-Owned Modifiers:** Attack pools derive from the attacker's state; debuffs on defenders work by stripping attributes (such as DEX) or shifting which AC applies rather than mutating attacker formulas across actors.

## Armor Classes

- **Normal AC:** Baseline + armor + shield + natural + deflection + DEX/dodge components.
- **Touch AC:** Drops armor, shield, and natural armor (used for touch/ray effects).
- **Flat-Footed AC:** Drops DEX/dodge components.
  - **Prone:** Routes attacks to Flat-Footed AC without introducing a separate off-guard subsystem.
  - **Grapple:** Deferred for now to avoid special creature grapple/bystander AC edge cases.

## Damage Reduction, Leaky Armor & Vulnerabilities

- **Physical DR:** Applied to heavy armor and bosses (physical damage subtypes such as slashing, piercing, and bludgeoning). Elemental spells generally bypass physical DR unless a target has specific elemental protection.
- **Leaky Armor:** Each `6` on kept attack/weapon dice deals `1` chip damage regardless of AC. Define precedence explicitly (e.g., whether leaky `6`s bypass physical DR and whether multi-die spells are capped or excluded).
- **Capped Vulnerability (`vuln <n>/<type>`):** Doubles qualifying elemental damage up to `n` bonus damage (e.g., `vuln 5/fire` adds `min(fireDamage, 5)`). Lock down order of operations relative to resistances before implementing.
