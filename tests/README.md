# Tests

Plain Node scripts, no test framework. Each prints `PASS`/`FAIL` lines and a final `ALL n PASSED`.

## Setup
```
cd tests && npm install      # jsdom and @electric-sql/pglite
```
Needs Node 22 or newer: jsdom's undici crashes every browser test on Node 20. Where the system Node is older, run with `npx -y node@22 run-all.js` (or that Node's path).

## Run
- Everything (except the two slow files): `node run-all.js`. Add `--slow` to include them. Files run a few at a time (the CPU count, 2 to 4); `--jobs N` sets it. Name files to run only those: `node run-all.js sql.mjs roster.js`. The test files run in the same Node as `run-all.js`.
- One file: `node roster.js | grep -E "FAIL|^ALL"` (use `timeout 115` if your shell limits commands to ~2 minutes).

## How they work
- `h.js`: a jsdom harness that boots the real `index.html` and `app.js` against either the local backend or a mock Supabase. Helpers: `boot`, `api`, `checker`, `wait`, `waitFor`.
- `mock.js`: a mock Supabase (REST + RPC) that mirrors `supabase/campaigns.sql` behaviour. **When an RPC changes in `campaigns.sql`, update `mock.js` and the local backend in `backend.js` to match.**
- `sql.mjs`: runs `supabase/schema.sql` and `supabase/campaigns.sql` (twice, to prove idempotence) in PGlite and exercises the RPCs and RLS as different users.
- Most UI tests run each scenario twice: local backend, then Supabase mock. Fixtures for the import tests are in `fixtures/`.

## Notes
- `requests.js`: dev requests' data layer (send, list, delete, a dev marking) on both backends, and the REQUESTS page (send, list, delete your own).
- `perf.js`: not a test (run-all.js skips it): a QM and a player on the mock with N characters, counting requests and page nodes; for measuring (see its first lines).
- `bleed.js`: Bleed/Wound Token maths (`BSH.TOKENS`). `batch4.js`: custom actions, mobs and bosses, the codex, token tags, the BLEEDING button and rest cooldowns, on both backends.
- Keep EP full unless a test is about Exhaustion: a low EP is Exhaustion, which cuts max HP (HP lost that way never goes below 1).
- `gifts.js` and `spawn.js` take about 100 s each and can time out.
- `et2.js` uses real dice and is occasionally flaky. Rerun before assuming a regression.
- Last full run: 2026-12-01, before version 5, every file passed. Counts from the 2026-11-20 run: sql 355, combat2 94, roster 116, campaigns 266, enc 114, and the rest). The only slow-to-pass issue seen was combat2 racing the 5 s poll once; fixed by refreshing devices after changing AP.
- `compendium.js`: compendiums end to end (editor, mob ranges and drops, export/import, campaign compendium for QMs, ADD MOBS numbering, GIVE ITEM, co-QM read only, UPDATE FROM COMPENDIUM, FROM COMPENDIUM on sheets) on both backends.
- `release5.js`: Release 5 (shipped in version 4) on both backends: the QM tools column, the QM changing a player's HP / EP and DMG/HEAL, UNDO of a spend and of a finished attack (two deep, gone after END TURN), the QM's END TURN for an NPC, the roll result box.
- `release4.js`: Release 4 (version 4) on both backends: MAKE MOBS via the compendium, Talent level floor/ceiling, random looks, carried / equipped / loot drops, whole-number mob stats, no tokens or money on mobs, mobs off My Characters and deleted on removal, SAVE / EDIT locks (items, abilities, attacks, custom actions, compendium mobs), the attack Cost label.
- Areas: `combat2.js` crits and Combo Attacks, `wa.js` weapon attacks and defending, `loadatk.js` attack lists, held weapons, the Load action and QM item changes, `npcmgr.js` / `mknpc.js` NPC owner features, `enc.js` / `turns.js` encounters, `combo.js` the combo engine alone.
