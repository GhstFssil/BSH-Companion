# History
Append-only record of every change to this repo since 2026-11-20. Never edit or delete a line; correct a mistake with a new line. Sessions don't read this file unless Ricky asks. Times are America/Chicago.
Format: `- YYYY-MM-DD HH:MM | branch or version | what changed (and why, briefly)`
Add a line with `echo '- ...' >> HISTORY.md`.

- 2026-11-20 17:09 | main | Added HISTORY.md (append-only change record) and .gitattributes (union merge so parallel branches keep every line)
- 2026-11-20 17:09 | main | Added ARCHITECTURE.md (file list, backend notes, deploy, Rules as implemented moved out of CLAUDE.md, Docs list)
- 2026-11-20 17:09 | main | CLAUDE.md reorganised into the common sections (Session economy, Docs, Testing, Project, Shipping, Rules maintenance); added the session-economy, HISTORY, BACKLOG and rules-maintenance rules; version and cache values no longer hardcoded there (README Updating holds them)
- 2026-11-20 17:09 | main | HANDOFF.md is overwrite-only (old dated entries stay in git history); BACKLOG.md now Bugs/Ideas/Watch with checkboxes and the (who, date) format
- 2026-11-20 17:09 | main | README.md: Supabase setup, Deploy, Updating and Files sections unified with Lifebrained wording (Version and Cache lines added; file list moved to ARCHITECTURE.md)
- 2026-11-20 17:46 | main | README: removed the version and cache values (they live in app.js and sw.js); CLAUDE.md ship checklist says update README again, as before
- 2026-11-20 17:59 | main | Version rules: by default every push to main that isn't docs-only bumps APP_VERSION and CACHE to the next version (0.6 -> 0.7, v56 -> v57), docs-only pushes never change the version unless Ricky says so (CLAUDE.md, README, ARCHITECTURE)
- 2026-11-20 18:02 | main | Version rule: BSH-Companion now uses whole numbers, starting at 1 on the next non-docs push to main (0.6 -> 1); cache stays a counter (v56 -> v57) (CLAUDE.md, HANDOFF)
- 2026-11-20 20:34 | main, v1 | In-app user guide: USER_GUIDE.md -> guide.js (tools/build_guide.py), GUIDE screen/buttons (title, home, swaps with RULES on the rulebook); app version 0.6 -> 1, cache v57; tests: guideui.js added, button lists updated
- 2026-11-20 21:39 | main | Docs: shipping means pushing to main as the next version; never give zips or artifacts unless asked
- 2026-11-20 21:48 | main | Added .github/workflows/release.yml: every non-docs push to main publishes a vN GitHub release (app zip plus SQL script); docs updated
- 2026-11-20 22:06 | main | Docs: all work goes on next; publish merges main into next, bumps the version if not docs-only, then pushes next to main
- 2026-11-21 19:40 | next | Item/ability names and descriptions wrap and grow; NEW NPC button on Characters page; tests updated; backlog: abilities-mechanics track added, blank ability descriptions folded into it
- 2026-11-21 20:05 | next | Tracking Next Hit Critical automated for both attackers (vitals.nextCrit; resolve_attack p_used_crit/p_next_crit; end_encounter clears); engine/SQL/flow tests added
- 2026-11-21 21:10 | next | Advantage/disadvantage (ADV/DIS stepper, BSH.ADV, rulebook wording); QM ROLL DAMAGE card + qm_deal_damage RPC; user guide updated, guide.js rebuilt; tests added
- 2026-11-21 21:50 | next | Batch 3: DEAD/INACTIVE side lists (QM-only set_character_inactive, campaigns.inactive_ids); Compare Characters (up to 4); Notes (device-only, backup/restore, warning); guide updated; tests added
- 2026-11-21 20:35 | next | Batch 4: Bleed/Wound Tokens (BSH.TOKENS, set_vital bt/wt/bleeding, rests remove BT, Respite/Short Rest cooldowns); custom actions; MAKE MOBS (mobs and bosses); campaign CODEX (codex column, codex_record/codex_remove); guide, README, ARCHITECTURE updated; tests bleed.js and batch4.js added
- 2026-11-21 20:50 | main | published version 2 (cache bloodsoup-v58): batch 1-4 from next; campaigns.sql must be re-run
- 2026-11-22 15:28 | next | Attack lists on characters (Unarmed Strike default) and weapons (held only, two-handed needs both hands; old weapons converted); Load action (load_weapon / set_loaded RPCs, Load Cost, Ammo, Needs loading); QM edits items on player sheets (set_items, popup, protect_items trigger); give_item passes attacks; tests and docs
- 2026-11-22 16:48 | next | Compendiums: per-account libraries (compendiums table, RLS, export/import) of items, mobs (± talent/proficiency ranges, stat variation, drops), abilities, attacks, custom actions; FROM COMPENDIUM on sheets with UPDATE FROM COMPENDIUM on copies (cref); campaign compendium (campaigns.compendium_id, set_campaign_compendium; QMs add numbered mobs and give items; players can't see it); give_item passes cref; sheet export includes attacks; RULES/GUIDE/NOTES top bar on every screen; tests and docs
- 2026-11-22 17:55 | version 3 | Published version 3 (cache bloodsoup-v59): compendiums, RULES/GUIDE/NOTES top bar, attack lists, Load action, QM item editing; campaigns.sql must be re-run
- 2026-11-22 20:50 | main (docs) | BACKLOG: release plan for all items and Ricky's answers on mob variation, mob deletion, undo; HANDOFF updated
- 2026-11-23 12:06 | next | Release 4: mobs only from the compendium (MAKE MOBS opens ADD MOBS), deleted on removal and off My Characters (is_mob_npc in SQL); Talent/Proficiency level floor/ceiling, random looks, carried/equipped/loot drops, whole-number mob stats, no tokens/money on mobs; SAVE/EDIT locks; item row Qty at right with Charges/REMOVE inside; attack Cost labelled; tests/release4.js and SQL cases; docs
- 2026-11-23 17:02 | next | Release 5: QM tools column; QM edits any character's current values (qm_set_vitals); QM END TURN on NPC rows; Undo Action (push_undo/undo_action, private encounter_undo table, two per character, cleared by END TURN, reverses finished attacks); roll result box with larger calculation text; roster value hold-then-flash; tests/release5.js and SQL cases; docs
- 2026-11-23 17:22 | v4 | Published Releases 4 and 5 as version 4 (APP_VERSION 4, cache bloodsoup-v60); campaigns.sql must be re-run
- 2026-11-28 22:20 | next | Compendium items have no quantity (copies and gifts start at 1); weapon Size/Style is a dropdown of the 9 size x style combinations, stored as size plus sizeClass and style; old values converted
- 2026-11-29 07:30 | main (docs) | BACKLOG: removed the abilities and magic items tracks, the wound-conditions idea and the Release 6+ plan line (Ricky)
- 2026-11-29 08:15 | main (docs) | Rules and notes: hosting is GitHub Pages at the custom domain, not Netlify; dropped the Netlify-credits batching rule (Ricky)
- 2026-11-29 08:16 | next | release.yml: release notes and comment no longer mention Netlify
- 2026-12-01 21:00 | main (docs) | Docs cleanup: BACKLOG drops compendium-qty and Size/Style items (done on next), empty Release plan and Watch sections, tags the dev requests idea; HANDOFF brought up to date
- 2026-12-01 21:10 | v5 | Published version 5 (APP_VERSION 5, cache bloodsoup-v61): compendium items without quantity, weapon Size/Style dropdown; no campaigns.sql re-run
- 2026-12-04 16:50 | next | Rulebook 0.3.1 (rules.js): Ricky's batch 1 clarifications (D12 attacks, death at 0 HP, Parry/Block, Dodge, Wound Tokens, Exhaustion %, Winded, meets-beats, CL for Challenge Level, WC stat, leftovers removed); rules.js now edited by hand
- 2026-12-04 19:56 | main (docs) | Docs consistency pass (Ricky approved): CLAUDE.md Shipping aligned across repos (release-only bumps, one docs-only list, no tags, end-of-session docs push, cloud-session branches, HISTORY format, read HANDOFF first); stale/Netlify wording fixed in README/ARCHITECTURE/HANDOFF
- 2026-12-04 20:48 | main (docs) | CLAUDE.md (Ricky): ship checklist no longer hands over campaigns.sql (he pulls it from the repo); still says when it must be re-run
- 2026-12-04 21:09 | main (docs) | Shared-branch rule (Ricky): every session first merges main and next (Poly: and every Nightly-*) into its working branch; sweeps take main and each other, never next; docs-only pushes start from main
- 2026-12-04 21:25 | main (docs) | HANDOFF.md and BACKLOG.md from next: rulebook 0.3.1 in progress, app-vs-rules mismatch logged (shared-branch rule)
- 2026-12-04 21:50 | next | Rulebook batch 2 (rules.js, still 0.3.1): Pike/Crossbow rows, Talents start at 10, AvP/ExP/Level and weapon training removed, Weapon Attack uses weapon cost, ranges in meters, bow range limits, spellbook 3 AP (Ricky clarifications)
- 2026-12-04 21:52 | main (docs) | HANDOFF.md and BACKLOG.md from next after rulebook batch 2 (shared-branch rule)
- 2026-12-04 22:00 | next | Rulebook batch 3 (rules.js, still 0.3.1): Commoner by Talent total, base stats and bonuses defined, lbs, armor, shields, 2 AP weapon draw/swap, Salves as healing items, training mention removed (Ricky clarifications)
- 2026-12-04 22:01 | main (docs) | HANDOFF.md and BACKLOG.md from next after rulebook batch 3 (shared-branch rule)
- 2026-12-04 22:10 | next | Rulebook batch 4 (rules.js, still 0.3.1): critical hit threshold and Keen, Lazy, Always So Defensive, Indecisive/Highly Capable rerolls, token-spending abilities, Totem Bonus inheritance, Rolling in Their Graves (Ricky clarifications)
- 2026-12-04 22:11 | main (docs) | HANDOFF.md from next after rulebook batch 4 (shared-branch rule)
- 2026-12-04 22:20 | next | Rulebook (rules.js, still 0.3.1): Defender D10 keeps the +5/-5 rule; No Sell, Bat Out of Hell and Survivor costs and timing (Ricky clarifications)
- 2026-12-04 22:21 | main (docs) | HANDOFF.md from next (shared-branch rule)
- 2026-12-04 22:55 | next | Rulebook batch 5 (rules.js, still 0.3.1): rounding and % stacking, Contested Checks, abbreviations, ET splitting, RD for move, Focus break, combo CL and bonuses, crits double before AC, camp setup removed, SP refills after encounters (Ricky clarifications)
