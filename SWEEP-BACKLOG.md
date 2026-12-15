# Nightly sweep: the backlog

Tag `backlog`, branch `Nightly-backlog`, share: up to the `backlog` dial of BACKLOG.md items built a night (SWEEPS.md, Dials); on a night with nothing left to build, the session becomes a test sweep (SWEEP-TESTS.md). Every night this sweep works down BACKLOG.md, builds what it can without a decision from Ricky, removes what is already done, and turns the rest into questions. The shared rules are in `SWEEPS.md`: read it first, then this file. Together with CLAUDE.md they are the whole job. This file is Ricky asking the sweep to act on BACKLOG.md entries (CLAUDE.md, Docs).

## State
`sweep-reports/STATE-backlog.md` holds only "Tests added by nights" (nothing to start with).

## The work
Read BACKLOG.md as it is on `main` (after step 1 the branch has the same copy). Take the items in this order (Ricky, 2026-12-14): first any answered question whose answer says to build it now ("build now", "do this next", "first", or the like), oldest first; then every unassigned entry (no sweep type after its date code), oldest first; then the entries assigned to you (Whose entries, below), oldest first. The items are the entries in "## Bugs", "## Ideas" and the answered questions in "## Nightly Sweep Questions", all sections taken together. Oldest is by the date in the entry's `(XYYMMDD)` code (same date or no code: the file's order; the parts of a split entry: their build order). Skip entries marked "Parked by Ricky", the "Built on Nightly-backlog" section, and open questions. An entry that lists several separate points (like the "App math vs Rules 0.3.1" bug) counts as one item per point.

**Whose entries.** Yours are those tagged `backlog`. An entry tagged with another sweep type is that sweep's: leave it (SWEEPS.md, Your own entries first). These of theirs also count as yours: `tests` entries (the test sweep has no slot of its own); a `docs` entry that changes more than `.md` files; one of another type that edits CLAUDE.md (an approved `Efficiency:` change); and any with a `Left for backlog` line under it.

For each item, in order:
1. **Already done** (the app and the rulebook already do it): remove it from BACKLOG.md and say what you checked in the report.
2. **Needs a decision** (the rulebook is unclear or silent, two readings are possible, it changes how something looks or feels beyond what the item says, or it is too vague to build): don't build it. Move it to "## Nightly Sweep Questions" (SWEEPS.md, For Ricky), with one question per entry, and go on to the next item.
3. **Too big for one night** (it would touch more than about three areas of `tests/README.md`, needs a database change and new screens together, or more than about 200 changed lines): split it. Rewrite the entry in BACKLOG.md as smaller entries in the same place, keeping its `(who, date)` and adding `split <night>`, each a part that works and ships on its own, in build order. Then take the first part as this item. A part that is still too big is split again.
4. **Build it** (SWEEPS.md, Testing rules): both backends in step, tests for the new behaviour on both, and the docs it changes on the branch (ARCHITECTURE.md "Rules as implemented", the README feature notes, USER_GUIDE.md and `guide.js` where a player sees it). Commit it with its own HISTORY.md line. Then park it in BACKLOG.md on `main` under "## Built on Nightly-backlog (not yet published)" (create it just above "## Nightly Sweep Questions"), as `- [x] (CYYMMDD) backlog: the item; tests/<file>.js`. That entry is deleted when the work reaches `main` (SWEEPS.md, Merging).
5. After two failed attempts at the same build, undo it and move the item to "## Nightly Sweep Questions" with what went wrong.

Stop when the `backlog` dial of items are built, or every item has been looked at. A part taken from a split counts as one item. An answered question is built from its answer, and its question entry is removed when it is built.

## When there is nothing to build: the test sweep
If the backlog pass built nothing tonight because no item was left to complete (every one was already done, parked, skipped, another sweep's, an open question, or moved to Questions), close the backlog night first: report, push and "For Ricky", but not the message yet. Then this session becomes a test sweep session: read `SWEEP-TESTS.md` as it is on `main` (`git show origin/main:SWEEP-TESTS.md`, completely: the one other sweep file this session reads) and run a whole night of it as SWEEPS.md says, tag `tests`, from "What a night does" step 1 (its own branch `Nightly-tests`, its state file, report, HISTORY.md lines and "For Ricky" commit; first `git worktree remove --force /tmp/pr-main`). If a usage limit is near, skip it and say so in the message. On a night that built anything, stop after the backlog night and report.

## Asked questions
Every open question in "## Nightly Sweep Questions" carries a recommended answer with a confidence and the nights it was open on the Nightly Sweep Questions page (SWEEPS.md, For Ricky): `Rec: <answer> (NN%)` and `; asked YYYY-MM-DD, YYYY-MM-DD`.
- At the start of the pass, an open question already asked twice with a Rec of 80% or more (not an `Efficiency:` entry) gets its recommended answer as its answer. Record it under the question as `  - A (recommended, NN%, unanswered after two asks, YYYY-MM-DD): the answer`; it is then an answered question, built tonight like the others if it is yours. The report and the message say plainly which items were built from a recommended answer, so Ricky can overrule one before it is merged.
- A question asked twice with a Rec under 80% stays open.
- The session's last "For Ricky" commit appends tonight's date to the `asked` note of every open question (starting it if missing). An open question with no Rec gets one then.

## Efficiency answers
Answered `Efficiency:` entries (SWEEPS.md, Time and efficiency) are answered questions like the rest, and count toward the night's items. They are never taken from the Rec after two asks: they wait for Ricky. A "yes" is his approval for that change, CLAUDE.md included (keeping its rule count): build it on the branch like any item (a change only to `.md` docs needs no tests) and remove the entry; it takes effect when Ricky merges the branch. A change to the nightly run's prompt (Tavern-Manager's `tools/server/nightly`), to another repo or to the server is not built: mark it `Needs a session` (SWEEPS.md, Answers from Ricky) and leave the entry. A "no": tick the entry and add `; declined YYYY-MM-DD`, and leave it where it is, so no sweep proposes it again.

## BACKLOG.md on `main`
All of tonight's BACKLOG.md changes go in the "For Ricky" commit (SWEEPS.md): removals of done items, splits, moves to Questions, and entries in "Built on Nightly-backlog". The branch never edits BACKLOG.md.

## The message
Name the sweep "backlog". After the shared part (SWEEPS.md), on a night that became a test sweep, the test sweep's part (SWEEP-TESTS.md, The message) in the same message. End with one line: how many questions are open in "## Nightly Sweep Questions" (and how many are new tonight), and that Ricky answers them on the Tavern landing's Nightly Sweep Questions page (dev accounts only). The message asks nothing and lists no questions: nobody answers in this session.
