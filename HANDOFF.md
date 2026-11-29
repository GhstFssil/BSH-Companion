# Handoff
Last updated 2026-11-28 22:20 (two backlog fixes on `next`, not published). Overwrite each time; keep under 40 lines. Change record: HISTORY.md (don't read unless asked).

## Goal
BLOODSOUP HELL Companion: one PWA for Ricky's homemade tabletop RPG, with Supabase accounts, campaigns, encounters and NPCs.

## Done
- Version 4 published 2026-11-23 (cache `bloodsoup-v60`) = Releases 4 and 5 (see README). Needed a `campaigns.sql` re-run.
- On `next` 2026-11-28 (unpublished, no database change):
  - Compendium items have no quantity: no Qty box or -1/+1 in a compendium; FROM COMPENDIUM and the campaign GIVE ITEM start at 1. Old `qty` values in compendium data are ignored, not deleted.
  - Weapon Size/Style is a dropdown (`sizeSelect`, `W_COMBOS` in app.js) on sheets and the QM give form. `setSizeStyle` keeps `weaponProps.size` (combined, title case) plus `sizeClass` and `style`; `fixWeapon` converts old typed values, unmatched text stays, labelled "(old)".
  - Tests: weapon.js (+4 cases), compendium.js, imp3.js, imp7.js updated. Full suite passes except the known compendium.js "gift carries the compendium link" supabase flake (passes on rerun).

## In progress
- Nothing mid-flight.

## Decisions
- Ricky (2026-11-28): do only the two quick fixes now; ability automation, magic items and wound conditions wait for a later date.
- Ricky (2026-11-23 and earlier): see README release sections; unreviewed assumptions for Releases 4 and 5 still stand (Undo restores whole snapshots, QM column needs 1000px+, floor/ceiling on totals, etc.).

## Next steps
1. Publish when Ricky says so: merge `main` into `next`, bump to version 5 (`APP_VERSION`, cache `bloodsoup-v61`), push `next` to `main`. No `campaigns.sql` re-run needed for these changes.
2. Magic items track needs Ricky's numbers first: attunement time, how charges recover, any attunement cap.

## Gotchas
- `waitFor` in tests/h.js does not await async predicates (a Promise counts as true): use an `until` helper for server checks.
- Under jsdom `FX_DELAY` is 0, so roster values change at once in tests.
- Weapon attacks in tests need the weapon in a hand (`eqR: true`). The Size/Style control is a `select`, not a text box.
- After editing `USER_GUIDE.md`, rebuild `guide.js` (`python3 tools/build_guide.py`).
- Late SQL test blocks must use `kim`/`sam`/`ava` (ricky's account is gone by then). Don't bump `seq` on undo: it marks turn starts.
