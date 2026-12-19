const { boot, wait, api, checker } = require('./h.js');
const { createMock } = require('./mock.js');
const { ok, done } = checker();
const USERS = {
  ricky: { name: 'Ricky', username: 'ricky_1', email: 'ricky@example.com', password: 'correct horse' },
  sam: { name: 'Sam', username: 'sam_2', email: 'sam@example.com', password: 'another pass1' },
  ava: { name: 'Ava', username: 'ava_3', email: 'ava@example.com', password: 'third pass12' }
};
async function scenario(label, makeAs) {
  console.log('--- ' + label); const P = (m) => `[${label}] ${m}`;
  const as = await makeAs(); const R = await as('ricky'), S = await as('sam'), V = await as('ava');
  const raw = async (A) => { const b = A.w.BSHBackend.create(A.w.BSH_CONFIG); await b.init(); return b; };
  const until = async (fn, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await fn()) return true; } catch (e) {} await wait(40); } return false; };
  const kick = async (A) => { A.d.dispatchEvent(new A.w.Event('visibilitychange')); await wait(200); };
  const bR = await raw(R), bS = await raw(S), bV = await raw(V);
  const G = await bR.createCampaign('Pit'); await bS.joinCampaign(G); await bV.joinCampaign(G);
  const mk = async (A, b, name, created) => { const c = A.w.BSH.blankCharacter(); c.id = A.w.crypto.randomUUID(); c.info.name = name; c.campaignId = G; c.created = created; await b.saveCharacter(c); return c; };
  const sam = await mk(S, bS, 'Samwise', 2), ava = await mk(V, bV, 'Avalon', 1);
  for (const A of [R, S, V]) A.go('campaign-' + G);
  const row = (A, n) => [...A.d.querySelectorAll('#campChars .cchar')].find((r) => r.querySelector('.char-btn span').textContent === n);
  const btn = (root, t) => [...root.querySelectorAll('button')].find((b) => b.textContent === t);
  await until(() => row(S, 'Samwise') && row(S, 'Avalon'));
  const openActions = (A, n) => A.click(btn(row(A, n), 'ACTIONS'));
  const costs = (A) => [...A.$('actionsList').querySelectorAll('.acost')];
  const stored = async (b, id) => (await b.listCharacters()).find((c) => c.id === id) || (await b.listCampaignCharacters(G)).find((r) => r.ch.id === id).ch;
  const total = (c) => S.w.BSH.compute(c).stat;

  // ---- no encounter: no boxes, costs are plain ----
  openActions(S, 'Samwise');
  ok(!S.$('actionAp') && costs(S).every((e) => e.tagName === 'SPAN'), P('outside an encounter: no AP/SP boxes and the cost boxes are not buttons'));
  S.click(S.$('actionsClose'));

  // ---- encounter ----
  await bR.startEncounter(G); await bS.setInitiative(G, sam.id, 12, 3); await bR.setInitiative(G, ava.id, 11, 0);
  for (const A of [R, S, V]) await kick(A);
  const AP = total(sam)[4], SP = total(sam)[1];
  await until(() => row(S, 'Samwise') && btn(row(S, 'Samwise'), 'ACTIONS'));
  openActions(S, 'Samwise');
  ok(!!S.$('actionAp') && S.$('actionAp').textContent === String(AP) && S.$('actionSp').textContent === String(SP), P('AP / SP Remaining boxes at the top: ' + S.$('actionAp').textContent + ' / ' + S.$('actionSp').textContent));
  ok(costs(S).slice(0, 7).every((e) => e.tagName === 'BUTTON'), P('cost boxes are buttons for the owner'));
  // Winded (b): at 0 SP every action costs +1 AP (Shift 1 AP shows and takes 2 AP)
  ok(await until(async () => (await stored(bS, sam.id)).vitals.spRemaining === 0 && costs(S)[2] && costs(S)[2].textContent === '2 AP'), P('Winded: the Shift cost box says 2 AP: ' + (costs(S)[2] || {}).textContent));
  { const ap0 = Number(S.$('actionAp').textContent); S.click(costs(S)[2]);
    ok(await until(() => S.$('actionAp').textContent === String(ap0 - 2) && /Action Performed: Shift \(-2 AP\)/.test(S.$('actionFeedback').textContent)), P('Winded: Shift took 2 AP: ' + S.$('actionFeedback').textContent)); }
  // Critical Initiative (Rules 0.3.1): 5 or more above the next highest gives +3 AP in round 1 (15 vs 11: none; 15 vs 10: yes)
  S.click(S.$('actionsClose')); await bR.setInitiative(G, ava.id, 10, 0); await kick(S); openActions(S, 'Samwise');
  ok(await until(() => S.$('actionAp') && S.$('actionAp').textContent === String(AP + 3)), P('Critical Initiative: AP box ' + AP + ' + 3 in round 1: ' + (S.$('actionAp') || {}).textContent));
  S.click(S.$('actionsClose')); await bR.setInitiative(G, ava.id, 11, 0); await kick(S); openActions(S, 'Samwise');
  ok(await until(() => S.$('actionAp') && S.$('actionAp').textContent === String(AP)), P('4 above the next: no Critical Initiative, AP ' + AP));
  ok(costs(S)[0].textContent === '3 AP + 2 SP' && costs(S)[1].textContent === '2 AP + 2 SP', P('Movement and Half Movement cost 2 SP as well (Rules 0.3.1)'));
  S.click(costs(S)[0]);   // Movement 3 AP + 2 SP
  ok(await until(() => /Action Performed: Movement \(-3 AP, -2 SP\)/.test(S.$('actionFeedback').textContent)), P('feedback: ' + S.$('actionFeedback').textContent));
  ok(S.$('actionAp').textContent === String(AP - 3) && S.$('actionSp').textContent === String(SP - 2), P('AP box drops by 3, SP box by 2'));
  ok(await until(async () => { const v = (await stored(bS, sam.id)).vitals; return v.apRemaining === AP - 3 && v.spRemaining === SP - 2; }), P('saved to the sheet'));
  await bS.setVital(sam.id, 'spRemaining', SP); await kick(S);
  S.click(costs(S)[0]); await wait(150); S.click(costs(S)[0]); await wait(150);
  ok(await until(() => /Not enough AP/.test(S.$('actionFeedback').textContent)), P('cannot spend AP you do not have: ' + S.$('actionFeedback').textContent));
  S.click(S.$('actionsClose'));
  // another player: boxes shown but not clickable
  openActions(V, 'Samwise'); ok(!!V.$('actionAp') && costs(V).every((e) => e.tagName === 'SPAN'), P("another player's character: values shown, costs not clickable")); V.click(V.$('actionsClose'));
  // QM can spend for anyone
  openActions(R, 'Avalon'); ok(costs(R)[2].tagName === 'BUTTON', P('QM gets clickable costs on every character'));
  R.click(costs(R)[2]);   // Shift 1 AP
  ok(await until(async () => (await stored(bR, ava.id)).vitals.apRemaining === total(ava)[4] - 1), P("QM spent 1 AP on Ava's character"));
  R.click(R.$('actionsClose'));

  // ---- turn start: AP back to full, SP + 1 + floor(max/10) ----
  await bS.setVital(sam.id, 'spRemaining', 2); await bS.setVital(sam.id, 'apRemaining', 3);
  await kick(S);
  const SPmax = total(sam)[1], gain = 1 + Math.floor(SPmax / 10);
  const before = await stored(bS, sam.id);
  ok(before.vitals.apRemaining === AP - 3 || before.vitals.apRemaining < AP, P('Samwise is down on AP before ending the turn'));
  await bS.advanceTurn(G, sam.id);   // Sam's turn ends; Ava is up
  await kick(V); await kick(R);
  ok(await until(async () => (await stored(bV, ava.id)).vitals.apRemaining == null), P("Ava's turn starts: AP back to full"));
  const av = await stored(bV, ava.id);
  ok(typeof av.vitals.turnMark === 'string', P('turn marker recorded'));
  ok(await until(() => /Your turn, Avalon/.test(V.$('toast').textContent)), P('Ava gets a note: ' + V.$('toast').textContent));
  await bV.advanceTurn(G, ava.id);   // round 2, Sam up again
  await kick(S); await kick(R);
  ok(await until(async () => { const c = await stored(bS, sam.id); return c.vitals.apRemaining == null && c.vitals.spRemaining === Math.min(SPmax, 2 + gain); }), P('Samwise: AP full, SP 2 + ' + gain + ' = ' + Math.min(SPmax, 2 + gain)));
  await bR.setInitiative(G, ava.id, 10, 0); await kick(S); openActions(S, 'Samwise');
  ok(await until(() => S.$('actionAp') && S.$('actionAp').textContent === String(AP)), P('round 2: Critical Initiative gives no more AP: ' + (S.$('actionAp') || {}).textContent));
  S.click(S.$('actionsClose')); await bR.setInitiative(G, ava.id, 11, 0);
  // no SP when AP was 0 going in
  await bS.setVital(sam.id, 'apRemaining', 0); await bS.setVital(sam.id, 'spRemaining', 3);
  await bS.advanceTurn(G, sam.id); await bV.advanceTurn(G, ava.id); await kick(S); await kick(R);
  ok(await until(async () => { const c = await stored(bS, sam.id); return c.vitals.apRemaining == null && c.vitals.spRemaining === 3; }), P('AP was 0 going into the turn: AP restored, no SP recovered'));
  // repeated polling does not stack
  await kick(S); await kick(S); await kick(R); await wait(200);
  ok((await stored(bS, sam.id)).vitals.spRemaining === 3, P('only once per turn change'));
  // Winded (0 SP): no SP back at turn start until the third Winded turn has ended (the turn it dropped to 0 counts; Ricky 2026-12-11)
  const cycle = async () => { await bS.advanceTurn(G, sam.id); await bV.advanceTurn(G, ava.id); await kick(S); await kick(R); };
  await bS.setVital(sam.id, 'spRemaining', 0); await kick(R);   // turn 1 of 3: Sam drops to 0 SP
  ok(await until(() => /WINDED/.test(row(R, 'Samwise').textContent)), P('the roster shows WINDED at 0 SP'));
  await cycle();
  ok(await until(async () => { const c = await stored(bS, sam.id); return c.vitals.windedTurns === 1 && c.vitals.spRemaining === 0; }), P('Winded, second turn: no SP back'));
  ok(await until(() => /Winded: no SP back \(1 of 3 turns done\)/.test(S.$('toast').textContent)), P('Sam is told: ' + S.$('toast').textContent));
  await cycle();
  ok(await until(async () => { const c = await stored(bS, sam.id); return c.vitals.windedTurns === 2 && c.vitals.spRemaining === 0; }), P('Winded, third turn: still no SP back'));
  await cycle();
  ok(await until(async () => { const c = await stored(bS, sam.id); return !('windedTurns' in c.vitals) && c.vitals.spRemaining === Math.min(SPmax, gain); }), P('after three Winded turns SP comes back as normal (+' + gain + ')'));
  ok(await until(() => !/WINDED/.test(row(R, 'Samwise').textContent)), P('the WINDED tag goes once SP is above 0'));
  await bS.setVital(sam.id, 'spRemaining', 0); await cycle();
  ok(await until(async () => (await stored(bS, sam.id)).vitals.windedTurns === 1), P('Winded again: count starts over'));
  await bS.setVital(sam.id, 'spRemaining', 2);
  ok(!('windedTurns' in (await stored(bS, sam.id)).vitals), P('gaining SP any other way ends Winded'));
  await bS.setVital(sam.id, 'spRemaining', 0); await cycle();
  ok(await until(async () => (await stored(bS, sam.id)).vitals.windedTurns === 1), P('dropping to 0 again starts a fresh count (1, not 2)'));
  // Overspend: an action costing more SP than is left asks for an Athletics, Fitness or Courage check, CL = cost x5; SP goes to 0 either way
  const sc = await stored(bS, sam.id); sc.customActions = [{ name: 'Big Swing', desc: 'A big swing.', cost: '3 SP' }]; await bS.saveCharacter(sc);
  await bS.setVital(sam.id, 'spRemaining', 2); await kick(S);
  const spBtn = () => costs(S).find((e) => e.textContent === '3 SP');
  openActions(S, 'Samwise'); ok(await until(() => spBtn() && spBtn().tagName === 'BUTTON'), P('the custom 3 SP action has a cost button'));
  S.click(spBtn());
  ok(await until(() => !S.$('actionDetail').hidden && /CL 15 \(SP cost x5\)/.test(S.$('actionDesc').textContent) && /you have 2 left/.test(S.$('actionDesc').textContent)), P('3 SP with 2 left: the check card, CL 15'));
  ok([...S.$('overSkill').options].map((o) => o.textContent.split(' ')[0]).join() === 'Athletics,Fitness,Courage', P('Athletics, Fitness or Courage'));
  S.$('overDie').value = '20'; S.click(S.$('overSet'));
  ok(await until(() => /Action Performed: Big Swing \(Athletics d20 20 .* vs CL 15, passed; SP to 0\)/.test(S.$('actionFeedback').textContent)), P('a pass: ' + S.$('actionFeedback').textContent));
  ok(await until(async () => (await stored(bS, sam.id)).vitals.spRemaining === 0), P('SP to 0 after a pass'));
  await bS.setVital(sam.id, 'spRemaining', 1); await kick(S);
  S.click(spBtn()); ok(await until(() => !!S.$('overDie')), P('the card again at 1 SP'));
  S.$('overSkill').value = S.$('overSkill').options[2].value; S.$('overDie').value = '1'; S.click(S.$('overSet'));
  ok(await until(() => /Action failed: Big Swing \(Courage d20 1 .* vs CL 15, failed; SP to 0\)/.test(S.$('actionFeedback').textContent)), P('a fail: ' + S.$('actionFeedback').textContent));
  ok(await until(async () => (await stored(bS, sam.id)).vitals.spRemaining === 0), P('SP to 0 after a fail too'));
  // Jump, Swim, Climb spend their AP and SP; an Improvised Weapon Attack opens the attack card and costs 3 AP
  const perform = (n) => costs(S).find((e) => (e.getAttribute('aria-label') || '').startsWith('Perform ' + n + ' for '));
  // the AP differs each time: the card redraws when the numbers differ from the last ones it fetched
  for (const [n, sp, ap] of [['Jump', 2, 6], ['Swim', 4, 7], ['Climb', 4, 8]]) {
    await bS.setVital(sam.id, 'spRemaining', 5); await bS.setVital(sam.id, 'apRemaining', ap);
    ok(await until(async () => { await kick(S); openActions(S, 'Samwise'); return S.$('actionSp') && S.$('actionSp').textContent === '5' && S.$('actionAp').textContent === String(ap) && !!perform(n); }), P(n + ': the card shows ' + ap + ' AP, 5 SP'));
    S.click(perform(n));
    ok(await until(async () => { const v = (await stored(bS, sam.id)).vitals; return v.apRemaining === ap - 2 && v.spRemaining === 5 - sp; }), P(n + ': -2 AP, -' + sp + ' SP: ' + S.$('actionFeedback').textContent));
  }
  await bS.setVital(sam.id, 'apRemaining', 9); await kick(S); openActions(S, 'Samwise');
  ok(await until(() => S.$('actionAp').textContent === '9'), P('9 AP again'));
  S.click(perform('Improvised Weapon Attack'));
  ok(await until(() => !!S.$('atkTarget') && /Cost: 3 AP/.test(S.$('actionDesc').textContent)), P('Improvised Weapon Attack opens the attack card'));
  S.$('atkDie').value = '1'; S.click([...S.$('actionDesc').querySelectorAll('button')].find((b) => /MY ROLL/.test(b.textContent)));
  ok(await until(async () => (await stored(bS, sam.id)).vitals.apRemaining === 6), P('an Improvised Weapon Attack costs 3 AP: ' + S.$('atkOut').textContent));
  // Push: a 2 AP Unarmed Attack that moves the target instead of dealing damage (WC - target's WC + 10% of BP metres, never below 0)
  await bS.setVital(sam.id, 'apRemaining', 9); await kick(S); S.click(S.$('actionsClose')); openActions(S, 'Samwise');
  ok(await until(async () => { await kick(S); openActions(S, 'Samwise'); return S.$('actionAp').textContent === '9' && !!perform('Push'); }), P('Push is in the Actions list at 2 AP'));
  S.click(perform('Push'));
  ok(await until(() => !!S.$('atkTarget') && /Cost: 2 AP/.test(S.$('actionDesc').textContent)), P('Push opens the attack card'));
  S.$('atkDie').value = '12'; S.click([...S.$('actionDesc').querySelectorAll('button')].find((b) => /MY ROLL/.test(b.textContent)));
  ok(await until(async () => (await stored(bS, sam.id)).vitals.apRemaining === 7), P('a Push costs 2 AP: ' + S.$('atkOut').textContent));
  ok(/pushed \d+(\.\d+)? m away/.test(S.$('atkOut').textContent) && /No damage/.test(S.$('atkOut').textContent), P('a hit pushes the target and says no damage: ' + S.$('atkOut').textContent));
  S.click(S.$('actionsClose')); openActions(S, 'Samwise');
  // Movement with 1 SP: the check (CL 10); a pass and a fail both spend its 3 AP too
  await bS.setVital(sam.id, 'spRemaining', 1); await bS.setVital(sam.id, 'apRemaining', 6); await kick(S);
  const mv = () => costs(S).find((e) => e.textContent === '3 AP + 2 SP');
  ok(await until(() => mv() && mv().tagName === 'BUTTON'), P('Movement button')); S.click(mv());
  ok(await until(() => !!S.$('overDie') && /CL 10 \(SP cost x5\)/.test(S.$('actionDesc').textContent)), P('Movement with 1 SP: the check card, CL 10'));
  S.$('overDie').value = '20'; S.click(S.$('overSet'));
  ok(await until(() => /Action Performed: Movement \(Athletics d20 20 .* passed; SP to 0, -3 AP\)/.test(S.$('actionFeedback').textContent)), P('a pass: ' + S.$('actionFeedback').textContent));
  ok(await until(async () => { const v = (await stored(bS, sam.id)).vitals; return v.apRemaining === 3 && v.spRemaining === 0; }), P('a pass: AP 6 to 3, SP to 0'));
  await bS.setVital(sam.id, 'spRemaining', 1); await kick(S);
  ok(await until(() => mv() && mv().tagName === 'BUTTON'), P('Movement button again')); S.click(mv());
  ok(await until(() => !!S.$('overDie')), P('the check card again')); S.$('overDie').value = '1'; S.click(S.$('overSet'));
  ok(await until(() => /Action failed: Movement .* failed; SP to 0, -3 AP\)$/.test(S.$('actionFeedback').textContent)), P('a fail: ' + S.$('actionFeedback').textContent));
  ok(await until(async () => { const v = (await stored(bS, sam.id)).vitals; return v.apRemaining === 0 && v.spRemaining === 0; }), P('a fail spends the 3 AP too (3 to 0), SP to 0'));
  S.click(S.$('actionsClose'));
  // Overspend on an attack with an SP cost: the check first; a pass goes on to the attack card (no more SP spent), a fail ends it
  const sa = await stored(bS, sam.id); sa.attacks = [{ name: 'Zap', cost: '3 SP', dmg: '1', range: '1', damage: 'Shock', effect: '' }]; await bS.saveCharacter(sa);
  await bS.setVital(sam.id, 'spRemaining', 2); await kick(S);
  const zap = () => costs(S).find((e) => e.getAttribute('aria-label') === 'Perform Zap for 3 SP');
  openActions(S, 'Samwise'); ok(await until(() => zap() && zap().tagName === 'BUTTON'), P('the 3 SP attack has a cost button'));
  S.click(zap());
  ok(await until(() => !!S.$('overDie') && /CL 15 \(SP cost x5\)/.test(S.$('actionDesc').textContent) && !S.$('atkTarget')), P('3 SP attack with 2 left: the check card first, CL 15'));
  S.$('overDie').value = '20'; S.click(S.$('overSet'));
  ok(await until(() => !!S.$('atkTarget') && /Check passed \(Athletics d20 20 .* vs CL 15\): your SP went to 0/.test(S.$('actionDesc').textContent)), P('a pass opens the attack card: ' + S.$('actionDesc').textContent.slice(0, 160)));
  ok(await until(async () => (await stored(bS, sam.id)).vitals.spRemaining === 0), P('SP to 0 after the check'));
  S.$('atkDie').value = '6'; S.click([...S.$('actionDesc').querySelectorAll('button')].find((b) => /MY ROLL/.test(b.textContent)));
  ok(await until(() => /vs Avalon's DA/.test(S.$('atkOut').textContent)), P('the attack goes ahead at 0 SP: ' + S.$('atkOut').textContent));
  ok(!/Not enough/.test(S.$('atkOut').textContent) && (await stored(bS, sam.id)).vitals.spRemaining === 0, P('no "Not enough SP" and SP stays 0'));
  S.click(S.$('actionsClose'));
  await bS.setVital(sam.id, 'spRemaining', 1); await kick(S);
  openActions(S, 'Samwise'); ok(await until(() => zap()), P('Zap again at 1 SP'));
  S.click(zap()); ok(await until(() => !!S.$('overDie')), P('the check card again'));
  S.$('overDie').value = '1'; S.click(S.$('overSet'));
  ok(await until(() => /Action failed: Zap \(Athletics d20 1 .* vs CL 15, failed; SP to 0\)/.test(S.$('actionFeedback').textContent)), P('a failed check: no attack: ' + S.$('actionFeedback').textContent));
  ok(await until(async () => (await stored(bS, sam.id)).vitals.spRemaining === 0), P('SP to 0 after the failed check'));
  S.click(S.$('actionsClose'));
  // end of encounter: boxes go away
  await bR.endEncounter(G); await kick(R); await kick(S);
  openActions(S, 'Samwise'); ok(!S.$('actionAp'), P('no boxes once the encounter is over'));
  ok(!('windedTurns' in ((await stored(bS, sam.id)).vitals || {})), P('ending the encounter ends Winded'));
  for (const A of [R, S, V]) ok(A.w.__errors.length === 0, P('no script errors: ' + A.w.__errors.join('|')));
}
(async () => {
  await scenario('local', async () => { const shared = {}, w = {}; for (const [n, u] of Object.entries(USERS)) { const A = api(await boot({ shared })); await A.signUp(u); w[n] = A; } return async (n) => w[n]; });
  const m = await createMock();
  await scenario('supabase', async () => { const w = {}; for (const [n, u] of Object.entries(USERS)) { const A = api(await boot({ supabaseUrl: m.url })); await A.signUp(u); w[n] = A; } return async (n) => w[n]; });
  m.close(); done();
})();
