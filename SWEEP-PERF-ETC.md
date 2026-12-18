# Nightly sweep: performance & etc.

Tag `perf-etc`, branch `Nightly-perf-etc`, 11 slices, one a night (modeled on Poly Runner's performance sweep). Slices 1 to 10 measure the app's code and SQL for wasted work and make it lighter only where the output is provably the same; slice 11 ("etc.") reads the files no other sweep reads. Every slice is read for economy as much as for speed. The shared rules are in `SWEEPS.md`: read it first, then this file. Together with CLAUDE.md they are the whole job.

Never change features, the rulebook (`rules.js`) or the rules maths, looks or design: anything like that goes to Ricky (SWEEPS.md, For Ricky).

## State
`sweep-reports/STATE-perf-etc.md` holds `Next slice: 1` (the starting value) and "Tests added by nights". Close the night by moving it on by one; after 11 comes 1.

## Slices
Count lines tonight (`wc -l`); a slice by line range starts and ends on whole functions.
- 1 to 5. `app.js`, in five equal line ranges.
- 6 and 7. `backend.js`, in two halves (both backends: compare each function with its twin).
- 8. `engine.js`, `spawndata.js`, `index.html`, `sw.js`.
- 9 and 10. `supabase/campaigns.sql`, in two halves (10 adds `schema.sql` and `username-login.sql`).
- 11. etc.: `tools/` (`build_guide.py`, `build_artifact.py`), `guide.js` (generated), `manifest.webmanifest` and the icons, `statue.png`, `config.js` (read only), `vendor/` (read only: note versions), `.github/workflows/` (until B5 retires them: read only), and `tests/README.md`'s map against the files in `tests/`.

## The work: slices 1 to 10 (performance)
The jsdom harness (`tests/h.js`) boots the real app on either backend; measure what it can: boot time, time to draw each screen the slice touches, DOM nodes made per redraw (whole lists redrawn for one change), timers and polls (how often, and the work each tick does), requests per action against the mock Supabase (`tests/perf.js` sets up two devices and a campaign of N characters, and counts requests and page nodes per poll), localStorage reads and writes per action, repeated JSON parsing or copying, and anything that scales badly with a big campaign (many characters, mobs, items, log entries: build one in the test). For SQL (9, 10), use the PGlite setup in `tests/sql.mjs`: `EXPLAIN` the RPCs on a filled database for scans of growing tables, functions run once per row, and work repeated across calls.

Make a change only if (a) it saves a measurable amount, (b) the output is provably the same (the same screens, values, requests' results and stored data before and after, on both backends, plus the related tests, named in `Tests:`) and (c) it is small and local. Record before and after numbers in the report. A change to the SQL is a database change (SWEEPS.md, Testing rules) and needs Ricky to re-run it: never make one here; it goes to "For Ricky" with the estimated gain. A bigger idea (a restructure, or anything a player would notice) goes to "For Ricky" with the estimated gain and the risk, never into the code. Never trade away behaviour, accuracy or looks for speed.

**A slice with no hot path** (one-time setup, import and export): measure its one-time cost instead (load, parse time, memory it holds on to). If there is nothing worth measuring, say "nothing to measure" in the report and the message, and go on to economy.

## The work: slice 11 (etc.)
- Run the tools in a copy (`git worktree add /tmp/etc HEAD`): `python3 tools/build_guide.py` must make the same `guide.js` as the committed one (if not, `guide.js` is stale: rebuild it on the branch and run `tests/guideui.js`); `tools/build_artifact.py /tmp/etc/out.html` must run clean; a second run of each gives the same bytes.
- `sw.js`: every file it caches exists, and every file the app loads is cached (or knowingly not); `CACHE` follows CLAUDE.md's naming. The manifest's icons exist at the sizes it says.
- `tests/README.md`: every test file is described, nothing it names is gone.
- Edges: a tool run with no arguments, an empty or missing input file, a path with spaces.

## Economy (every slice)
Look for wasted work (a step done twice, data fetched twice, a value worked out on every call that never changes), a file or function nothing uses (grep the code, tests, docs and tools), code or wording that would say the same more simply, and two docs (or a doc and a comment) that point back and forth for the same thing. Fix only what is small, local and provably the same output, with the tests above. Removing a file, and any doc change on `main`, goes to Ricky with a Rec (which to delete, which doc should hold the fact, the simpler text).

## The message
Name the sweep "performance & etc.", say which slice, and give the before and after numbers for anything changed.
