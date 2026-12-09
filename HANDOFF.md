# Handoff
Last updated 2026-12-08 18:35 (Tavern server lock: phase A6 of Part A, waiting on Ricky; A4 work unpublished on next). Overwrite each time; keep under 40 lines. Change record: HISTORY.md (don't read unless asked).
Task: Tavern server | started 2026-12-08 12:52 | Part A, phase A6 of A1-A6 | plan: Tavern-Manager BACKLOG.md, Task: Tavern server

## Goal
BLOODSOUP HELL Companion: one PWA for Ricky's homemade tabletop RPG, with Supabase accounts, campaigns, encounters and NPCs. Hosted on GitHub Pages from `main` (https://bsh-companion.theunassumingtavern.dev).

## Done
- Version 6.1 published 2026-12-08 (cache `bloodsoup-v63`): `Nightly-backlog` merged (nights 12-05 to 12-08; incl. d12 initiative per 0.3.1 in `campaigns.sql`). Ricky must re-run `campaigns.sql`.
- Version 6 published 2026-12-04 (cache `bloodsoup-v62`; no database change, `campaigns.sql` need not be re-run). Only the rulebook changed.
- Rulebook 0.3.1: Ricky's full review is done (items 1-51 plus follow-ups). Highlights: D12 attacks; death at 0 HP; Parry/Block = 2 AP + CR roll; Wound Tokens with -3/-5/-7; Exhaustion at 75/50/25/0% EP; Winded; "meets it, beats it"; Challenge Level (CL) vs Coverage Rating (CR); base stats and bonuses; rounding (nearest, halves away from zero) and multiplying % stacks; crits double before AC; ranges in meters; Swim/Climb/Jump; Unconscious; Psychic damage type; "for the duration" save rule; leftovers from another system removed (AvP, ExP, Level, training, camp, WP, SuP, HuP/ThP, Stability, Charisma).
- `rules.js` is the rulebook source now (no .odt): edit it by hand.
- Nightly backlog sweep running nightly since 2026-12-05 (SWEEPS.md, SWEEP-BACKLOG.md); its work waits on `Nightly-backlog`. BACKLOG entries use the `(XYYMMDD)` code (2026-12-06, Ricky).
- 2026-12-07: CLAUDE.md docs rules (Ricky, docs benchmark): the two task bullets merged into one; HANDOFF no longer counts BACKLOG entries; "Last updated" gives the Chicago date and time; rule limit 25 +/- 3 (22 to 28).

## In progress
- Tavern server A4 (unpublished, on `next`): "Tavern account" wording on log-in, create-account and forgot-password screens and in USER_GUIDE.md (guide.js rebuilt). Publishes at A6.
- BACKLOG.md holds the app-vs-rules mismatch (Bugs) and the mechanics-automation ideas list from the review (Ideas).

## Decisions
- Ricky (2026-12-04): Jump/Swim/Climb/Unconscious wording is Claude's draft, accepted "as a starting place".
- Ricky (2026-11-29): ability automation, magic items and wound conditions are parked (the last Claude Ideas entry lists them).
- Kidney Damage is "No effect." and Lingering Sickness is vomiting only, after their leftover stats were removed.

## Next steps
1. Ricky picks which BACKLOG items to build; the Bugs entry (app math vs 0.3.1) is the obvious first.
2. Next publish is version 7, cache `bloodsoup-v64` (or 6.2 if a `Nightly-backlog` merge goes to `main` first).
3. Ricky: re-run `supabase/campaigns.sql` in the Supabase SQL editor (d12 initiative check).

## Gotchas
- Edit `rules.js` with a script that json-decodes the `html` string, replaces exact text (assert each match count), and re-encodes with `json.dumps(ensure_ascii=True)`. Watch for inline tags (`<em>`) inside sentences. tests/rulesui.js checks the title.
- `waitFor` in tests/h.js does not await async predicates (a Promise counts as true): use an `until` helper for server checks.
- Under jsdom `FX_DELAY` is 0, so roster values change at once in tests.
- Weapon attacks in tests need the weapon in a hand (`eqR: true`). The Size/Style control is a `select`, not a text box.
- After editing `USER_GUIDE.md`, rebuild `guide.js` (`python3 tools/build_guide.py`).
- Late SQL test blocks must use `kim`/`sam`/`ava` (ricky's account is gone by then). Don't bump `seq` on undo: it marks turn starts.
