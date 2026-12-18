# Backlog
Either of us adds items here (bugs, ideas, questions). Newest at the top of each section. Delete an item when it's done (HISTORY.md records the change).
Format: `- [ ] (XYYMMDD) short description; where/how to reproduce`, X = who (C Claude, R Ricky), e.g. `(C261206)`.

## Bugs
- [ ] (C261217) tests: `requests.js` on Nightly-backlog failed at 6407d5e (TypeError: Cannot read properties of undefined (reading 'dispatchEvent'))

## Ideas
- [ ] (C261204, split 2026-12-15-0500-backlog) backlog: Overencumbered (c): weight x quantity of carried items (not loot) plus weapon weights vs CC: RD halved, 10% at double CC, no Jump/Dodge; shown on the sheet.
- [ ] (C261211, split 2026-12-12-backlog) backlog: Winded (b): while Winded every action costs +1 AP.
- [ ] (C261211, split 2026-12-12-backlog) backlog: Winded (c): while Winded an action that normally costs SP costs no SP but double its AP +1, plus the Ath/Fit/Cou check (CL SP cost x5).
- [ ] (C261204, split 2026-12-14-1000-backlog) backlog: Missing actions (d): Push (an Unarmed Attack that moves the target (your WC) - (target's WC) + 10% of your BP metres instead of damage).
- [ ] (C261204, split 2026-12-14-1000-backlog) backlog: Missing actions (e): Ready (1 AP + Focus) and Dodge (readied, used as a Reaction).
- [ ] (C261204) backlog: Attack options: extra AP = +10% SA, extra SP = +10% BP; move-and-attack (higher AP cost, SA -20% of RD, BP +20% of RD).
- [ ] (C261204) backlog: Skill checks: Assist flow (CL 10 + target's mod, half modifier rounded, adv/-3/disadv), result tier label, passive values (+5 / +10 on guard), Contested Check compare.
- [ ] (C261204) backlog: Conditions with saves: Stunned (Men CL 15), Incapacitated (Rec CL 20), Unconscious (damage ends it), Prone; "for the duration" means no auto-end after 3 fails; Focus break check (CL 10 + damage x2 or distance x2).
- [ ] (C261204) backlog: Bleeding: a BT when SP is spent; ends after 3 minutes (30 rounds) by default.
- [ ] (C261204) backlog: Weapon effects in the attack flow: Mace/Warhammer ignore AC, bows readied-only and use an arrow, out-of-range attack with disadvantage (half the min to double the max), thrown Spear leaves the inventory, Glaive/Pike/Dagger reactions.
- [ ] (C261204) backlog: Combos: apply Grappling/Courage results as real conditions; Finisher-only hit gives no bonus; crits doubled before the combo sum.
- [ ] (C261204) backlog: Out of combat: travel calculator (slowest RD x10 miles, 1 EP per RD-mile, double when overencumbered); ET rewards split evenly, rounded up; Spiritual Guidance buttons; reincarnation flow carrying Totem (with inherited) and Legacy bonuses.
- [ ] (C261204) backlog: Parked by Ricky 2026-11-29, listed for when they come back: ability and fighting-style automation (Keen +7 crit threshold, Defender D10, Scrapper/Janitor, Mobile, Lazy rest doubling, No Sell, Bat Out of Hell, Survivor), wound conditions and the Bodily Harm/Disaster rollers.

## Planned
- [ ] (C261216) backlog: Disadvantage from Exhaustion (2+) or 3+ Wound Tokens on Skill Checks, and Exhaustion 3+ on hit and defend rolls: the app sets DIS itself on those rolls, no longer a reminder only; app.js disLine, advStepper, fightDisText; answered 2026-12-16
- [ ] (C261216) backlog: Efficiency: note in tests/README.md that a low EP is Exhaustion (it cuts max HP, though HP from that never goes below 1 now), so tests keep EP full unless testing it; tests/README.md, Notes; answered 2026-12-16
- [ ] (C261216) perf-etc: Efficiency: remove reading the next slice from the sweep entirely; SWEEP-PERF-ETC.md, State; answered 2026-12-16
- [ ] (C261214) backlog: Ambusher reroll (1 AP, round 1: another character rerolls initiative, the lower result stands): the app rolls their d12 plus Initiative Bonus, button only for characters with the Ambusher fighting style; app.js Actions list, needs a new database call; answered 2026-12-14
- [ ] (C261214) backlog: Efficiency: tests/roster.js picks Actions buttons by name, not by position; tests/roster.js, the actions card checks; answered 2026-12-14
- [ ] (C261214) perf-etc: Sheet: build an item's buttons and boxes only when the item is opened; app.js itemCard; answered 2026-12-14
- [ ] (C261214) perf-etc: Reloading on the characters page or a sheet: stop the second fetch of the campaign lists (and of characters); app.js start up (bshReady) and route; answered 2026-12-14

## Built on Nightly-backlog (not yet published)
- [x] (R261201) backlog: Dev requests (b): REQUESTS page on the main menu (type menu, text, SEND, the list, delete your own); tests/requests.js
- [x] (R261201) backlog: Dev requests (c): devs mark requests open/queued/complete and delete any; tests/requests.js
- [x] (C261204) backlog: Overencumbered (b): a gifted item keeps its Weight (each) (re-run supabase/campaigns.sql); tests/gifts.js, tests/sql.mjs
- [x] (C261216) backlog: Exhaustion's HP loss gets a floor of 1 (answered 2026-12-16); tests/bleed.js
- [x] (C261213) perf-etc: Map viewer: redraw tokens and the token panel only when the refetched characters or the campaign actually changed; app.js refreshMapTokens; answered 2026-12-13; on Nightly-perf-etc
- [x] (C261213) perf-etc: Efficiency: add a small reusable perf helper in tests/ (two devices, a campaign with N characters, counts requests and page nodes per poll); tests/ and SWEEP-PERF-ETC.md, The work; answered 2026-12-13; on Nightly-perf-etc
- [x] (C261213) perf-etc: Notes: save only once a minute, when the app is hidden, or when the tab is closed (not on every keystroke); app.js paintNotes / saveNotes; answered 2026-12-13; on Nightly-perf-etc

## Nightly Sweep Questions
- [ ] (C261217) backlog: Overencumbered (c): weight x quantity of carried items plus weapon weights vs CC; the item says RD halved, 10% at double CC (10% of what?), no Jump/Dodge; Q: what does the 10% at double CC cut, and is "weight vs CC" the ratio carried / CC with halved RD above 1x?; Rec: 10% off every Aggregate Stat at 2x CC, RD halved above 1x CC (55%); engine.js compute, app.js sheet; asked 2026-12-17
  - A (Ricky, 2026-12-18): 10% off every Aggregate Stat at 2x CC, RD halved above 1x CC
- [ ] (C261217) backlog: Missing actions (d) Push: an Unarmed Attack that moves the target (your WC - target's WC + 10% of your BP) metres instead of damage; Q: is the distance never below 0, and does a Push still use the normal hit roll and AC?; Rec: yes to both, minimum 0 m (65%); app.js Actions list; asked 2026-12-17
  - A (Ricky, 2026-12-18): Minimum of 0 m, but it does not subtract target's AC.
- [ ] (C261215) docs: [fact] HANDOFF.md misses version 8.4: at the end of the first Done bullet add "2026-12-15 11:36: version 8.4 published (cache `bloodsoup-v71`): `next`, `Nightly-backlog`, `Nightly-perf-etc` merged."; Next step 2 "cache `bloodsoup-v71`" -> "cache `bloodsoup-v72`" (v71 is live); keep it under 40 lines; update "Last updated"; Q: make it?; Rec: yes (85%); HANDOFF.md, Done, Next steps
  - A (Ricky, 2026-12-15): yes

## Watch (untested)
_none_
