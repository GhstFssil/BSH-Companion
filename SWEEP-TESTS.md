# Nightly sweep: the test suite

Tag `tests`, branch `Nightly-tests`, one test area per night, at most the `edits:tests` dial of tests changed. It is not scheduled on its own: a backlog night that finds nothing left to build becomes a test sweep night (SWEEP-BACKLOG.md, "When there is nothing to build"). Every such night this sweep checks one area's tests for failing, flaky, stale and unclear ones, makes slow ones faster with the same checks, and writes tests for features in that area with no test. It changes only `tests/` (and `tests/README.md`), never the app, the rulebook or the SQL. The shared rules are in `SWEEPS.md`: read it first, then this file (its "Take tonight's share" step: the state file's "Next area"). Together with CLAUDE.md they are the whole job.

Never change features, rules maths, looks or design: anything like that goes to Ricky (SWEEPS.md, For Ricky).

## State
`sweep-reports/STATE-tests.md` holds `Next area: combat` (the starting value) and "Tests added by nights". Areas, in order, by file in `tests/` (grouped from the file names and `tests/README.md`; the first night that reviews an area moves a file that sits better elsewhere, in this file's copy in the report and in `tests/README.md`'s "Areas" note):
1. combat: `combat2.js`, `combo.js`, `wa.js`, `weapon.js`, `loadatk.js`, `spend.js`, `death.js`, `adv.js`
2. encounters: `enc.js`, `turns.js`, `events.js`, `et.js`, `et2.js`, `recover.js`
3. characters: `chars.js`, `roster.js`, `ibuffs.js`, `bleed.js`, `tokens.js`, `magic.js`, `gifts.js` (slow)
4. NPCs and compendium: `npcmgr.js`, `mknpc.js`, `npcsheet.js`, `compendium.js`, `batch4.js`, `spawn.js` (slow)
5. campaigns and accounts: `campaigns.js`, `auth.js`, `wipe.js`, `notes.js`, `maps.js`, `sb.js`
6. import, export and releases: `imp3.js`, `imp7.js`, `compare.js`, `port.js`, `release4.js`, `release5.js`
7. guide and rules: `guideui.js`, `rulesui.js`
8. SQL: `sql.mjs` (and `mock.js` kept in step with it)

After SQL comes combat. A test file not in the list goes in the area it fits and is added here at the next interactive session (write it in the report).

**Nightly cap: the `edits:tests` dial (SWEEPS.md, Dials).** Each test added, edited (a fix, an update, a rename, a speed-up) or deleted counts as one (a check added to an existing file counts as one), up to the cap a night across steps 2 to 5, in this order: stale updates and flaky fixes, then missing tests, then unclear and slow ones. Work past the cap goes in the report only; the area comes round again in eight test nights. A regression is never touched, so it never counts.

## The work
1. **Run the area.** Each file in it alone, from `tests/`, three times: `timeout 180 node <file> | grep -E "FAIL|^ALL"` (the slow files once). Keep the times for the report.
2. **Failing, flaky and stale tests** (SWEEPS.md, Testing rules: a failing file is re-run alone twice, then run on the previous build):
   - Fails only on the current build: a regression. Leave the app and the test alone; it goes first in the report, the message and "For Ricky".
   - Flaky, or stale with no change of behaviour: one fix attempt (wait for the state with `waitFor`, not a longer `wait`; seed or fix the dice where the test allows it). If that fails, leave it, and add `- [ ] (CYYMMDD) tests: Flaky test: <file>, <check>` to "## Bugs" in BACKLOG.md ("For Ricky").
   - Stale because behaviour changed on purpose (HISTORY.md or the rulebook says so; search them for the feature, don't read them whole): update the test to the new behaviour, on both backends.
3. **Unclear tests**: no line 1 saying what the file proves (most files start with their `require`: add a `//` line above it), checks without a readable message, unexplained numbers, a plain sleep where a `waitFor` would do, writing outside /tmp. Fix them. A rename uses `git mv` and fixes everything that names the old file (`run-all.js`'s lists, `tests/README.md`, state files).
4. **Slow tests** (the slowest few files in the area, and any over 2 minutes): look for fixed waits, repeated boots that could be shared, more scenarios than the check needs. Speed one up only if every check still runs with the same values on both backends; record before and after times (3 runs each). Never loosen, drop or merge away a check.
5. **Missing tests**: list the area's features (ARCHITECTURE.md's "Rules as implemented" and file notes, USER_GUIDE.md, the app's section comments) that no test in the area covers. Write tests for as many as the night's cap leaves room for, each on both backends where the feature runs on both, each passing 3 runs out of 3. A missing test that would need a change to the app, or that can't pass 3 out of 3 in one attempt, is not written. One that would show the app breaking the rulebook is a possible bug: don't commit it; it goes to "For Ricky" as a question. The rest go in the report as `Missing test: <feature>, what it would check`.

After any change, run each test you changed 3 times (a combine: the new test; a deletion: nothing). Don't run the area or the whole suite again: commit when those pass. Map every new file in `tests/README.md`.

## Economy
Read the area for economy as much as for failures: each test's run time, and the tokens a night spends reading it, are a cost. Economy changes come after the slow ones in the nightly cap.
- **Combine**: two tests that check the same code and usually run together (the same area, the same setup) become one when that saves time (one boot, page load or build instead of two) and keeps every check, with the same values and thresholds. Record before and after times (3 runs each). A combine counts as one test changed.
- **Stale**: a test, fixture or helper nothing runs or names (grep the tests, the runner, the docs and the state files) is deleted (one test changed); one you are not sure of goes in the report.
- **Wording**: a check message, comment or first line that would say the same in fewer, plainer words gets them. Never change what a check checks.
- **Docs**: two docs that point back and forth for the same thing, or a doc line that would be simpler with the same result, are not edited here (docs other than the tests' own README belong to `main`): write each as a question for Ricky with a Rec (combine into which file, or the simpler text).

## BACKLOG.md on `main`
Only in the "For Ricky" commit (SWEEPS.md): questions, regressions and flaky tests it could not fix, under "## Bugs" or "## Nightly Sweep Questions". The branch never edits BACKLOG.md.

## The message
Name the sweep "the test suite", and give the area, the pass / flaky / failing counts before and after, the total time before and after (and what economy saved), and the tests changed (one line each).
