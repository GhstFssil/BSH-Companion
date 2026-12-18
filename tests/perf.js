// Perf helper for measuring (not a test; run-all.js skips it): a QM and a player on two "devices" against the mock Supabase, in one
// campaign with a running encounter and N characters, plus counters for requests and page nodes. Use:
//   const P = await perfSetup({ chars: 20, map: true });
//   const r = await P.count(P.S, 6000);   // { requests: { 'GET /rest/v1/...': n }, total, nodes } over 6 s on the player's device
//   P.close();
const { boot, wait, waitFor, api } = require('./h.js');
const { createMock } = require('./mock.js');
const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const uidOf = (auth) => { try { return JSON.parse(Buffer.from(String(auth).replace('Bearer ', '').split('.')[1], 'base64url')).sub; } catch (e) { return null; } };

async function perfSetup({ chars = 10, map = false } = {}) {
  const mock = await createMock();
  const device = async (name, username) => {
    const A = api(await boot({ supabaseUrl: mock.url }));
    await A.signUp({ name, username, email: username + '@example.com', password: 'correct horse' });
    A.b = A.w.BSHBackend.create(A.w.BSH_CONFIG); A.uid = (await A.b.init()).id;
    return A;
  };
  const R = await device('Quinn', 'quinn_1'), S = await device('Sam', 'sam_2');
  const gid = await R.b.createCampaign('Pit'); await S.b.joinCampaign(gid);
  const make = (A, name) => { const c = A.w.BSH.blankCharacter(); c.id = A.w.crypto.randomUUID(); c.info.name = name; return c; };
  const hero = make(S, 'Hero'); hero.campaignId = gid; await S.b.saveCharacter(hero);
  const npcs = [];
  for (let i = 1; i < chars; i++) { const c = make(R, 'Ogre ' + i); await R.b.createNpc(gid, c); await R.b.setNpcVisible(c.id, true); npcs.push(c); }
  let mapId = null;
  if (map) mapId = await R.b.saveMap(gid, { name: 'Floor', image: PNG, imgW: 1000, imgH: 1000, cols: 10, rows: 10, size: 100, ox: 0, oy: 0 });
  await R.b.startEncounter(gid); await S.b.setInitiative(gid, hero.id, 12, 0);
  for (const c of npcs) await R.b.setInitiative(gid, c.id, 7, 0);
  if (map) {
    await R.b.setEncounterMap(gid, mapId);
    const all = [hero, ...npcs];
    for (let i = 0; i < all.length && i < 100; i++) await R.b.setToken(all[i].id, i % 10, Math.floor(i / 10));
  }
  // what one device asks the server for, and how many page nodes it makes, over ms milliseconds (or while fn runs)
  async function count(A, ms, fn) {
    let nodes = 0;
    const size = (n) => 1 + [...n.childNodes].reduce((s, c) => s + size(c), 0);
    const tally = (list) => list.forEach((m) => m.addedNodes.forEach((n) => { nodes += size(n); }));
    const obs = new A.w.MutationObserver(tally);
    obs.observe(A.d.body, { childList: true, subtree: true });
    const from = mock.db.log.length;
    if (fn) await fn();
    await wait(ms);
    tally(obs.takeRecords()); obs.disconnect();
    const requests = {}; let total = 0;
    mock.db.log.slice(from).filter((l) => uidOf(l.auth) === A.uid).forEach((l) => { const k = l.method + ' ' + l.path; requests[k] = (requests[k] || 0) + 1; total++; });
    return { requests, total, nodes };
  }
  return { mock, R, S, gid, hero, npcs, mapId, count, wait, waitFor, close: () => mock.close() };
}
module.exports = { perfSetup };
