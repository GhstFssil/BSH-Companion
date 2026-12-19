# Backlog
Either of us adds items here (bugs, ideas, questions). Newest at the top of each section. Delete an item when it's done (HISTORY.md records the change).
Format: `- [ ] (XYYMMDD) short description; where/how to reproduce`, X = who (C Claude, R Ricky), e.g. `(C261206)`.

## Bugs
- [ ] (C261217) tests: `requests.js` on Nightly-backlog failed at 6407d5e (TypeError: Cannot read properties of undefined (reading 'dispatchEvent'))
- [ ] (C261218) tests: `spend.js` on Nightly-backlog failed at e61f38e (4 FAILED of 148)

## Ideas
- [ ] (C261211, split 2026-12-19-0712-backlog) backlog: Winded (b), part 2: the +1 AP while Winded also on attacks, Combo Attacks (declare and the Leader's attack), Load and Block/Parry, with their AP checks and cost boxes; app.js attackCard, comboCard, loadAction, performAction (`windedAp`, `costNow`).
- [ ] (C261211, split 2026-12-12-backlog) backlog: Winded (c): while Winded an action that normally costs SP costs no SP but double its AP +1, plus the Ath/Fit/Cou check (CL SP cost x5).
- [ ] (C261204) backlog: Attack options: extra AP = +10% SA, extra SP = +10% BP; move-and-attack (higher AP cost, SA -20% of RD, BP +20% of RD).
- [ ] (C261204) backlog: Skill checks: Assist flow (CL 10 + target's mod, half modifier rounded, adv/-3/disadv), result tier label, passive values (+5 / +10 on guard), Contested Check compare.
- [ ] (C261204) backlog: Conditions with saves: Stunned (Men CL 15), Incapacitated (Rec CL 20), Unconscious (damage ends it), Prone; "for the duration" means no auto-end after 3 fails; Focus break check (CL 10 + damage x2 or distance x2).
- [ ] (C261204) backlog: Bleeding: a BT when SP is spent; ends after 3 minutes (30 rounds) by default.
- [ ] (C261204) backlog: Weapon effects in the attack flow: Mace/Warhammer ignore AC, bows readied-only and use an arrow, out-of-range attack with disadvantage (half the min to double the max), thrown Spear leaves the inventory, Glaive/Pike/Dagger reactions.
- [ ] (C261204) backlog: Combos: apply Grappling/Courage results as real conditions; Finisher-only hit gives no bonus; crits doubled before the combo sum.
- [ ] (C261204) backlog: Out of combat: travel calculator (slowest RD x10 miles, 1 EP per RD-mile, double when overencumbered); ET rewards split evenly, rounded up; Spiritual Guidance buttons; reincarnation flow carrying Totem (with inherited) and Legacy bonuses.
- [ ] (C261204) backlog: Parked by Ricky 2026-11-29, listed for when they come back: ability and fighting-style automation (Keen +7 crit threshold, Defender D10, Scrapper/Janitor, Mobile, Lazy rest doubling, No Sell, Bat Out of Hell, Survivor), wound conditions and the Bodily Harm/Disaster rollers.

## Planned
- [ ] (C261216) perf-etc: Efficiency: remove reading the next slice from the sweep entirely; SWEEP-PERF-ETC.md, State; answered 2026-12-16
- [ ] (C261214) backlog: Ambusher reroll (1 AP, round 1: another character rerolls initiative, the lower result stands): the app rolls their d12 plus Initiative Bonus, button only for characters with the Ambusher fighting style; app.js Actions list, needs a new database call; answered 2026-12-14
- [ ] (C261214) perf-etc: Sheet: build an item's buttons and boxes only when the item is opened; app.js itemCard; answered 2026-12-14
- [ ] (C261214) perf-etc: Reloading on the characters page or a sheet: stop the second fetch of the campaign lists (the characters one is done on Nightly-perf-etc); app.js start up (bshReady) and route (refreshCampaigns and pollCampaigns both fetch them); answered 2026-12-14

## Built on Nightly-backlog (not yet published)
- [x] (C261214) perf-etc: reload on the characters page: no second characters fetch (2 -> 1); on Nightly-perf-etc; roster.js, notes.js
- [x] (C261216) backlog: Disadvantage from Exhaustion (2+) or 3+ Wound Tokens on Skill Checks, Exhaustion 3+ on hit and defend rolls: the app sets DIS itself; on Nightly-backlog; tests/batch4.js, tests/wa.js
- [x] (C261216) backlog: Efficiency: tests/README.md note that a low EP is Exhaustion; on Nightly-backlog
- [x] (C261214) backlog: Efficiency: tests/roster.js picks Actions buttons by name; on Nightly-backlog; tests/roster.js
- [x] (C261211) backlog: Winded (b), part 1: plain Actions-list actions cost +1 AP at 0 SP; on Nightly-backlog; tests/spend.js
- [x] (C261204) backlog: Overencumbered (c): carried weight vs CC halves RD, 10% off every stat but EP and CC at 2x CC, sheet notice, no Jump; built from Ricky's answer of 2026-12-18; on Nightly-backlog; tests/bleed.js
- [x] (C261204) backlog: Missing actions (d) Push: 2 AP Unarmed Attack showing the metres pushed, min 0, no damage; built from Ricky's answer of 2026-12-18; on Nightly-backlog; tests/spend.js, tests/roster.js

## Nightly Sweep Questions
- [ ] (C261219) backlog: Missing actions (e) Ready and Dodge (split from C261204); Q: Ready is a state (1 AP plus Focus, kept until the action is taken, forfeited if Focus breaks), and Dodge only works once readied: track it as a Ready flag on the character (a Ready button that picks an action, set in vitals, cleared when taken or on END TURN) and show Dodge as usable only then, or just add Ready and Dodge as reminder cards with no tracking?; Rec: reminder cards only for now, since Focus breaking has no mechanic in the app yet (65%); app.js ACTIONS, vitals; asked 2026-12-19

## Watch (untested)
_none_
