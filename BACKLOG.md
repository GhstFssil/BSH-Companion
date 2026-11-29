# Backlog
Either of us adds items here (bugs, ideas, questions). Newest at the top of each section. Delete an item when it's done (HISTORY.md records the change).
Format: `- [ ] (who, YYYY-MM-DD) short description; where/how to reproduce`

## Release plan (agreed 2026-11-22)
- Releases 4 and 5 (mobs and sheet cleanup; running the table): published together as version 4 on 2026-11-23.

## Bugs
_none logged yet_

## Ideas
- [ ] Remove item qty from the compendium.
- [ ] Weapon size/style should track values. Instead of free input, a dropdown list of all combinations of size (light, balanced, heavy) and style (melee, mid-range, and projectile). They're listed as one string of characters, but each property is tracked separately; e.g. a weapon listed as "balanced mid-range" has both the balanced and mid-range properties. Use title capitalization.

## Watch (untested)
- [ ] (Claude, 2026-11-23) Version 4 layout (item row with Qty at the right, Charges/REMOVE inside the item, drop Carried row, SAVE/EDIT buttons, labelled attack Cost) is tested in jsdom only, not seen in a real browser; check on a phone.
- [ ] (Claude, 2026-11-23) Version 4's QM column, UNDO button, roll result box and value flashes are tested in jsdom only, not seen in a real browser.
- [ ] (Claude, 2026-11-23) Undo restores whole snapshots: anything else that happened to those characters in between is undone too, and ammo spent by Load is not given back.
