// Death at 0 HP (Rules 0.3.1): HP at 0 or below means dead. The roster moves the character to the Dead list at once, even mid-encounter,
// leaving a small "Name (Dead)" banner in its turn-order spot; the owner's device unticks Alive (Spiritual Guidance becomes 3). NPCs too.
// A dead character's turn is skipped by itself, unless nobody alive is left in the initiative order.
const { boot, wait, waitFor, api, checker } = require('./h.js');
const { createMock } = require('./mock.js');
const B = require('../engine.js');
const { ok, done } = checker();
const until = async (fn, ms = 6000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await fn()) return true; } catch (e) {} await wait(40); } return false; };
const USERS = {
  ricky: { name: 'Ricky', username: 'ricky_1', email: 'ricky@example.com', password: 'correct horse' },
  sam:   { name: 'Sam',   username: 'sam_2',   email: 'sam@example.com',   password: 'another pass1' }
};
// engine: a blank sheet (14 HP) is alive; damage to 0 HP or below kills; an unticked Alive is dead whatever the HP
{ const c = B.blankCharacter();
  ok(!B.isDead(c) && !B.diedFromHp(c), 'engine: a blank sheet with no damage is alive');
  c.vitals.damage = 13; ok(!B.isDead(c), 'engine: 1 HP left is alive');
  c.vitals.damage = 14; ok(B.isDead(c) && B.diedFromHp(c), 'engine: exactly 0 HP is dead');
  c.vitals.damage = 30; ok(B.isDead(c), 'engine: below 0 HP is dead');
  c.vitals.tempHp = 20; ok(!B.isDead(c), 'engine: temporary HP counts');
  const d = B.blankCharacter(); d.info.alive = false;
  ok(B.isDead(d) && !B.diedFromHp(d), 'engine: unticked Alive is dead (not "died from HP": nothing left to untick)'); }

async function scenario(label, makeAs) {
  console.log('--- ' + label);
  const as = await makeAs(), P = (m) => `[${label}] ${m}`;
  const R = await as('ricky'), S = await as('sam');
  const raw = async (A) => { const b = A.w.BSHBackend.create(A.w.BSH_CONFIG); await b.init(); return b; };
  const bR = await raw(R), bS = await raw(S);
  const G = await bR.createCampaign('Pit'); await bS.joinCampaign(G);
  const mk = (A, n) => { const c = A.w.BSH.blankCharacter(); c.id = A.w.crypto.randomUUID(); c.info.name = n; c.campaignId = G; return c; };
  const pc = mk(S, 'Gruk'), npc = mk(R, 'Hag'), other = mk(S, 'Bolt');
  await bS.saveCharacter(pc); await bS.saveCharacter(other); await bR.saveCharacter(npc);
  await bR.makeNpc(npc.id); await bR.setNpcVisible(npc.id, true);
  await bR.startEncounter(G);
  await bS.setInitiative(G, pc.id, 10, 0); await bS.setInitiative(G, other.id, 8, 0); await bR.setInitiative(G, npc.id, 5, 0);
  const open = async (A) => { A.go('home'); await wait(30); A.go('campaign-' + G); await wait(200); };
  const rowsOf = (A) => [...A.d.querySelectorAll('#campChars .cchar')];
  const fallen = (A, n) => rowsOf(A).find((r) => r.classList.contains('fallen') && r.textContent.includes(n));
  await open(R); await open(S);
  ok(await waitFor(() => rowsOf(R).length === 3 && !rowsOf(R).some((r) => r.classList.contains('fallen'))), P('three live rows before anyone dies'));
  ok(R.$('deadTab').hidden, P('no Dead tab yet'));

  // the QM deals 100 damage to Gruk (14 HP): dead mid-encounter
  await bR.qmDealDamage(G, pc.id, 100);
  await open(R);
  ok(await waitFor(() => fallen(R, 'Gruk')), P('Gruk leaves the roster for a banner'));
  const fb = fallen(R, 'Gruk');
  ok(fb && fb.querySelector('.fallen-name').textContent === 'Gruk (Dead)' && !fb.querySelector('.char-btn') && !fb.querySelector('.vitals'), P('the banner is just the name and (Dead): ' + (fb && fb.textContent)));
  ok(rowsOf(R)[0] === fb, P('the banner keeps Gruk\'s turn-order spot (first, initiative 10)'));
  ok(!R.$('deadTab').hidden, P('the Dead tab appears at once, during the encounter'));
  R.click(R.$('deadTab')); ok(/Gruk/.test(R.$('charSideList').textContent) && !/Bolt|Hag/.test(R.$('charSideList').textContent), P('the Dead list holds Gruk only'));
  R.click(R.$('deadTab'));

  // the owner's device unticks Alive (and Spiritual Guidance becomes 3)
  await open(S);
  ok(await until(async () => { const c = (await bS.listCharacters()).find((x) => x.id === pc.id); return c.info.alive === false && c.info.spiritualGuidance === 3; }, 8000), P('the player\'s device unticks Alive, Spiritual Guidance 3'));
  ok((await bS.listCharacters()).find((x) => x.id === other.id).info.alive !== false, P('the living character stays ticked'));

  // it was Gruk's turn: a dead character's turn is skipped by itself (no END TURN needed), and gets no turn start
  ok(await until(async () => { const g = (await bS.listCampaigns()).find((x) => x.id === G); return g.encounter.turn === other.id; }, 12000), P('Gruk\'s turn is skipped by itself: the turn moves on to Bolt'));
  ok(await waitFor(() => fallen(S, 'Gruk') && !fallen(S, 'Gruk').classList.contains('turn')), P('the banner no longer holds the turn'));
  ok((await bS.listCharacters()).find((x) => x.id === pc.id).vitals.turnMark == null, P('the skipped turn gave Gruk no turn start'));

  // an NPC dies the same way; the QM's device unticks it
  await bR.qmDealDamage(G, npc.id, 14);
  await open(R);
  ok(await waitFor(() => fallen(R, 'Hag')), P('an NPC at 0 HP becomes a banner too'));
  ok(await until(async () => { const c = (await bR.listCharacters()).find((x) => x.id === npc.id); return c.info.alive === false; }, 8000), P('the QM\'s device unticks the NPC\'s Alive'));

  // Bolt ends the turn: the dead Hag's turn is skipped by the QM's device, then Gruk's (new round), back to Bolt
  await bS.advanceTurn(G, other.id);
  ok(await until(async () => { const g = (await bR.listCampaigns()).find((x) => x.id === G); return g.encounter.turn === other.id && g.encounter.round === 2; }, 15000), P('two dead turns in a row are skipped: round 2, Bolt again'));

  // Bolt dies too: nobody alive is left, so the turn is not skipped round after round; END TURN stays on the banner
  await bR.qmDealDamage(G, other.id, 100); await open(R); await open(S);
  ok(await waitFor(() => fallen(S, 'Bolt') && fallen(S, 'Bolt').classList.contains('turn') && fallen(S, 'Bolt').querySelector('[data-endturn]')), P('everyone dead: Bolt\'s banner keeps the turn and END TURN'));
  ok(!fallen(R, 'Bolt').querySelector('[data-endturn]'), P('the QM does not end a player\'s turn from the banner'));
  await wait(6000);
  ok((await bR.listCampaigns()).find((x) => x.id === G).encounter.round === 2, P('everyone dead: the round does not spin on'));

  // after the encounter there is no banner; the dead stay on the Dead list
  await bR.endEncounter(G); await open(R);
  ok(await waitFor(() => rowsOf(R).length === 0), P('after the encounter no banners are left'));
  R.click(R.$('deadTab')); ok(['Gruk', 'Hag', 'Bolt'].every((n) => R.$('charSideList').textContent.includes(n)), P('Gruk, Hag and Bolt are on the Dead list'));
  for (const A of [R, S]) ok(A.w.__errors.length === 0, P('no script errors: ' + A.w.__errors.join('|')));
}
(async () => {
  await scenario('local', async () => { const shared = {}, w = {}; for (const [n, u] of Object.entries(USERS)) { const A = api(await boot({ shared })); await A.signUp(u); w[n] = A; } return async (n) => w[n]; });
  const m = await createMock();
  await scenario('supabase', async () => { const w = {}; for (const [n, u] of Object.entries(USERS)) { const A = api(await boot({ supabaseUrl: m.url })); await A.signUp(u); w[n] = A; } return async (n) => w[n]; });
  m.close(); done();
})();
