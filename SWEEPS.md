# Nightly sweeps: shared rules

Each sweep takes a small, fixed share of the work every night, unattended, and stays on its own branch. Each scheduled session reads this file and its own sweep file, as cloned from `main`, before switching branches (a branch may carry older copies: ignore them). It reads no other sweep file, except where its sweep file says so (a backlog night with nothing to build reads `SWEEP-TESTS.md`).

| Sweep | Tag | Branch | Its file | Each night |
|---|---|---|---|---|
| The backlog | `backlog` | `Nightly-backlog` | `SWEEP-BACKLOG.md` | up to the `backlog` dial of BACKLOG.md items built; nothing to build: a test sweep night |
| Performance & etc. | `perf-etc` | `Nightly-perf-etc` | `SWEEP-PERF-ETC.md` | one slice (11): the code measured for wasted work, or the files no other sweep reads; economy throughout |
| The test suite | `tests` | `Nightly-tests` | `SWEEP-TESTS.md` | not scheduled: a backlog night with nothing to build becomes one; one test area, at most the `edits:tests` dial of tests changed |

## Dials
`SWEEP-DIALS.md` holds the night's numbers (Ricky sets them on the Tavern landing's Sweeps/Trends page, Dials tab): read it from `main` with this file. Where these rules or a sweep file say "the `<name>` dial", use its value there. If the file or a value is missing, say so in the report and use the starting value in brackets.
- `backlog` (2): BACKLOG.md items a backlog night builds, at most.
- `efficiency` (2): efficiency improvements each sweep proposes a night, at most (Time and efficiency).
- `questions` (5): about how many questions for Ricky each sweep writes a night. A guide, not a limit (Ricky, 2026-12-12): under it, turn into questions more of the items you would otherwise skip or leave unclear, where his answer would move them on; over it is fine when each one is needed. Never invent one to reach the number.
- `edits:<tag>` (the sweep file's own cap; `any` if it has none): changes a non-backlog sweep makes a night, at most. Each fix, speed-up, test or doc change counts as one; `any` means no cap. Work past it goes in the report only, and comes round again.

## Unattended rules
- Nobody is watching: never ask. Decide, or leave the thing alone and write the question for Ricky in BACKLOG.md (see "For Ricky"); never in the message.
- CLAUDE.md applies (it loads when the repo is registered; don't read it again), except: the session-start summary, naming files before a big read, proposing a plan and waiting for a go-ahead, and the closing reply style.
- Git identity: `git config user.email noreply@anthropic.com` and `git config user.name "BSH nightly sweep"`. Never use or write Ricky's email. Commit messages end with the attribution lines this session was given; if none were given, `Co-Authored-By: Claude <noreply@anthropic.com>`.
- Never: edit the rulebook (`rules.js`) or CLAUDE.md (except an efficiency change Ricky approved: SWEEP-BACKLOG.md, Efficiency answers); touch anything Ricky has parked (a BACKLOG entry marked "Parked by Ricky"); change looks or design beyond what an item asks; reformat or refactor beyond the item; bump `APP_VERSION` or `CACHE` (both come when Ricky merges); send a zip or publish anything; force-push, rebase or rewrite the sweep's branch (Ricky merges from it).
- On `main` a sweep only edits BACKLOG.md as its sweep file says and appends to other `.md` docs (never sweep reports or state files), then merges `main` into `next` ("For Ricky"). Everything else goes on its own branch. The branch never edits BACKLOG.md (so it never conflicts with `main`).
- Never build from a `## Task:` section of BACKLOG.md.

## Names
- Tonight: today's date in America/Chicago, `YYYY-MM-DD`. `<night>` is `YYYY-MM-DD-<tag>`, for example `2026-12-06-backlog`. Under the sweep cycle a sweep can run more than once a day, so the prompt gives each run its label, `YYYY-MM-DD HH:MM`: "tonight" and "the night" then mean that run, and `<night>` is `YYYY-MM-DD-HHMM-<tag>` (BACKLOG.md entry codes keep the date). A BACKLOG.md entry starts `(CYYMMDD) <tag>: `, tonight's date as YYMMDD, for example `(C261206) backlog: `.
- State: `sweep-reports/STATE-<tag>.md`. Report: `sweep-reports/<night>.md`. Screenshots and other files: `sweep-reports/<night>/`.

## State
`sweep-reports/STATE-<tag>.md` lives on the sweep's branch (and reaches `main` when Ricky merges it):
```
(any fields the sweep file asks for)

## Tests added by nights
- tests/<file>.js, what it checks (<night>)

## Time and efficiency by nights
- <night>: NN min, efficiency NN
```
If the branch has none yet, start with the sweep file's starting values and an empty list.

## What a night does
1. **Get the branch.** `git ls-remote origin refs/heads/Nightly-<tag>`.
   - It exists: `git fetch --depth=200 origin 'refs/heads/Nightly-*:refs/remotes/origin/Nightly-*' main:refs/remotes/origin/main`, then `git switch -c Nightly-<tag> origin/Nightly-<tag>`.
   - It doesn't exist (the first night): fetch as above, then `git switch -c Nightly-<tag> origin/main`.
   - Set the git identity (above), then take in the shared branches (CLAUDE.md, Shipping): `origin/main`, then every other `origin/Nightly-*`, never `next`. For each one, if `git merge-base --is-ancestor <it> HEAD` fails, `git merge --no-ff -m "Merge <it> into Nightly-<tag>" <it>` (message ends with the attribution lines). If git says the histories are unrelated or finds no merge base, fetch both again with `--depth=1000` and retry once. If a merge conflicts, `git merge --abort`, carry on without that one, and say so at the top of the report and the message. Never resolve a conflict.
   Then `cd tests && npm install`.
2. **Take tonight's share.** Read the state file, then pick the work as the sweep file says.
3. **Read it.** Read the code the share touches. A share is a starting point, not a fence: if it leans on code elsewhere (a helper, the other backend, the SQL), read that too.
4. **Do the work** in the sweep's own file, with the testing rules below.
5. **Close the night.** Update the state file and add any test you wrote. Write the report and tonight's HISTORY.md line (below). Commit, then push: `git -c push.negotiate=true push -u origin Nightly-<tag>`. Then "For Ricky", then the message.
6. **If a usage limit stops you**, write the step you reached in the report, update the state file, and push whatever is safe (only commits whose tests passed).

## Your own entries first
Every sweep but the backlog sweep (Ricky, 2026-12-14); the test sweep night a backlog night turns into counts as a `tests` sweep. This is Ricky asking the sweep to act on these BACKLOG.md entries.
- **Tag everything.** Every question and entry you add to a BACKLOG.md names your sweep type (your tag) right after the date code: `- [ ] (CYYMMDD) <tag>: ...`. A split or rewritten entry keeps its tag.
- **Search first.** Before looking for or doing any work of your own (tonight's share included), search BACKLOG.md on `main` (in every repo you write to) for the entries you added or that are assigned to you; Ricky or a session assigns one with the same tag, e.g. `(R261214) <tag>: ...`: `git show origin/main:BACKLOG.md | grep -nE '\([CR][0-9]{6}[^)]*\) <tag>:'`.
- **Complete them**, oldest first, then go on to the night's own work: every one that needs no decision, and every question with an answer under it (the answer is what to do). Leave open questions, entries parked or marked `Needs a session`, ticked `[x]` entries, those under a parked, future or Watch section or dated later than tonight, and any that needs a file your sweep file or "Unattended rules" keep you from changing (add `  - Left for backlog (YYYY-MM-DD): why` under it, and say so in the report; the backlog sweep takes it). An answer of no: tick the entry, add `; declined YYYY-MM-DD` and leave it, unless your sweep file says otherwise.
- **Limits.** Each one completed counts toward your `edits:<tag>` dial, under the same testing rules as your other changes.
- **Closing them** (in the commit on `main` that carries your BACKLOG.md changes): already done: remove it and say what you checked. Built on your branch: move it to "## Built on Nightly-backlog (not yet published)" (create it just above "## Nightly Sweep Questions") as `- [x] (CYYMMDD) <tag>: the item; on Nightly-<tag>`, deleted when that branch reaches `main`. Made straight on `main` (a no-branch sweep): remove it.

## Testing rules
- **Test budget** (Ricky, 2026-12-12). Testing is most of a night's usage, so a sweep runs only as much as proves its change. This overrides CLAUDE.md's Testing and every other rule here that asks for more. The tests sweep is exempt: its own file decides.
  - Only the tests that cover the change: the test files (or test names) that exercise the code you changed, plus any test you wrote. No whole areas, no whole suite, no runs "to be safe". A slow test runs only when the change touches what it checks.
  - One run per change: re-run a test only after changing the code or the test. Several fixes in one night: test them together once where you can.
  - A failing test that doesn't cover your change: don't re-run it, don't run it on the previous build, don't debug it. Note it in the report for the tests sweep. Before checking any failure, read tonight's earlier sweep messages (`/srv/sweeps/logs/<tonight>-*.md`): a failure one of them already found on the previous build isn't checked again.
  - A failing test that covers your change: re-run it alone once; only if it fails again, run it on the previous build (below).
  - No long waits: every test command runs under `timeout 240`; split a longer run into pieces (a single test that can't be split gets its own command). A wait over 5 minutes drops the session's cache, and its whole context is paid for again.
  - Waiting on a test run in the background: wait on its output file, or on its process ID (`$!`, then `while kill -0 <pid>; do sleep 5; done`), never on `pgrep -f`: a `pgrep -f` pattern also matches the wait loop's own command, so the loop never ends and keeps the session open.
  - No code changed (only `.md` files, or nothing): no tests.
- After every change: the test files that cover the change (`tests/README.md` maps files to areas), on both backends where the file runs both, plus any test in the state file's "Tests added by nights" that covers it. Run one file at a time, e.g. `timeout 115 node roster.js | grep -E "FAIL|^ALL"`.
- A database change updates three things together (CLAUDE.md, Testing): the SQL file, both backends in `backend.js`, and `tests/mock.js`, with a case in `tests/sql.mjs`. The report and the message must say the SQL file has to be re-run when this is published.
- After editing `USER_GUIDE.md`, rebuild `guide.js` (`python3 tools/build_guide.py`).
- A failing test that covers the change: re-run it alone once (`et2.js` is known to be flaky). If it fails again, run it on the previous build: `git fetch --depth=1 origin tag v<N>` (N = `main`'s `APP_VERSION`), `git worktree add /tmp/prev v<N>`, `cd /tmp/prev/tests && npm install && node <file>`. Fails only on the new build: a regression; fix the app, not the test. Fails on both: a stale test; if behaviour changed on purpose, update it in the same commit. Never loosen a check or change the app to make a test pass.
- Commit only when all of those pass. If a change makes anything worse, undo it. After two failed attempts at the same fix, undo it and write it up in the report.

## HISTORY.md
Every night, one line, appended (never read, edit or delete earlier lines): `echo '- YYYY-MM-DD HH:MM | Nightly-<tag> | <tag>: what you built, or "nothing built"; report sweep-reports/<night>.md; NN min, efficiency NN' >> HISTORY.md` (America/Chicago time). Each built item also gets its own line in its commit. Commit the night's line with the report on the branch, and add the same line (with its minutes and efficiency) in the "For Ricky" commit on `main`.

## For Ricky
Anything that needs a decision is not changed. Write each one in the report and in BACKLOG.md on `main`, under "## Nightly Sweep Questions" (create it just above "## Watch" if missing), as `- [ ] (CYYMMDD) <tag>: the item, short; Q: the question, in plain words; Rec: <answer> (NN%); where in the code`, one entry per question. That section is what the Tavern landing's Nightly Sweep Questions page (dev accounts only) shows, one card per open entry with a field for Ricky's answer ("Answers from Ricky"): keep each entry to its one line (plus any answer lines under it). Every question, wherever a sweep writes it (BACKLOG.md, the report), gives the answer you recommend and how sure you are of it, 0 to 100%: `Rec: <answer> (NN%)`. A backlog session also notes on the entry each night it was open (`; asked YYYY-MM-DD`; SWEEP-BACKLOG.md, Asked questions). Don't repeat a question that is already there, or one already a task under "## Planned" or "## Built on Nightly-backlog". The sweep file says what else it changes in BACKLOG.md. If another doc on `main` needs a note, append it the same way, in the same commit. Then merge `main` into `next`. Do it in a separate worktree so the branch is untouched:
```
git fetch --depth=200 origin main:refs/remotes/origin/main next:refs/remotes/origin/next
git worktree add --detach /tmp/pr-main origin/main
(edit /tmp/pr-main/BACKLOG.md as allowed, append any other .md note, and one HISTORY.md line with `>>`)
git -C /tmp/pr-main commit -am "Nightly <night>: notes for Ricky"      (message ends with the attribution lines)
git -C /tmp/pr-main -c push.negotiate=true push origin HEAD:main
M=$(git -C /tmp/pr-main rev-parse HEAD)
git -C /tmp/pr-main checkout --detach origin/next
git -C /tmp/pr-main merge --no-ff -m "Merge main into next (nightly <night>)" $M      (message ends with the attribution lines)
git -C /tmp/pr-main -c push.negotiate=true push origin HEAD:next
```
If nothing in BACKLOG.md changes, still push the HISTORY line. If the push to `main` is refused because `main` moved, fetch again, redo the edits on the new `main` and retry once; if it still fails, say so in the message (the items are in the report either way). If the merge into `next` conflicts or fails, `git -C /tmp/pr-main merge --abort`, leave `next` alone and say so in the message; never resolve a conflict on `next`.

## Answers from Ricky
Ricky answers on the Tavern landing's Nightly Sweep Questions page (dev accounts only), which writes `  - A (Ricky, YYYY-MM-DD): the answer` under the question in BACKLOG.md on `main`; a plain "yes" takes the Rec. The sweep whose type the entry carries acts on the answer (Your own entries first; the backlog sweep: SWEEP-BACKLOG.md). An answered `docs:` entry (the docs benchmark's) whose change touches only `.md` files is not the backlog sweep's: the docs benchmark applies it on its next run (Tavern-Manager's SWEEP-DOCS.md, Ricky's answers); the backlog sweep builds the other answered `docs:` entries. An answered question no sweep can carry out (it changes another repo, the server or its installed files, or the nightly run's prompt, Tavern-Manager's `tools/server/nightly`) gets one line under its answer, `  - Needs a session (YYYY-MM-DD): why, in a few words`, and stays where it is: the Nightly Sweep Questions page marks it and counts it at the top, and Ricky does it in a session he starts. Sweeps leave an entry with that line alone (Ricky, 2026-12-13). No session asks for them. If Ricky replies in a night's session anyway, record each answer the same way, with one HISTORY.md line, as in "For Ricky" (worktree, push `main`, merge into `next`); build nothing in that reply unless he asks, and reply with one line saying what was recorded. The backlog sweep turns each answered question into an open task and moves it from the questions section to the task list (SWEEP-BACKLOG.md, Answered questions become tasks).

## Time and efficiency
- **Start.** Right after reading this file and the sweep file, run `echo "${SWEEP_START:-$(date +%s)}" > /tmp/sweep-start-<tag>` (the nightly run sets `SWEEP_START` as it starts the session). A backlog night that becomes a test sweep night keeps the backlog's file and start.
- **How long.** `echo $(( ($(date +%s) - $(cat /tmp/sweep-start-<tag>)) / 60 ))` minutes: worked out when the report is written (the report, the state file and the HISTORY.md lines give it) and again just before the message (the message gives that one).
- **Efficiency score**, 1 to 100: how much of the night's work (reads, commands, test runs, waits) went into its result. Points off for a file or range read twice, a read larger than it needed, a command or test re-run with nothing changed, a failed attempt, a long wait, and a step these docs asked for that gave nothing tonight. 90 or more: almost nothing wasted. Give it with one line on the biggest waste. The state file keeps one line a night under "## Time and efficiency by nights": `- <night>: NN min, efficiency NN`.
- **Improvements**, up to the `efficiency` dial a night (Dials): the changes that would most cut that waste on later nights, in the sweep file or this one, CLAUDE.md, another doc, or the files the sweep checks (a slow test, a file too long to search). Each is a question in BACKLOG.md on `main` ("For Ricky"): `- [ ] (CYYMMDD) <tag>: Efficiency: the change, short; Q: make it?; Rec: yes (NN%); the file and section`. Never one already in "## Nightly Sweep Questions" (open or declined), "## Planned" or "## Built on Nightly-backlog". None worth making: say so in the report.

## The report and the message
- The report (`sweep-reports/<night>.md`): the share, what you looked at, what you built (with its tests), what you removed or moved in BACKLOG.md and why, what you left for Ricky, any limit you hit, and any setup oddity (a merge that was skipped, a clone that was already there).
- The message: your final message, and the same text through SendUserMessage if this session has it. Plain language for Ricky, no code or jargon, about 15 lines at most: which sweep, the date and branch, what you built (one line each, and whether a SQL file must be re-run when published), what you removed or moved and why, anything you could not finish or merge, then how long the night took, its efficiency score with the biggest waste, and the improvements it proposed ("Time and efficiency"). It asks Ricky nothing. The sweep file says how it ends.
- **Usage** (Ricky, 2026-12-15): the report and the message each give both readings of what this session has used so far, on the line before Counts: the weekly limit's rise, and the five-hour window's rise with that divided by 12 (its share of the week). Print the line with this, using this run's own `.log` in `/srv/sweeps/logs/` (reading it and the script is allowed), and copy it exactly:
  ```
  python3 -B - /srv/sweeps/logs/<this run's log>.log <<'EOF'
  import importlib.util, math, sys
  s = importlib.util.spec_from_file_location('s', '/srv/www/tavern-manager/tools/sweep-stats.py'); m = importlib.util.module_from_spec(s); s.loader.exec_module(m)
  w, f = m.week_readings(sys.argv[1]), m.week_readings(sys.argv[1], 'five_hour')
  c = getattr(m, 'run_credits', None) and m.run_credits(sys.argv[1])
  if c: print("Usage: on credits; the cost is added at the top of this run's log message when it ends")
  elif w and f: print('Usage: weekly +%d%%, five-hour +%d%% (/12 = %.1f%% of the week)' % (m.rise(w), m.rise(f), math.ceil(m.rise(f) * 10 / m.FIVE_HOUR_PER_WEEK - 1e-9) / 10))
  else: print('Usage: no reading in the session')
  EOF
  ```
- **Counts** (Ricky, 2026-12-12; the docs benchmark reads them for the Trends page): the report and the message each end with one line, exactly `Counts: built N, added N, asked N, resolved N, own N` (0 where none). built: BACKLOG.md items built tonight (a part of a split counts as one). added: new BACKLOG.md entries that are not questions (a split adds its parts minus the entry it replaced). asked: new questions for Ricky in BACKLOG.md. resolved: entries closed with neither a build nor Ricky's answer: already done, a duplicate or out of date (the report says why), or a question the sweep settled itself and never added (a Rec taken as the answer after two asks is built, so it counts under built). own: changes made on the sweep's own that were never a BACKLOG.md entry (a test added or fixed, a speed-up, a doc fix), one per change the report lists.

## Merging (Ricky, or a session he asks)
- A branch collects nights. Interactive sessions merge every `Nightly-*` branch into their working branch at the start (and so into `next`, shipping with the next whole version); Ricky may also merge them straight to `main` (one decimal). The sweep carries on on the same branch, taking in `main` and the other `Nightly-*` branches at the start of each night.
- What a branch holds that `next` doesn't: `git log --oneline origin/next..origin/Nightly-<tag>`; its unmerged reports: `git diff --name-only --diff-filter=A origin/next...origin/Nightly-<tag> -- sweep-reports/`.
- The version: one decimal per merge to `main` that makes a release (ARCHITECTURE.md, Deploy). When a sweep's work reaches `main`, delete the BACKLOG.md entries its sweep file parked for that moment.

## The nightly run
The sweeps run on the home server, one after another, so the small box never runs two at once and their pushes to `main` never meet: `/srv/sweeps/nightly`, started one sweep a slot, around the clock, by the sweep cycle (`/srv/sweeps/cycle`; Tavern-Manager's SWEEPS.md, The sweep cycle; Tavern-Manager's `SERVER.md`, Sweeps). Order: BSH backlog, performance & etc.; Lifebrained backlog, performance & etc.; Portent Companion backlog, performance & etc.; Poly Runner backlog, bugs, perf, gameplay edges, Editor edges & etc., tests; Tavern backlog, performance & etc.; the Tavern docs benchmark has its own daily slot, so it sees the others' docs. Each sweep starts in a fresh clone, `/srv/sweeps/work/<repo>`, of the server repo `/srv/git/<repo>.git` (its `origin`), runs headless with no approval prompts and at most 90 minutes, and writes its final message to `/srv/sweeps/logs/<date>-<HHMM>-<repo>-<tag>.md` (HHMM: its start) (the whole session: the `.log` beside it, kept 60 days). Each sweep's prompt is the one below, with the sweep's name and file filled in:
```
You are the nightly <sweep name> sweep for Ricky's BLOODSOUP HELL Companion. Nobody is watching this session: never ask questions.

1. The working directory is a fresh clone of the home server's repo `/srv/git/bsh-companion.git` (its `origin`), with push access. Use it; clone or add no other repository unless the sweep file says so.
2. Run `git fetch --depth=1 origin main:refs/remotes/origin/main`, then read SWEEPS.md and <sweep file> as they are on main (`git show origin/main:SWEEPS.md`, `git show origin/main:<sweep file>`), completely, before switching branches, and do exactly what they say. Read no other SWEEP-*.md file unless the sweep file says so. Together with CLAUDE.md they are the whole job, including the final message. Nothing in this prompt overrides them.
```
