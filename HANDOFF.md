# Handoff
Last updated 2026-12-04 23:05. Overwrite each time; keep under 40 lines. Change record: HISTORY.md (don't read unless asked).

## Goal
BLOODSOUP HELL Companion: one PWA for Ricky's homemade tabletop RPG, with Supabase accounts, campaigns, encounters and NPCs. Hosted on GitHub Pages from `main` (https://bsh-companion.theunassumingtavern.dev); Netlify is no longer used.

## Done
- Version 5 is live (published 2026-12-01, cache `bloodsoup-v61`; no database change).
- 2026-12-04 on `next` (not published): rulebook is now 0.3.1. Ricky's first batch of clarifications from a full rulebook review: D12 attacks; death at 0 HP; Parry/Block = 2 AP + CR roll; Dodge readied-only, used as a Reaction; Injury Tokens -> Wound Tokens; WT skill penalties -3/-5/-7; Exhaustion at 75/50/25/0% EP; SP overspend check for any amount; Winded clarified; Assist needs Focus only; "meets it, beats it" everywhere; 0 to -9 damage = 1 HP; Challenge Rating -> Challenge Level (CL), DC -> CL (CR now only = Coverage Rating); Combo Leader attacks as a Reaction; leftovers from another system removed (WP sleep, SuP, HuP/ThP, Stability Score, Charisma, "Sustenance"); WC added to the stat list; Key Rune, World Rivers, Parry. Also: Advantage dice now generic ("e.g. 2D12 for an Attack roll"), since Block rolls the CR die.
- 2026-12-04 batch 2 (items 18-29, still 0.3.1): Pike 6 / Crossbow 12; Talents start at 10, no hard limits; AvP, ExP and Level removed; talent step is 4 rounds total; rotation loops; ties broken randomly; Class is a tracker only; weapon training removed; Weapon Attack cost = the weapon's Cost; ranges in meters (0 = own square, 1 = adjacent), Unarmed range 0-1; bows/crossbow out-of-range = half the minimum to double the maximum; spellbook equip + open = 3 AP, magic fuel is metered stats, attunement time set by the item.
- Batch 3 (still 0.3.1): Commoner = Talents total 90 or lower; "see below" dropped; base stat = aggregate from Talents, Skills and Totem before bonuses, a bonus adds to it; weights in lbs; armor = worn item giving an AC bonus; shields have a CR, worn or held; drawing/swapping a weapon is 2 AP; Salves are healing items (none written yet; many will mitigate Bleeding); Respite no longer needs training.
- Batch 4 (still 0.3.1): critical hit threshold defined (DA+10; Keen makes it +7); Lazy doubles standard rest benefits (rolled values: double constants and dice); Always So Defensive = effects controlled by another character or mob; Indecisive/Highly Capable reroll themselves; tokens spent by Meat Matron / Forgotten But Not Gone give no bonus; Totem Bonus includes inherited Totem Bonuses; Rolling in Their Graves uses come from dead players. Then: Defender D10 keeps the natural max/min rule (a deliberate trade-off); No Sell = Reaction, 0 AP, after damage roll; Bat Out of Hell = +4 SP on top of the move; Survivor heal = Action, 1 AP + 3 ET, 25% of max HP, repeatable.
- Batch 5 (still 0.3.1): ET-raised max counts for +5; rounding = nearest, halves away from zero (as engine.js ROUND); % cuts stack by multiplying; Contested Check defined; skill abbreviations = first 3 letters; ET rewards split evenly, rounded up; move "speed"/"max distance" = RD; Focus break CL uses "or"; no-hesitation AP is QM judgement; Combo check uses the table CL columns, Finisher-only hit = no bonus; crits double before AC and before combo sums; camp setup removed; SP refills when an encounter ends.
- Batch 6 (still 0.3.1): Ambusher is now an initiative-reroll Reaction (1 AP, round 1); general rule: a condition imposed "for the duration" ignores the auto-end after failed saves, but a successful save still ends it; damage types listed, Psychic added (no Wound Tokens, no Bodily table column).
- `rules.js` is now edited by hand (it is the source; no .odt in the repo). tests/rulesui.js title updated. Full suite passed 2026-12-04.

## In progress
- Rulebook review: Ricky is sending clarifications in batches. Items 1-51 done except: Jump action and Swim/Climb move actions (Claude proposed drafts 2026-12-04, awaiting Ricky), Unconscious (Exhaustion 4) still undefined. Review then complete of the review.

## Decisions
- Ricky (2026-11-29): ability automation, magic items and wound conditions are off the backlog; he'll bring them back later.
- Ricky (2026-11-23 and earlier): see README release sections; unreviewed assumptions for Releases 4 and 5 still stand.
- Batch 1 left two effects thin: Kidney Damage is now "No effect." and Lingering Sickness is vomiting only (their leftover stats were removed).

## Next steps
1. Apply Ricky's next batch of rule clarifications to `rules.js` (bump to 0.3.2 only if he says).
2. App code doesn't match 0.3.1 yet (see BACKLOG Bugs); only when asked.
3. Next publish is version 6, cache `bloodsoup-v62`.

## Gotchas
- Edit `rules.js` with a script that json-decodes the `html` string, replaces exact text, and re-encodes with `json.dumps(ensure_ascii=True)` (that round-trips the original byte for byte).
- `waitFor` in tests/h.js does not await async predicates (a Promise counts as true): use an `until` helper for server checks.
- Under jsdom `FX_DELAY` is 0, so roster values change at once in tests.
- Weapon attacks in tests need the weapon in a hand (`eqR: true`). The Size/Style control is a `select`, not a text box.
- After editing `USER_GUIDE.md`, rebuild `guide.js` (`python3 tools/build_guide.py`).
- Late SQL test blocks must use `kim`/`sam`/`ava` (ricky's account is gone by then). Don't bump `seq` on undo: it marks turn starts.
