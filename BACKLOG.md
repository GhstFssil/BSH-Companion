# Backlog
Either of us adds items here (bugs, ideas, questions). Newest at the top of each section. Delete an item when it's done (HISTORY.md records the change).
Format: `- [ ] (who, YYYY-MM-DD) short description; where/how to reproduce`

## Bugs
- [ ] (2026-12-05-backlog) Block that turns a hit into a miss: Rules 0.3.1 say the defender is still treated as hit (no damage, so on-hit effects still apply); the app treats it as a plain miss; app.js resolveAttackNow.
- [ ] (Claude, 2026-12-04) App math vs Rules 0.3.1: 0 to -9 damage costs 1 HP (app 0); death at 0 HP; 2+ WT = -3 on Skill Checks (app -5); initiative d12 with no +/-5 (app d20 with +/-5); crits double the damage roll before AC (engine.js COMBAT.damage doubles after); % cuts stack by multiplying (engine.js adds the token cut to overallPct); Shift text "avoids reaction attacks" is not in the rules; copied rule text in app.js (Respite "Trained") and spawndata.js (bow/crossbow range) is out of date.

## Ideas
- [ ] (Claude, 2026-12-04) Winded: auto at 0 SP; +1 AP per action, SP actions cost double AP plus an overspend check; no SP at turn start; ends after 3 turns or on SP gain.
- [ ] (Claude, 2026-12-04) SP costs: 2 SP per Move and Jump, 4 per Swim/Climb; overspend check prompt (Ath/Fit/Cou, CL = SP cost x5); SP refills when the encounter ends.
- [ ] (Claude, 2026-12-04) Exhaustion from EP left (75/50/25/0% of max) applying the stat cut and skill penalty; Exhaustion 4 sets Unconscious.
- [ ] (Claude, 2026-12-04) Overencumbered from carried weight (lbs) vs CC: halve RD (10% at double CC) and block Jump/Dodge.
- [ ] (Claude, 2026-12-04) Initiative: Critical Initiative (+3 AP round 1), random tie-break, Ambusher reroll Reaction (1 AP, round 1).
- [ ] (Claude, 2026-12-04) Missing actions: Ready (1 AP + Focus), Dodge (readied, used as a Reaction), Skill Check (3 AP), Push, Improvised Weapon Attack, Stand from Prone (3 AP), Swim, Climb, Jump, Draw/Swap weapon (2 AP), equip spellbook (3 AP); Weapon Attack uses the weapon's Cost.
- [ ] (Claude, 2026-12-04) Attack options: extra AP = +10% SA, extra SP = +10% BP; move-and-attack (higher AP cost, SA -20% of RD, BP +20% of RD).
- [ ] (Claude, 2026-12-04) Skill checks: Assist flow (CL 10 + target's mod, half modifier rounded, adv/-3/disadv), result tier label, passive values (+5 / +10 on guard), Contested Check compare.
- [ ] (Claude, 2026-12-04) Conditions with saves: Stunned (Men CL 15), Incapacitated (Rec CL 20), Unconscious (damage ends it), Prone; "for the duration" means no auto-end after 3 fails; Focus break check (CL 10 + damage x2 or distance x2).
- [ ] (Claude, 2026-12-04) Bleeding: a BT when SP is spent; ends after 3 minutes (30 rounds) by default.
- [ ] (Claude, 2026-12-04) Weapon effects in the attack flow: Mace/Warhammer ignore AC, bows readied-only and use an arrow, out-of-range attack with disadvantage (half the min to double the max), thrown Spear leaves the inventory, Glaive/Pike/Dagger reactions.
- [ ] (Claude, 2026-12-04) Combos: apply Grappling/Courage results as real conditions; Finisher-only hit gives no bonus; crits doubled before the combo sum.
- [ ] (Claude, 2026-12-04) Out of combat: travel calculator (slowest RD x10 miles, 1 EP per RD-mile, double when overencumbered); ET rewards split evenly, rounded up; Spiritual Guidance buttons; reincarnation flow carrying Totem (with inherited) and Legacy bonuses.
- [ ] (Claude, 2026-12-04) Parked by Ricky 2026-11-29, listed for when they come back: ability and fighting-style automation (Keen +7 crit threshold, Defender D10, Scrapper/Janitor, Mobile, Lazy rest doubling, No Sell, Bat Out of Hell, Survivor), wound conditions and the Bodily Harm/Disaster rollers.
- [ ] (Ricky, 2026-12-01) Add a dev requests page to the main menu.

## Built on Nightly-backlog (not yet published)
- [x] (2026-12-05-backlog) App math vs Rules 0.3.1: an attack hits when its total equals or beats the DA; tests/combo.js
- [x] (2026-12-05-backlog) App math vs Rules 0.3.1: Block/Parry costs 2 AP and adds a roll of the CR; tests/wa.js

## Watch (untested)
_none_
