# Backlog
Either of us adds items here (bugs, ideas, questions). Newest at the top of each section. Delete an item when it's done (HISTORY.md records the change).
Format: `- [ ] (XYYMMDD) short description; where/how to reproduce`, X = who (C Claude, R Ricky), e.g. `(C261206)`.

## Bugs

## Ideas
- [ ] (C261204, split 2026-12-15-0500-backlog) backlog: Exhaustion (b): Exhaustion 1/2/3 give a -2/-3/-5 penalty to the modifier of Skill Checks (all the places that add the WT -3).
- [ ] (C261204, split 2026-12-15-0500-backlog) backlog: Exhaustion (c): Exhaustion 2 gives disadvantage on Skill Checks; 3 also on rolls to hit or defend.
- [ ] (C261204, split 2026-12-15-0500-backlog) backlog: Exhaustion (d): Exhaustion 4 (0 EP) renders the character Unconscious (sleeps for a while; see the rules text).
- [ ] (C261204, split 2026-12-15-0500-backlog) backlog: Overencumbered (b): an item given or copied from a compendium keeps its Weight (each) (gift SQL/backend field list; a database change if gifts store fields).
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

## Built on Nightly-backlog (not yet published)
- [x] (C261213) backlog: SP costs (b2): an attack with an SP cost and too little SP gets the overspend check first, a pass goes on to the attack; tests/spend.js
- [x] (C261213) backlog: SP costs (c): Movement and Half Movement cost 2 SP as well (with the overspend check); tests/spend.js, tests/roster.js
- [x] (C261213) backlog: Critical Initiative: 5+ above the next highest gives +3 AP in round 1; tests/spend.js
- [x] (C261214) backlog: SP costs (d): Jump (2 AP + 2 SP), Swim and Climb (2 AP + 4 SP) in the Actions list; tests/spend.js, tests/roster.js
- [x] (C261214) backlog: Missing actions: Stand from Prone (3 AP), Draw/Swap Weapon (2 AP), Skill Check (3 AP); tests/roster.js
- [x] (C261214) backlog: Missing actions: Improvised Weapon Attack (3 AP, BP+1D6); tests/spend.js, tests/roster.js
- [x] (C261204) backlog: Exhaustion (a): EP left cuts the other Aggregate Stats 20/40/50%, multiplied with the token cut, EXHAUSTION roster tag; tests/bleed.js
- [x] (C261204) backlog: Overencumbered (a): a Weight (each) field on items; tests/chars.js
- [x] (C261213) backlog: Overspend check: a failed check spends the action's AP too; tests/spend.js

## Nightly Sweep Questions
- [ ] (R261201) backlog: Dev requests page on the main menu (Ricky 2026-12-13: the account name is the author; a type menu Bug Fix / Quality / Feature / Other; a text field; any account sees the list and deletes its own entries; devs delete any, mark queued or complete); the app has no dev accounts; Q: how does the app know who is a dev?; Rec: a `is_dev` flag on profiles that you set in the Supabase SQL editor (a database change, campaigns.sql re-run) (65%); app.js main menu, supabase/schema.sql profiles; asked 2026-12-15
  - A (Ricky, 2026-12-15): This is referring to the tavern dev accounts. It's the same value across all apps.
- [ ] (C261215) backlog: Exhaustion cuts every Aggregate Stat, but the levels are measured against max EP, itself a stat; built so EP is not cut (max EP stays the reference, no feedback loop); Q: is that right?; Rec: yes, leave EP uncut (70%); engine.js compute; asked 2026-12-15
  - A (Ricky, 2026-12-15): yes, leave EP uncut
- [ ] (C261212) backlog: Efficiency: install Node 22 on the server (the tests' jsdom/undici need it; Node 20 crashes every browser test); the tests/README.md note is built on Nightly-backlog, the server install and Tavern-Manager SERVER.md are outside this repo, so a sweep can't build them; Q: make it?; Rec: yes (90%); Tavern-Manager SERVER.md; asked 2026-12-12
  - A (Ricky, 2026-12-12): yes
  - Needs a session (2026-12-13): the Node 22 install and Tavern-Manager SERVER.md are on the server / another repo
  - Parked by Ricky (2026-12-13): bring up again on or after Friday 2026-12-18.
- [ ] (C261213) perf-etc: Map viewer redraws every token and the token panel every ~6 s even when nothing changed (pictures set again, panel buttons lose focus); Q: redraw only when the refetched characters or the campaign actually changed?; Rec: yes (75%); app.js refreshMapTokens
  - A (Ricky, 2026-12-13): yes
- [ ] (C261213) perf-etc: Efficiency: add a small reusable perf helper in tests/ (two devices, a campaign with N characters, counts requests and page nodes per poll) so the perf sweep stops rewriting its measuring setup each night; Q: make it?; Rec: yes (60%); tests/ and SWEEP-PERF-ETC.md, The work
  - A (Ricky, 2026-12-13): yes
- [ ] (C261213) backlog: Efficiency: install the Python markdown module on the server (tools/build_guide.py needs it; the sweep made a throwaway venv to rebuild guide.js); Q: make it?; Rec: yes (80%); Tavern-Manager SERVER.md, Sweeps; asked 2026-12-13
  - A (Ricky, 2026-12-13): yes
  - Needs a session (2026-12-13): it is a server install
  - Parked by Ricky (2026-12-13): bring up again on or after Friday 2026-12-18.
- [ ] (C261213) perf-etc: Notes save the whole notebook on every keystroke (~35 ms a key with 200 pages of 20 KB; nothing with a normal notebook); Q: save after a short pause instead (with a save when the app is hidden)? A tab closed in that pause could lose the last letters; Rec: no, leave it until a notebook gets that big (65%); app.js paintNotes / saveNotes
  - A (Ricky, 2026-12-13): Only save once per minute, when the app is hidden, or when the tab is closed.
- [ ] (C261214) backlog: Ambusher reroll (1 AP, round 1: another character rerolls initiative, the lower result stands); Q: should the app roll the other character's d12 itself (plus their Initiative Bonus), with the button shown only to characters who have the Ambusher fighting style?; Rec: yes, both (65%); app.js Actions list, needs a new database call; asked 2026-12-14
  - A (Ricky, 2026-12-14): yes, both
- [ ] (C261214) backlog: Efficiency: have tests/roster.js pick Actions buttons by name, not by position, so adding an action does not break unrelated checks; Q: make it?; Rec: yes (80%); tests/roster.js, the actions card checks; asked 2026-12-14
  - A (Ricky, 2026-12-14): yes
- [ ] (C261214) perf-etc: A sheet builds every item's buttons and boxes while the item is closed (2.2 s to open with 150 items in the test setup, ~0.6 s with 30; a real browser is faster); Q: build an item's details only when it is opened?; Rec: no, until a sheet feels slow (65%); `app.js` itemCard
  - A (Ricky, 2026-12-14): Yes
- [ ] (C261214) perf-etc: Reloading on the characters page or a sheet fetches the campaign lists twice (and the characters page fetches characters twice), side by side; Q: stop the second fetch?; Rec: no (60%); `app.js` start up (bshReady) and route
  - A (Ricky, 2026-12-14): Yes
- [ ] (C261214) docs: [fact] The Dials tab moved from the Docs page to Sweeps/Trends (Tavern landing v14.1): "Docs page, Dials tab" -> "Sweeps/Trends page, Dials tab" (SWEEPS.md, Dials; SWEEP-DIALS.md, intro); Q: make it?; Rec: yes (90%); SWEEPS.md, SWEEP-DIALS.md
  - A (Ricky, 2026-12-15): yes

## Watch (untested)
_none_
