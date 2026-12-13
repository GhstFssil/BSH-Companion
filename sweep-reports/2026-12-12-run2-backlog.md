# Backlog sweep, 2026-12-12 run 2

Setup: merged origin/main and origin/Nightly-perf-etc into Nightly-backlog cleanly. System Node is v20; tests ran with the Node 22 left in /tmp/node22path by run 1 (npx node@22).

## Share
Answered questions first, top to bottom: two Efficiency answers (Ricky: yes) built, which makes two items. The roster-redraw answer and the SWEEPS.md efficiency answer are left for the next night.

## Built
1. **Node 22 note** (Efficiency, answered yes): tests/README.md Setup says the tests need Node 22+ (jsdom's undici crashes on Node 20) and how to run them with `npx -y node@22`. Docs only, no tests. Installing Node 22 on the server and noting it in Tavern-Manager's SERVER.md are outside this repo, so not built; the entry stays in BACKLOG.md for that part.
2. **Parallel run-all.js** (Efficiency, answered yes): test files run N at a time (default CPU count, 2 to 4; `--jobs N`), each in the same Node as run-all.js (`process.execPath`, so running it under Node 22 runs the files under Node 22 too), with the same 180 s per-file timeout. File names on the command line run only those. README Run section updated. Checked with `run-all.js --jobs 3 sql.mjs roster.js combo.js nosuch.js`: three ok (449, 134, 37 passed), the missing file reported FAIL, exit code 1, 21 s. The whole suite was not run (test budget).

## BACKLOG.md on main
- Parallel run-all entry: removed from Questions, parked under "Built on Nightly-backlog".
- Node 22 entry: rewritten to the part left (server install, Tavern-Manager SERVER.md), README part parked under "Built on Nightly-backlog".
- No new questions. The open bug (campaigns/enc/turns Supabase halves) was not looked at.

## Left for Ricky
Nothing new.

## Time and efficiency
1 min, efficiency 90. Biggest waste: one `git add -p` that staged both README hunks into the first commit (harmless).
Improvements: none worth proposing beyond the open Node 22 server entry.
