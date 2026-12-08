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
