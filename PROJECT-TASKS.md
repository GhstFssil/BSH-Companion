# Project tasks: multi-session work

Use this for any task too large for one session. Same file in every repo; CLAUDE.md rules still apply unless this file says otherwise.

## The task lock (HANDOFF.md)
- HANDOFF.md carries one line, just under "Last updated", while a task runs: `Task: <name> | started YYYY-MM-DD HH:MM | phase N of M | plan: BACKLOG.md, Task: <name>`. When the task ends, replace it with `Task: <name> | ended YYYY-MM-DD HH:MM` (or `stopped`, with the reason).
- Any session that finds a started task with no end does no other work: interactive, tell Ricky; scheduled, write it in the report and stop. The task's own phase sessions are the exception.
- Each time the lock line changes, push HANDOFF.md to `main` too (docs-only), so sessions that start from `main` see it.

## 1. Plan (interactive)
- The plan is a section at the top of BACKLOG.md: `## Task: <name>`, with Goal, Where things stand, Phases, Tests, Risks, Questions, Reports. Keep it tight: details live in the code and commits, not the plan.
- Only the task's phase sessions act on this section (sweeps never build from it).
- One phase = one session: small enough to finish with room to spare. Each phase lists discrete sub-steps as `- [ ]` lines, each one commit, each with its 1-3 smoke checks. Each phase ends with its full tests (CLAUDE.md, Testing) and a clear "done when".
- Order phases so each leaves the project working and shippable, even if the next never runs.
- List every decision the phases need under Questions, with a recommended answer.

## 2. Review (interactive)
- Walk Ricky through the plan; settle every question. Record his answers in the plan with the date. Nothing is scheduled until he approves it.
- On approval: set the task lock, commit the plan and lock to `next` and HANDOFF.md/BACKLOG.md to `main` (docs-only), then schedule Phase 1 (below).

## 3. Phase sessions (scheduled, unattended)
- Scheduling: a one-time scheduled task that starts a fresh session, push notification on, set to 5 minutes after the scheduling session ends (unless the plan says otherwise). Its prompt: "Run phase N of task <name> in <repo>: follow PROJECT-TASKS.md, section 3, and the Task: <name> section of BACKLOG.md."
- Start: merge `main` and `next` (CLAUDE.md, Shipping); on a conflict, stop the chain (last bullet). Read HANDOFF.md, then only this phase and anything it says to read.
- Work on `next` (in a cloud session, commit on the assigned branch and merge it into `next`). Push after every sub-step, and check it off in the plan, so a dead session can be resumed.
- After each sub-step: only 1-3 quick smoke checks. Save the full tests for the end of the phase.
- Never ask questions. Something you can't decide: take the plan's recommended answer if it has one; otherwise skip that sub-step, add `- [ ] (CYYMMDD) Q <name>: <question>` to BACKLOG.md, and leave a scaffold (stub, flag off by default, TODO naming the backlog entry) so later steps can go on.
- Stop the chain only when a skipped answer leaves no easy scaffold for what comes next, or the phase's full tests fail after one fix attempt.
- Never publish, bump versions, push tags, or change anything the plan doesn't cover (log ideas in BACKLOG.md).
- End: run the full tests; add a phase report under the plan's Reports (done, skipped, questions added, test results; 3 lines at most); update HANDOFF.md (phase N+1 of M in the lock line); push `next` and HANDOFF.md/BACKLOG.md to `main` (docs-only).
- Then: if more phases remain and nothing stopped the chain, schedule the next phase as above. After the last phase, or on a stop, end the lock line (`ended` or `stopped: <reason>`) and schedule nothing.

## 4. After the task
- Ricky answers the backlog questions; an interactive session finishes the skipped steps and removes the scaffolds. Publishing stays Ricky's call.
- Once Ricky has read the final report, delete the `## Task: <name>` section (open `Q <name>:` entries stay).
