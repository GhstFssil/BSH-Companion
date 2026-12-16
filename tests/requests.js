// Dev requests, the data layer (isDev, listRequests, addRequest, deleteRequest, setRequestStatus) on both backends.
const { boot, api, checker } = require('./h.js');
const { createMock } = require('./mock.js');
const { ok, done } = checker();
const USERS = { sam: { name: 'Sam', username: 'sam_2', email: 'sam@example.com', password: 'another pass1' }, ava: { name: 'Ava', username: 'ava_3', email: 'ava@example.com', password: 'third pass12' } };
async function scenario(label, devices, makeDev) {
  const P = (m) => `[${label}] ${m}`;
  const raw = async (A) => { const b = A.w.BSHBackend.create(A.w.BSH_CONFIG); await b.init(); return b; };
  const bS = await raw(devices.sam), bV = await raw(devices.ava);
  const refused = async (p, re) => { try { await p; return false; } catch (e) { return re.test(e.message); } };
  ok((await bS.isDev()) === false, P('an account is not a dev by itself'));
  await bS.addRequest('bug', '  It broke  ');
  await bS.addRequest('feature', 'A thing');
  const seen = await bV.listRequests();
  ok(seen.length === 2 && seen[0].text === 'A thing' && seen[1].text === 'It broke', P('any account sees the list, newest first, text trimmed'));
  ok(seen.every((r) => r.author === 'sam_2' && !r.mine && r.status === 'open') && (await bS.listRequests()).every((r) => r.mine), P('author is the account name; mine only for the author; starts open'));
  ok(await refused(bS.addRequest('nope', 'x'), /Choose a type/) && await refused(bS.addRequest('bug', '  '), /Write what/) && await refused(bS.addRequest('bug', 'x'.repeat(2001)), /too long/), P('bad type, blank and over-long text are refused'));
  ok(await refused(bV.deleteRequest(seen[0].id), /your own/) && await refused(bV.setRequestStatus(seen[0].id, 'queued'), /Only a dev/), P('others cannot delete or mark'));
  await bS.deleteRequest(seen[0].id);
  ok((await bV.listRequests()).length === 1, P('the author deletes their own'));
  await makeDev(devices.ava);
  ok((await bV.isDev()) === true, P('dev account is recognized'));
  await bV.setRequestStatus(seen[1].id, 'complete');
  ok((await bS.listRequests())[0].status === 'complete', P('a dev marks one complete'));
  ok(await refused(bV.setRequestStatus(seen[1].id, 'done'), /not a request status/), P('unknown status refused'));
  await bV.deleteRequest(seen[1].id);
  ok((await bS.listRequests()).length === 0, P('a dev deletes any'));
}
(async () => {
  const accounts = async (url, extra) => { const w = {}; for (const [n, u] of Object.entries(USERS)) { const A = api(await boot({ supabaseUrl: url, ...extra })); await A.signUp(u); w[n] = A; } return w; };
  const shared = {};
  await scenario('local', await accounts(undefined, { shared }), () => { const a = JSON.parse(shared['bsh.accounts']); a[USERS.ava.email].dev = true; shared['bsh.accounts'] = JSON.stringify(a); });
  const m = await createMock();
  await scenario('supabase', await accounts(m.url), () => { m.db.devs.add(m.db.profiles.find((p) => p.username === 'ava_3').id); });
  m.close(); done();
})();
