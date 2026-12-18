# Handoff
Last updated 2026-12-18 09:22 (version 8.7 published with the Publish button).

## Goal
BLOODSOUP HELL Companion: one PWA for Ricky's homemade tabletop RPG, with Supabase accounts, campaigns, encounters and NPCs. Served from `main` by the home server through the Cloudflare Tunnel (https://bsh-companion.theunassumingtavern.dev).

## Done
- Versions 8.4 to 8.7 published 2026-12-15 to 2026-12-18 with the Publish button (8.4 on 2026-12-15 11:36; cache `bloodsoup-v74` since). Version 8.3 published 2026-12-13 (cache `bloodsoup-v70`) and 8.1 2026-12-12: `Nightly-backlog` and `Nightly-perf-etc` merged. Version 8 published 2026-12-12 (cache `bloodsoup-v68`): the service worker revalidates with the server so Safari shows new deploys. Version 7.3 published 2026-12-12 (cache `bloodsoup-v67`): `Nightly-backlog` and `Nightly-perf-etc` merged; `campaigns.sql` must be re-run (SP back to full at encounter end). 2026-12-14 (Ricky): every sweep but the backlog tags its BACKLOG.md entries and completes its own and assigned ones first (SWEEPS.md, Your own entries first). 2026-12-16 (Ricky): when the backlog sweep has no unassigned or own entry to build, it takes the other sweeps' tasks before turning to tests (SWEEP-BACKLOG.md). Latest publish (Publish button): 2026-12-18 09:11, version 8.7 (next, Nightly-backlog, Nightly-perf-etc; cache bloodsoup-v74).
- Version 7 published 2026-12-08 (cache `bloodsoup-v64`): Tavern server A4, "Tavern account" wording on log-in, create-account and forgot-password screens and in the guide; README note. BSH's project is now the Tavern project (Ricky ran `tavern-account.sql` and Lifebrained's tables there). No BSH database change: `campaigns.sql` need not be re-run for this.
- Version 6.1 published 2026-12-08 (cache `bloodsoup-v63`): `Nightly-backlog` merged (nights 12-05 to 12-08; incl. d12 initiative per 0.3.1 in `campaigns.sql`). Ricky must re-run `campaigns.sql`.
- Version 6 published 2026-12-04 (cache `bloodsoup-v62`; no database change, `campaigns.sql` need not be re-run). Only the rulebook changed.
- Rulebook 0.3.1: Ricky's full review is done (items 1-51 plus follow-ups). Highlights: D12 attacks; death at 0 HP; Parry/Block = 2 AP + CR roll; Wound Tokens with -3/-5/-7; Exhaustion at 75/50/25/0% EP; Winded; "meets it, beats it"; Challenge Level (CL) vs Coverage Rating (CR); base stats and bonuses; rounding (nearest, halves away from zero) and multiplying % stacks; crits double before AC; ranges in meters; Swim/Climb/Jump; Unconscious; Psychic damage type; "for the duration" save rule; leftovers from another system removed (AvP, ExP, Level, training, camp, WP, SuP, HuP/ThP, Stability, Charisma).
- `rules.js` is the rulebook source now (no .odt): edit it by hand.
- Nightly backlog sweep running nightly since 2026-12-05 (SWEEPS.md, SWEEP-BACKLOG.md); its work waits on `Nightly-backlog`. BACKLOG entries use the `(XYYMMDD)` code (2026-12-06, Ricky).
- 2026-12-07: CLAUDE.md docs rules (Ricky, docs benchmark): the two task bullets merged into one; HANDOFF no longer counts BACKLOG entries; "Last updated" gives the Chicago date and time; rule limit 25 +/- 3 (22 to 28).

## In progress
- Tavern server: Part A done 2026-12-08 (Ricky: data check good); Part B (home server) is tracked in Tavern-Manager.
- BACKLOG.md holds the mechanics-automation ideas list from the review (Ideas).

## Decisions
- Ricky (2026-12-13): items that need a session are parked until Friday 2026-12-18 (Tavern-Manager's BACKLOG.md, Parked).
- Ricky (2026-12-11): a backlog night with nothing left to build becomes a test sweep night (`SWEEP-TESTS.md`). Every question for Ricky in BACKLOG.md gives `Rec: <answer> (NN%)`; the backlog sweep notes each date it asks one, and after two asks a Rec of 80%+ is taken as the answer and built. A nightly performance & etc. sweep (`SWEEP-PERF-ETC.md`, `Nightly-perf-etc`) measures the code and reads the files no other sweep reads; test sweeps read for economy (combine tests, stale files, simpler wording). Ricky (2026-12-11): every sweep reports its run time and a 1-100 efficiency score and proposes one or two efficiency changes as BACKLOG questions; sweeps ask nothing in the session: questions go to BACKLOG.md "## Nightly Sweep Questions", answered on the Tavern landing's Nightly Sweep Questions page (SWEEPS.md, Time and efficiency; Answers from Ricky). Ricky (2026-12-11): branch sweeps' HISTORY.md lines give their minutes and efficiency too; the docs benchmark scores every sweep's efficiency (minutes, own score, what it did) in DOCS-SCORECARD.md, Sweep efficiency, with each sweep's average and trend.
- Ricky (2026-12-04): Jump/Swim/Climb/Unconscious wording is Claude's draft, accepted "as a starting place".
- Ricky (2026-11-29): ability automation, magic items and wound conditions are parked (the last Claude Ideas entry lists them).
- Kidney Damage is "No effect." and Lingering Sickness is vomiting only, after their leftover stats were removed.
- Ricky (2026-12-08): PROJECT-TASKS.md and the task lock removed in all four repos: scheduled sessions can't get the repos attached, so chained phase sessions don't work.

## Next steps
1. Ricky: re-run `supabase/campaigns.sql` in the Supabase SQL editor (7.3).
2. Next whole publish is version 9, cache `bloodsoup-v75` (a `Nightly-*` merge to `main` alone adds one decimal).

## Gotchas
- The server has Node 22 and Python `markdown` (2026-12-15), so tests and `build_guide.py` run directly. `roster.js` fails since v8.4 (BACKLOG, Bugs). Edit `rules.js` with a script that json-decodes the `html` string, replaces exact text (assert each match count), and re-encodes with `json.dumps(ensure_ascii=True)`. Watch for inline tags (`<em>`) inside sentences. tests/rulesui.js checks the title.
- `waitFor` in tests/h.js does not await async predicates (a Promise counts as true): use an `until` helper for server checks.
- Under jsdom `FX_DELAY` is 0, so roster values change at once in tests.
- Weapon attacks in tests need the weapon in a hand (`eqR: true`). The Size/Style control is a `select`, not a text box.
- After editing `USER_GUIDE.md`, rebuild `guide.js` (`python3 tools/build_guide.py`).
- Late SQL test blocks must use `kim`/`sam`/`ava` (ricky's account is gone by then). Don't bump `seq` on undo: it marks turn starts.
