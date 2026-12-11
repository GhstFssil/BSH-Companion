# Backlog
Either of us adds items here (bugs, ideas, questions). Newest at the top of each section. Delete an item when it's done (HISTORY.md records the change).
Format: `- [ ] (XYYMMDD) short description; where/how to reproduce`, X = who (C Claude, R Ricky), e.g. `(C261206)`.

## Bugs

## Ideas
- [ ] (C261204, split 2026-12-11-backlog) SP costs (b): overspend check prompt: an action costing more SP than is left asks for an Ath, Fit or Cou check, CL = SP cost x5; on a fail the action fails; SP goes to 0 either way.
- [ ] (C261204, split 2026-12-11-backlog) SP costs (c): Movement and Half Movement also cost 2 SP (with the overspend check).
- [ ] (C261204, split 2026-12-11-backlog) SP costs (d): Jump 2 SP, Swim/Climb 4 SP, built with those actions (Missing actions item).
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
- [x] (C261209) backlog: Dead characters' turns are skipped by themselves (Ricky's answer), not when nobody alive is left; tests/death.js
- [x] (C261209) backlog: App math vs Rules 0.3.1: percentage changes to a stat multiply (stat %, overall %, token cut); tests/bleed.js
- [x] (C261210) backlog: App math vs Rules 0.3.1: Shift card uses the rulebook text (1 m, any direction; no reaction-attack claim); tests/roster.js
- [x] (C261210) backlog: App math vs Rules 0.3.1: Respite text drops "if you are Trained in it"; tests/roster.js
- [x] (C261211) backlog: App math vs Rules 0.3.1: bow/crossbow effect text reads half the minimum to double the maximum range; tests/spawn.js
- [x] (C261211) backlog: SP costs (a): SP back to full when an encounter ends (re-run campaigns.sql when published); tests/sql.mjs, tests/turns.js

## Questions for Ricky
- [ ] (C261211) backlog: Winded (auto at 0 SP; +1 AP per action, SP actions double AP plus an overspend check; no SP at turn start; ends after 3 turns or on SP gain); Q: the rulebook says Winded ends at the end of your third turn in a row of being Winded. Does the turn in which you drop to 0 SP count as the first of those three, or does the count start with your next turn?; start_turn in supabase/campaigns.sql, applyTurnStarts in app.js
  - A (Ricky, 2026-12-11): the turn in which you drop to 0 SP counts as the first of the three.

## Watch (untested)
_none_
