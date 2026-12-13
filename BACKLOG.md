# Backlog
Either of us adds items here (bugs, ideas, questions). Newest at the top of each section. Delete an item when it's done (HISTORY.md records the change).
Format: `- [ ] (XYYMMDD) short description; where/how to reproduce`, X = who (C Claude, R Ricky), e.g. `(C261206)`.

## Bugs
- [ ] (C261212) backlog: tests/campaigns.js fails in its Supabase half ("Sam has no campaigns yet", then TypeError at campaigns.js:118) under Node 22, enc.js ("QM sees START ENCOUNTER", "players are prompted", "Ava only gets Gamma") and turns.js ("...and again (NPC is up)" and the round checks after it); all three fail the same on v7.1, so not new; run each alone in tests/

## Ideas
- [ ] (C261211, split 2026-12-12-backlog) Winded (b): while Winded every action costs +1 AP.
- [ ] (C261211, split 2026-12-12-backlog) Winded (c): while Winded an action that normally costs SP costs no SP but double its AP +1, plus the Ath/Fit/Cou check (CL SP cost x5).
- [ ] (C261204, split 2026-12-11-backlog, split 2026-12-12-backlog) SP costs (b2): the overspend check for attacks with an SP cost (the attack card still refuses with "Not enough SP"); same check as (b1), built on Nightly-backlog.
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
- [x] (C261212) backlog: tests/README.md says the tests need Node 22+ (npx node@22); docs only
- [x] (C261212) backlog: run-all.js runs test files in parallel (--jobs N), in its own Node, and takes file names; tests/run-all.js

## Nightly Sweep Questions
- [ ] (C261212) backlog: Efficiency: install Node 22 on the server (the tests' jsdom/undici need it; Node 20 crashes every browser test); the tests/README.md note is built on Nightly-backlog, the server install and Tavern-Manager SERVER.md are outside this repo, so a sweep can't build them; Q: make it?; Rec: yes (90%); Tavern-Manager SERVER.md; asked 2026-12-12
  - A (Ricky, 2026-12-12): yes
- [ ] (C261212) perf-etc: The campaign roster is rebuilt in full 3 times on opening a campaign and on every 15-second check even when nothing changed; Q: skip the redraw when nothing changed (saves 2 of 3 rebuilds on opening and most idle ones, tens of ms each on a phone; the 10-second initiative wait and change highlight must still redraw)?; Rec: yes, on a backlog night with a test (60%); app.js refreshCampaigns / renderCampaignChars
  - A (Ricky, 2026-12-12): yes, on a backlog night with a test
- [ ] (C261212) perf-etc: Efficiency: a failing test that an earlier sweep's report tonight already showed fails the same on the previous build need not be re-run there; Q: make it?; Rec: yes (65%); SWEEPS.md, Testing rules
  - A (Ricky, 2026-12-12): yes
- [ ] (C261212) docs: [fact] HANDOFF.md misses versions 7.3 and 8: Done, add "Version 8 published 2026-12-12 (cache `bloodsoup-v68`): the service worker revalidates with the server so Safari shows new deploys." and "Version 7.3 published 2026-12-12 (cache `bloodsoup-v67`): `Nightly-backlog` and `Nightly-perf-etc` merged; `campaigns.sql` must be re-run (SP back to full at encounter end)."; Next steps 1 and 2 -> "1. Ricky: re-run `supabase/campaigns.sql` in the Supabase SQL editor (7.3). 2. Next publish is version 9, cache `bloodsoup-v69` (or 8.1 if a `Nightly-*` merge goes to `main` first)." and drop step 3; In progress, drop "the app-vs-rules mismatch (Bugs) and"; update "Last updated"; Q: make it?; Rec: yes (90%); HANDOFF.md, Done, In progress, Next steps

## Watch (untested)
_none_
