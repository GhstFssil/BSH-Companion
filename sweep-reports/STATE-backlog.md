# Nightly sweep state: backlog

## Tests added by nights
- tests/combo.js, a Combo Attack total equal to the DA hits; classify treats total = DA as a hit (2026-12-05-backlog)
- tests/wa.js, Block/Parry costs 2 AP and rolls the CR dice (11+1D4), a flat CR (15) adds with no roll, 1 AP is not enough to block (2026-12-05-backlog)
- tests/wa.js, a block that turns a hit into a miss is BLOCKED: no damage, still a hit (a Bleeding target gains a Bleed Token) (2026-12-06-backlog)
- tests/combo.js, COMBAT.damage: below 1 but above -10 costs 1 HP, -10 or less none (2026-12-06-backlog)
- tests/combat2.js, a hit with power below AC costs 1 HP, with the "-N, below 1 but above -10: 1 damage" text (2026-12-06-backlog)
- tests/bleed.js, 2+ WT is -3 on Skill Checks (2026-12-07-backlog)
- tests/batch4.js, 2 WT: roster tag "SKILL -3", the skill popup modifier and roll total include -3 (2026-12-07-backlog)
- tests/enc.js, initiative is d12 + IB with no +/-5 on a 1 or 12; 13 refused in the prompt, the QM's box and the API (2026-12-07-backlog)
- tests/sql.mjs, set_initiative: die 1-12, total = die + IB, no +/-5 (2026-12-07-backlog)
- tests/death.js, HP at 0 or below: Dead list at once mid-encounter, "Name (Dead)" banner in the turn order with END TURN on its turn, the owner's device unticks Alive (SG 3), NPCs too, no banner after the encounter (2026-12-08-backlog)
- tests/combo.js, COMBAT.damage doubles the power before AC on a crit (10x2-3 = 17; 6x2-10 = 2) (2026-12-08-backlog)
- tests/combat2.js, a crit's text reads "= 6, doubled = 12, minus AC 4 = 8 damage" and stores 8 (2026-12-08-backlog)
- tests/death.js, a dead character's turn is skipped by itself (two dead in a row: round 2, back to the living), no turn start for it; with nobody alive left the turn stays on the banner with END TURN and the round does not spin (2026-12-09-backlog)
- tests/bleed.js, percentage changes to a stat multiply: stat -20% with overall -10% leaves 72%, token cut x overall %, one change alone as before, the flat adjustment in the total not cut (2026-12-09-backlog)
- tests/roster.js, the Shift card reads "Move 1 m in a direction of your choice." with no reaction-attack claim (2026-12-10-backlog)
- tests/roster.js, the Respite text has no "if you are Trained" (Rules 0.3.1) (2026-12-10-backlog)
- tests/spawn.js, the Shortbow, Hunting Bow and Crossbow effects say "as little as half the minimum range or as much as double the maximum range" (2026-12-11-backlog)
- tests/sql.mjs, end_encounter clears spRemaining (SP back to full) (2026-12-11-backlog)
- tests/turns.js, ending the encounter puts SP back to full for players' characters and NPCs (2026-12-11-backlog)
- tests/sql.mjs, Winded: at 0 SP start_turn gives no SP for two turn starts (windedTurns 1, 2), the third gives SP as normal; set_vital SP > 0 and end_encounter remove windedTurns (2026-12-12-backlog)
- tests/spend.js, Winded on both backends: WINDED roster tag, "Winded: no SP back (1 of 3 turns done)" note, SP back after three turns, fresh count after a drop, SP gain ends it, encounter end clears it (2026-12-12-backlog)
- tests/spend.js, overspend: a 3 SP custom action with 2 SP left opens the Athletics/Fitness/Courage check card, CL 15; a pass performs it, a fail says "Action failed"; SP to 0 both times (2026-12-12-backlog)
- tests/run-all.js, parallel runner checked by hand (named files, a missing file fails, exit code) (2026-12-12-run2-backlog)
- tests/campaigns.js, opening a campaign draws its roster twice (from memory, then loaded), not three times, when nothing changed (2026-12-13-0045-backlog)
- tests/spend.js, overspend on a 3 SP attack: check first; a pass opens the attack card and the attack goes ahead at 0 SP; a fail ends it (2026-12-13-1615-backlog)
- tests/spend.js, Movement costs 3 AP + 2 SP (Half 2 AP + 2 SP); with 1 SP the check (CL 10): a pass spends the 3 AP too, a fail spends no AP (2026-12-13-1615-backlog)
- tests/spend.js, Critical Initiative: 15 vs 10 shows AP + 3 in round 1, 15 vs 11 none, none in round 2 (2026-12-13-1615-backlog)
- tests/roster.js, the Actions list has 17 entries; Jump, Swim, Climb, Stand from Prone, Draw/Swap Weapon, Skill Check, Improvised Weapon Attack costs and cards (2026-12-14-1000-backlog)
- tests/spend.js, Jump/Swim/Climb spend their AP and SP; an Improvised Weapon Attack opens the attack card and costs 3 AP (2026-12-14-1000-backlog)
- tests/bleed.js, Exhaustion levels at 75/50/25/0% of max EP, stat cut 20/40/50%, EP itself not cut, multiplies with the token cut (2026-12-15-0500-backlog)
- tests/chars.js, an item has a Weight (each) field saved with the item (2026-12-15-0500-backlog)
- tests/spend.js, a failed overspend check on Movement spends its 3 AP too (2026-12-15-0500-backlog)
- tests/requests.js, dev requests data layer on both backends (2026-12-16-0845-backlog)
- tests/sql.mjs, dev_requests access rules; the Tavern's is_dev() is kept (2026-12-16-0845-backlog)
- tests/batch4.js, Exhaustion 1: -2 with the Wound Token -3; Exhaustion 2: disadvantage note and tag (2026-12-16-0845-backlog)
- tests/wa.js, Exhaustion 3: disadvantage note on the attack card and the block prompt (2026-12-16-0845-backlog)

## Time and efficiency by nights
- 2026-12-12-backlog: 33 min, efficiency 60
- 2026-12-12-run2-backlog: 1 min, efficiency 90
- 2026-12-13-0045-backlog: 11 min, efficiency 70
- 2026-12-13-1615-backlog: 10 min, efficiency 80
- 2026-12-14-1000-backlog: 8 min, efficiency 70
- 2026-12-15-0500-backlog: 4 min, efficiency 70
- 2026-12-16-0845-backlog: 14 min, efficiency 75
