# Backlog
Either of us adds items here (bugs, ideas, questions). Newest at the top of each section. Delete an item when it's done (HISTORY.md records the change).
Format: `- [ ] (XYYMMDD) short description; where/how to reproduce`, X = who (C Claude, R Ricky), e.g. `(C261206)`.

## Bugs
- [ ] (C261204) App math vs Rules 0.3.1: % cuts stack by multiplying (engine.js adds the token cut to overallPct); Shift text "avoids reaction attacks" is not in the rules; copied rule text in app.js (Respite "Trained") and spawndata.js (bow/crossbow range) is out of date.

## Ideas
- [ ] (C261204) Winded: auto at 0 SP; +1 AP per action, SP actions cost double AP plus an overspend check; no SP at turn start; ends after 3 turns or on SP gain.
- [ ] (C261204) SP costs: 2 SP per Move and Jump, 4 per Swim/Climb; overspend check prompt (Ath/Fit/Cou, CL = SP cost x5); SP refills when the encounter ends.
- [ ] (C261204) Exhaustion from EP left (75/50/25/0% of max) applying the stat cut and skill penalty; Exhaustion 4 sets Unconscious.
- [ ] (C261204) Overencumbered from carried weight (lbs) vs CC: halve RD (10% at double CC) and block Jump/Dodge.
- [ ] (C261204) Initiative: Critical Initiative (+3 AP round 1), random tie-break, Ambusher reroll Reaction (1 AP, round 1).
- [ ] (C261204) Missing actions: Ready (1 AP + Focus), Dodge (readied, used as a Reaction), Skill Check (3 AP), Push, Improvised Weapon Attack, Stand from Prone (3 AP), Swim, Climb, Jump, Draw/Swap weapon (2 AP), equip spellbook (3 AP); Weapon Attack uses the weapon's Cost.
- [ ] (C261204) Attack options: extra AP = +10% SA, extra SP = +10% BP; move-and-attack (higher AP cost, SA -20% of RD, BP +20% of RD).
- [ ] (C261204) Skill checks: Assist flow (CL 10 + target's mod, half modifier rounded, adv/-3/disadv), result tier label, passive values (+5 / +10 on guard), Contested Check compare.
- [ ] (C261204) Conditions with saves: Stunned (Men CL 15), Incapacitated (Rec CL 20), Unconscious (damage ends it), Prone; "for the duration" means no auto-end after 3 fails; Focus break check (CL 10 + damage x2 or distance x2).
- [ ] (C261204) Bleeding: a BT when SP is spent; ends after 3 minutes (30 rounds) by default.
- [ ] (C261204) Weapon effects in the attack flow: Mace/Warhammer ignore AC, bows readied-only and use an arrow, out-of-range attack with disadvantage (half the min to double the max), thrown Spear leaves the inventory, Glaive/Pike/Dagger reactions.
- [ ] (C261204) Combos: apply Grappling/Courage results as real conditions; Finisher-only hit gives no bonus; crits doubled before the combo sum.
- [ ] (C261204) Out of combat: travel calculator (slowest RD x10 miles, 1 EP per RD-mile, double when overencumbered); ET rewards split evenly, rounded up; Spiritual Guidance buttons; reincarnation flow carrying Totem (with inherited) and Legacy bonuses.
- [ ] (C261204) Parked by Ricky 2026-11-29, listed for when they come back: ability and fighting-style automation (Keen +7 crit threshold, Defender D10, Scrapper/Janitor, Mobile, Lazy rest doubling, No Sell, Bat Out of Hell, Survivor), wound conditions and the Bodily Harm/Disaster rollers.
- [ ] (R261201) Add a dev requests page to the main menu.

## Built on Nightly-backlog (not yet published)
- [x] (C261205) backlog: App math vs Rules 0.3.1: an attack hits when its total equals or beats the DA; tests/combo.js
- [x] (C261205) backlog: App math vs Rules 0.3.1: Block/Parry costs 2 AP and adds a roll of the CR; tests/wa.js
- [x] (C261206) backlog: Block that turns a hit into a miss: still treated as hit for its effects, no damage; tests/wa.js
- [x] (C261206) backlog: App math vs Rules 0.3.1: 0 to -9 damage costs 1 HP, -10 or less none; tests/combo.js, tests/combat2.js
- [x] (C261207) backlog: App math vs Rules 0.3.1: 2+ WT = -3 on Skill Checks; tests/bleed.js, tests/batch4.js
- [x] (C261207) backlog: App math vs Rules 0.3.1: initiative d12 + IB, no +/-5 (campaigns.sql must be re-run); tests/enc.js, tests/sql.mjs
- [x] (C261208) backlog: App math vs Rules 0.3.1: death at 0 HP (Dead list at once, "(Dead)" banner in the encounter, Alive unticked; PCs, NPCs, mobs); tests/death.js
- [x] (C261208) backlog: App math vs Rules 0.3.1: crits double the damage roll before AC; tests/combo.js, tests/combat2.js

## Questions for Ricky
- [ ] (C261208) backlog: Death at 0 HP, the banner; Q: the "Name (Dead)" banner shows only while an encounter runs (it holds the turn-order spot); outside an encounter, or once it ends, the character is only on the Dead list. Keep it so, or keep a banner on the roster after the encounter too?; app.js fallenRow / renderCampaignChars
  - A (Ricky, 2026-12-08): No (keep the banner only while the encounter runs).
- [ ] (C261208) backlog: Death at 0 HP, the turn; Q: the turn still lands on a dead character's banner and the player (or the QM for an NPC) has to press END TURN. Should the app skip dead characters' turns by itself?; app.js fallenRow, backend.js advanceTurn (both), campaigns.sql
  - A (Ricky, 2026-12-08): Yes.

## Watch (untested)
_none_
