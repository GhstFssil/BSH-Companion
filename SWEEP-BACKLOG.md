# Nightly sweep: the backlog

Tag `backlog`, branch `Nightly-backlog`, share: up to two BACKLOG.md items built a night. Every night this sweep works down BACKLOG.md, builds what it can without a decision from Ricky, removes what is already done, and turns the rest into questions. The shared rules are in `SWEEPS.md`: read it first, then this file. Together with CLAUDE.md they are the whole job. This file is Ricky asking the sweep to act on BACKLOG.md entries (CLAUDE.md, Docs).

## State
`sweep-reports/STATE-backlog.md` holds only "Tests added by nights" (nothing to start with).

## The work
Read BACKLOG.md as it is on `main` (after step 1 the branch has the same copy). Go through the items in this order: questions in "## Questions for Ricky" that Ricky has answered, then "## Bugs", then "## Ideas", each top to bottom. Skip entries marked "Parked by Ricky", the "Built on Nightly-backlog" section, and open questions. An entry that lists several separate points (like the "App math vs Rules 0.3.1" bug) counts as one item per point.

For each item, in order:
1. **Already done** (the app and the rulebook already do it): remove it from BACKLOG.md and say what you checked in the report.
2. **Needs a decision** (the rulebook is unclear or silent, two readings are possible, it changes how something looks or feels beyond what the item says, or it is too vague to build): don't build it. Move it to "## Questions for Ricky" (SWEEPS.md, For Ricky), with one question per entry, and go on to the next item.
3. **Too big for one night** (it would touch more than about three areas of `tests/README.md`, needs a database change and new screens together, or more than about 200 changed lines): split it. Rewrite the entry in BACKLOG.md as smaller entries in the same place, keeping its `(who, date)` and adding `split <night>`, each a part that works and ships on its own, in build order. Then take the first part as this item. A part that is still too big is split again.
4. **Build it** (SWEEPS.md, Testing rules): both backends in step, tests for the new behaviour on both, and the docs it changes on the branch (ARCHITECTURE.md "Rules as implemented", the README feature notes, USER_GUIDE.md and `guide.js` where a player sees it). Commit it with its own HISTORY.md line. Then park it in BACKLOG.md on `main` under "## Built on Nightly-backlog (not yet published)" (create it just above "## Questions for Ricky"), as `- [x] (CYYMMDD) backlog: the item; tests/<file>.js`. That entry is deleted when the work reaches `main` (SWEEPS.md, Merging).
5. After two failed attempts at the same build, undo it and move the item to "## Questions for Ricky" with what went wrong.

Stop when two items are built, or every item has been looked at. A part taken from a split counts as one item. An answered question is built from its answer, and its question entry is removed when it is built.

## BACKLOG.md on `main`
All of tonight's BACKLOG.md changes go in the "For Ricky" commit (SWEEPS.md): removals of done items, splits, moves to Questions, and entries in "Built on Nightly-backlog". The branch never edits BACKLOG.md.

## The message
Name the sweep "backlog". After the shared part (SWEEPS.md), end with up to five open questions from "## Questions for Ricky", numbered, oldest first, each with the item it unblocks, and ask Ricky to answer by number in this session. These questions are the one exception to "never ask": the run is over, and the answers are recorded as SWEEPS.md, "Answers from Ricky" says. If there are no open questions, say so.
