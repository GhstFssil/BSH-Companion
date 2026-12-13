# Nightly 2026-12-12 run 2, perf-etc

**Share:** slice 2, `app.js` lines 1063 to 2084 of 4970 (`giveEtCard` through `encounterCheck`): ET and damage cards, skill checks, rest, the action list, attacks, Block/Parry (`defendCheck`), Combo Attacks (`comboLeaderCheck`), initiative and the encounter prompt (`encounterCheck`, `showEncModal`).

## Setup
- Merged `origin/main` and `origin/Nightly-backlog` into `Nightly-perf-etc` cleanly.
- Server Node is v20; tests ran with the Node 22 from run 1 (`/tmp/node22path`, an npx node@22).

## Hot paths looked at
All four checks run on every 5 s campaign poll: `attackWatchTick`, `defendCheck`, `comboLeaderCheck`, `encounterCheck`. With no attack or new encounter they only scan `state.campaigns` (no requests, no DOM). Fine.

## Built
- **Encounter prompt fetched my characters twice.** `encounterCheck` calls `refreshChars()` (needed for its "QM with no characters" check), then `showEncModal` called it again at once. `showEncModal(g, fresh)` now skips the refresh when the caller just did it; the INITIATIVE button still refreshes.
  - Measured (Supabase mock, player with 20 characters on My Characters, encounter started, one poll): GET characters 4 -> 3, all requests 9 -> 8, list nodes redrawn 80 -> 60, prompt shows the same 20 rows, no script errors. Script: /tmp/perfm/enc-start.js (not committed).
  - Same output: the two refreshes were back to back with only synchronous checks between them.
  - Tests: `enc.js` ALL 116 PASSED (both backends; the 3 Supabase failures run 1 saw are gone), `turns.js` ALL 66 PASSED.

## Measured, not changed
- `defendCheck`: a QM whose attack target is not in the campaign's visible rows would call `listCampaignCharacters` every 5 s until the attack ends. Rare edge (target deleted mid-attack); not worth a question.
- `SA_IX`, `canBlock`: tiny per-call lookups, only on taps. Nothing to gain.

## Economy
Nothing unused found in the slice (functions grepped by name as read). No doc change.

## For Ricky
Nothing new. Improvements: none worth proposing (the Node 22 install is already answered).

## Time
2 min, efficiency 88. Biggest waste: the first function-list grep stopped short of the slice end, so a second grep was needed.
