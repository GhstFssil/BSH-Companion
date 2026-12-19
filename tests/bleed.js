const B = require('../engine.js');
let n = 0, bad = 0; const ok = (c, m) => { n++; if (!c) { bad++; console.log('FAIL', m); } };
const T = B.TOKENS;
ok(T.cut(0, 0) === 0 && T.cut(19, 0) === 0 && Math.abs(T.cut(20, 0) - 0.1) < 1e-9 && Math.abs(T.cut(45, 2) - 0.4) < 1e-9, 'every 20 BT and every WT cut 10%');
ok(T.cut(500, 50) === 1 && T.cut('x', null) === 0 && T.cut(-5, -5) === 0, 'the cut is capped at 100% and junk counts as none');
ok(T.woundsFor(24, 100) === 0 && T.woundsFor(25, 100) === 1 && T.woundsFor(50, 100) === 2 && T.woundsFor(75, 100) === 3 && T.woundsFor(10, 0) === 0 && T.woundsFor(0, 100) === 0, 'WT from a single hit: 25% / 50% / 75% of max HP');
ok(T.skillMod(1) === 0 && T.skillMod(2) === -3 && T.skillMod(3) === -3 && !T.skillDisadvantage(2) && T.skillDisadvantage(3), '2 WT is -3, 3 WT adds disadvantage');
const f = T.flags(50); ok(f.spDouble && f.stunned && !f.incapacitated && !T.flags(19).spDouble && T.flags(100).incapacitated, 'BT thresholds 20 / 50 / 100');
ok(JSON.stringify(T.gainBt(10, 1)) === '{"bt":11,"hpLoss":0}' && JSON.stringify(T.gainBt(100, 1)) === '{"bt":100,"hpLoss":1}' && JSON.stringify(T.gainBt(99, 3)) === '{"bt":100,"hpLoss":2}', 'BT beyond 100 cost HP instead');
ok(/Bodily Harm/.test(T.woundNote(2)) && /Bodily Disaster/.test(T.woundNote(3)) && T.woundNote(1) === '', 'wound notes name the table to roll on');
const c = B.blankCharacter(), hp0 = B.compute(c).stat[0];
c.vitals = { bt: 20, wt: 1 };
const r = B.compute(c);
ok(Math.abs(r.tokenCut - 0.2) < 1e-9 && Math.abs(r.stat[0] - hp0 * 0.8) < 1e-6, 'compute: 20 BT + 1 WT = -20% on aggregate stats');
c.vitals = { bt: 20, wt: 1, overallPct: 10 };
ok(Math.abs(B.compute(c).stat[0] - hp0 * 1.1 * 0.8) < 1e-6, 'token cut stacks with the overall % adjustment by multiplying (Rules 0.3.1)');
{ const d = B.blankCharacter(), base = B.compute(d).stat[0];
  d.statAdjPct = Array(12).fill(0); d.statAdjPct[0] = -20; d.vitals = { overallPct: -10 };
  ok(Math.abs(B.compute(d).stat[0] - base * 0.72) < 1e-6, 'a stat\'s -20% and the overall -10% leave 72% (Rules 0.3.1 example)');
  d.vitals = { overallPct: 0 }; ok(Math.abs(B.compute(d).stat[0] - base * 0.8) < 1e-6, 'one % change alone works as before');
  d.statAdjPct[0] = 0; d.statAdj = Array(12).fill(0); d.statAdj[0] = 3; d.vitals = { overallPct: 0 };
  ok(Math.abs(B.compute(d).stat[0] - (base + 6)) < 1e-6, 'with no % change, the flat adjustment counts twice as on the sheet');
  d.vitals = { overallPct: -50, wt: 1 }; ok(Math.abs(B.compute(d).stat[0] - (3 + (base + 3) * 0.5 * 0.9)) < 1e-6, 'the flat adjustment added in the total is not cut'); }
{ const e = B.blankCharacter(), hp0 = B.compute(e).stat[0], G = (ep, dmg) => { e.vitals = { epRemaining: ep, damage: dmg }; return B.compute(e).hpRemaining; };
  ok(G(0, hp0 - 5) === 1 && !B.diedFromHp(e), 'Exhaustion cutting max HP never takes HP below 1 (5 HP left, EP 0: 1 HP, not dead)');
  ok(Math.abs(G(undefined, hp0 - 5) - 5) < 1e-6 && G(undefined, hp0) <= 0, 'no Exhaustion: HP is as before, and damage to 0 still kills');
  ok(G(0, hp0 + 2) <= -2 + 1e-6, 'damage past 0 HP is not floored by the Exhaustion rule'); }
{ const e = B.blankCharacter(), m = B.compute(e), hp = m.stat[0], ep = m.stat[5], L = (x) => { e.vitals = x; return B.compute(e); };
  ok(m.exhaustion === 0 && L({ epRemaining: ep * 0.76 }).exhaustion === 0 && L({ epRemaining: ep * 0.75 }).exhaustion === 1 && L({ epRemaining: ep * 0.5 }).exhaustion === 2 && L({ epRemaining: ep * 0.25 }).exhaustion === 3 && L({ epRemaining: 0 }).exhaustion === 4, 'Exhaustion 1-4 at 75 / 50 / 25 / 0% of max EP; none with EP full or unset');
  ok(Math.abs(L({ epRemaining: ep * 0.75 }).stat[0] - hp * 0.8) < 1e-6 && Math.abs(L({ epRemaining: ep * 0.5 }).stat[0] - hp * 0.6) < 1e-6 && Math.abs(L({ epRemaining: ep * 0.25 }).stat[0] - hp * 0.5) < 1e-6, 'Exhaustion cuts the other Aggregate Stats 20 / 40 / 50%');
  ok(Math.abs(L({ epRemaining: ep * 0.5 }).stat[5] - ep) < 1e-9, 'max EP itself is not cut (the levels are measured against it)');
  ok(Math.abs(L({ epRemaining: ep * 0.39, bt: 20, wt: 1 }).stat[0] - hp * 0.6 * 0.8) < 1e-6, 'Exhaustion multiplies with the token cut (Rules 0.3.1)');
  ok(B.EXHAUSTION.level(5, 0) === 0, 'no max EP, no Exhaustion'); }
{ // Overencumbered (Ricky, 2026-12-18): carried weight (items x qty, weapons' weights, Equipment weight) over CC halves RD; at 2x CC every stat but EP and CC loses 10% more
  const e = B.blankCharacter(), m = B.compute(e), cc = m.stat[11], rd = m.stat[2], hp = m.stat[0], L = (w, extra) => { e.items = [{ name: 'Rock', qty: 1, weight: w }].concat(extra || []); e.vitals = {}; return B.compute(e); };
  ok(m.encumbrance === 0 && L(cc).encumbrance === 0 && Math.abs(L(cc).stat[2] - rd) < 1e-9, 'at exactly CC you are not Overencumbered');
  ok(L(cc + 1).encumbrance === 1 && Math.abs(L(cc + 1).stat[2] - rd / 2) < 1e-9 && Math.abs(L(cc + 1).stat[0] - hp) < 1e-9, 'over CC: RD halved, other stats untouched');
  const d = L(cc * 2); ok(d.encumbrance === 2 && Math.abs(d.stat[2] - rd * 0.9 / 2) < 1e-9 && Math.abs(d.stat[0] - hp * 0.9) < 1e-9 && Math.abs(d.stat[5] - m.stat[5]) < 1e-9 && Math.abs(d.stat[11] - cc) < 1e-9, 'at 2x CC: every stat but EP and CC loses 10%, RD also halved');
  ok(L(1, [{ name: 'Pack', qty: 3, weight: 2 }, { name: 'Sword', qty: 2, weapon: true, weaponProps: { weight: '4 lb' } }, { name: 'Loot', qty: 9, weight: 99, loot: true }]).carried === 15, 'carried = weight x quantity, a weapon\'s weight is its number, loot is not carried');
  e.items = []; e.vitals = { equipWeight: cc + 5 }; ok(B.compute(e).encumbrance === 1 && Math.abs(B.compute(e).capacityAvailable + 5) < 1e-9, 'the Equipment weight box counts too; available capacity goes negative'); }
console.log(bad ? bad + ' FAILED of ' + n : 'ALL ' + n + ' PASSED');
