# Backlog
Either of us adds items here (bugs, ideas, questions). Newest at the top of each section. Delete an item when it's done (HISTORY.md records the change).
Format: `- [ ] (XYYMMDD) short description; where/how to reproduce`, X = who (C Claude, R Ricky), e.g. `(C261206)`.

## Bugs

## Ideas
- [ ] (C261211, split 2026-12-12-backlog) Winded (b): while Winded every action costs +1 AP.
- [ ] (C261211, split 2026-12-12-backlog) Winded (c): while Winded an action that normally costs SP costs no SP but double its AP +1, plus the Ath/Fit/Cou check (CL SP cost x5).
- [ ] (C261204, split 2026-12-11-backlog) SP costs (d): Jump 2 SP, Swim/Climb 4 SP, built with those actions (Missing actions item).
- [ ] (C261204) Initiative: Ambusher reroll Reaction (1 AP, round 1).
- [ ] (C261204) Missing actions: Ready (1 AP + Focus), Dodge (readied, used as a Reaction), Skill Check (3 AP), Push, Improvised Weapon Attack, Stand from Prone (3 AP), Swim, Climb, Jump, Draw/Swap weapon (2 AP), equip spellbook (3 AP); Weapon Attack uses the weapon's Cost.
- [ ] (C261204) Attack options: extra AP = +10% SA, extra SP = +10% BP; move-and-attack (higher AP cost, SA -20% of RD, BP +20% of RD).
- [ ] (C261204) Skill checks: Assist flow (CL 10 + target's mod, half modifier rounded, adv/-3/disadv), result tier label, passive values (+5 / +10 on guard), Contested Check compare.
- [ ] (C261204) Conditions with saves: Stunned (Men CL 15), Incapacitated (Rec CL 20), Unconscious (damage ends it), Prone; "for the duration" means no auto-end after 3 fails; Focus break check (CL 10 + damage x2 or distance x2).
- [ ] (C261204) Bleeding: a BT when SP is spent; ends after 3 minutes (30 rounds) by default.
- [ ] (C261204) Weapon effects in the attack flow: Mace/Warhammer ignore AC, bows readied-only and use an arrow, out-of-range attack with disadvantage (half the min to double the max), thrown Spear leaves the inventory, Glaive/Pike/Dagger reactions.
- [ ] (C261204) Combos: apply Grappling/Courage results as real conditions; Finisher-only hit gives no bonus; crits doubled before the combo sum.
- [ ] (C261204) Out of combat: travel calculator (slowest RD x10 miles, 1 EP per RD-mile, double when overencumbered); ET rewards split evenly, rounded up; Spiritual Guidance buttons; reincarnation flow carrying Totem (with inherited) and Legacy bonuses.
- [ ] (C261204) Parked by Ricky 2026-11-29, listed for when they come back: ability and fighting-style automation (Keen +7 crit threshold, Defender D10, Scrapper/Janitor, Mobile, Lazy rest doubling, No Sell, Bat Out of Hell, Survivor), wound conditions and the Bodily Harm/Disaster rollers.

## Built on Nightly-backlog (not yet published)
- [x] (C261213) backlog: SP costs (b2): an attack with an SP cost and too little SP gets the overspend check first, a pass goes on to the attack; tests/spend.js
- [x] (C261213) backlog: SP costs (c): Movement and Half Movement cost 2 SP as well (with the overspend check); tests/spend.js, tests/roster.js
- [x] (C261213) backlog: Critical Initiative: 5+ above the next highest gives +3 AP in round 1; tests/spend.js

## Nightly Sweep Questions
- [ ] (C261212) backlog: Efficiency: install Node 22 on the server (the tests' jsdom/undici need it; Node 20 crashes every browser test); the tests/README.md note is built on Nightly-backlog, the server install and Tavern-Manager SERVER.md are outside this repo, so a sweep can't build them; Q: make it?; Rec: yes (90%); Tavern-Manager SERVER.md; asked 2026-12-12
  - A (Ricky, 2026-12-12): yes
  - Needs a session (2026-12-13): the Node 22 install and Tavern-Manager SERVER.md are on the server / another repo
  - Parked by Ricky (2026-12-13): bring up again on or after Friday 2026-12-18.
- [ ] (C261212) docs: [fact] HANDOFF.md misses versions 7.3 and 8: Done, add "Version 8 published 2026-12-12 (cache `bloodsoup-v68`): the service worker revalidates with the server so Safari shows new deploys." and "Version 7.3 published 2026-12-12 (cache `bloodsoup-v67`): `Nightly-backlog` and `Nightly-perf-etc` merged; `campaigns.sql` must be re-run (SP back to full at encounter end)."; Next steps 1 and 2 -> "1. Ricky: re-run `supabase/campaigns.sql` in the Supabase SQL editor (7.3). 2. Next publish is version 9, cache `bloodsoup-v69` (or 8.1 if a `Nightly-*` merge goes to `main` first)." and drop step 3; In progress, drop "the app-vs-rules mismatch (Bugs) and"; update "Last updated"; Q: make it?; Rec: yes (90%); HANDOFF.md, Done, In progress, Next steps; asked 2026-12-13; asked 2026-12-13 (now 8.1, cache `bloodsoup-v69`)
  - A (Ricky, 2026-12-13): yes
- [ ] (C261213) perf-etc: Map viewer redraws every token and the token panel every ~6 s even when nothing changed (pictures set again, panel buttons lose focus); Q: redraw only when the refetched characters or the campaign actually changed?; Rec: yes (75%); app.js refreshMapTokens
  - A (Ricky, 2026-12-13): yes
- [ ] (C261213) perf-etc: Efficiency: add a small reusable perf helper in tests/ (two devices, a campaign with N characters, counts requests and page nodes per poll) so the perf sweep stops rewriting its measuring setup each night; Q: make it?; Rec: yes (60%); tests/ and SWEEP-PERF-ETC.md, The work
  - A (Ricky, 2026-12-13): yes
- [ ] (R261201) backlog: Dev requests page on the main menu; Q: what should it be (the entry gives no more)?; Rec: a main-menu page where any signed-in player writes a request, saved for Ricky to read (a new database table) (50%); app.js main menu; asked 2026-12-13
  - A (Ricky, 2026-12-13): Yes. The name on the account is recorded as the author, there's a menu to select the request type (Bug Fix, Quality, Feature, or Other), and a field to write the request. Any account can view the list and delete their own entries; devs can delete any entry, mark them as queued, or mark them as complete.
- [ ] (C261204) backlog: Exhaustion from EP left (75/50/25/0% of max: stats -20/-40/-50%, skill -2/-3/-5, disadvantage, Exhaustion 4 Unconscious); Q: does its stat cut add into the one BT/WT cut, or multiply with it?; Rec: add into the same cut, like BT and WT (60%); engine.js compute (tokenCut); asked 2026-12-13
  - A (Ricky, 2026-12-13): Multiply
- [ ] (C261204) backlog: Overencumbered (carried weight vs CC: RD halved, 10% at double CC, no Jump/Dodge); items have no weight, only weapons do; Q: add a Weight field to every item and count weight x quantity of carried items?; Rec: yes (75%); app.js sanitizeItem, ITEMS tab; asked 2026-12-13
  - A (Ricky, 2026-12-13): yes
- [ ] (C261213) backlog: Overspend check failed: SP goes to 0, built so the action's AP is not spent (Movement, attacks); Q: is the AP spent on a fail too?; Rec: no, a failed action spends only SP (60%); app.js overspendCard; asked 2026-12-13
  - A (Ricky, 2026-12-13): Yes, AP is spent too.
- [ ] (C261213) backlog: Efficiency: install the Python markdown module on the server (tools/build_guide.py needs it; the sweep made a throwaway venv to rebuild guide.js); Q: make it?; Rec: yes (80%); Tavern-Manager SERVER.md, Sweeps; asked 2026-12-13
  - A (Ricky, 2026-12-13): yes
  - Needs a session (2026-12-13): it is a server install
  - Parked by Ricky (2026-12-13): bring up again on or after Friday 2026-12-18.
- [ ] (C261213) perf-etc: Notes save the whole notebook on every keystroke (~35 ms a key with 200 pages of 20 KB; nothing with a normal notebook); Q: save after a short pause instead (with a save when the app is hidden)? A tab closed in that pause could lose the last letters; Rec: no, leave it until a notebook gets that big (65%); app.js paintNotes / saveNotes
  - A (Ricky, 2026-12-13): Only save once per minute, when the app is hidden, or when the tab is closed.

## Watch (untested)
_none_
