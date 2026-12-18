// Dev requests: the data layer (isDev, listRequests, addRequest, deleteRequest, setRequestStatus) on both backends, and the REQUESTS page.
const { boot, api, checker, wait, waitFor } = require('./h.js');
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
async function screen(devices, label, makeDev) {
  const P = (m) => `[${label} page] ${m}`;
  const A = devices.sam, { $ } = A;
  A.go('home'); await wait();
  ok(!!A.d.querySelector('#screen-home [data-go="requests"]'), P('the main menu has REQUESTS'));
  A.click(A.d.querySelector('#screen-home [data-go="requests"]')); await wait();
  ok(A.vis().join() === 'requests' && $('requestBtn').disabled, P('opens with SEND off'));
  ok([...$('requestKind').options].map((o) => o.textContent).join() === 'Bug Fix,Quality,Feature,Other', P('type menu: Bug Fix, Quality, Feature, Other'));
  A.setv($('requestText'), '  Dice button sticks  '); A.setv($('requestKind'), 'quality');
  ok(!$('requestBtn').disabled, P('SEND on once there is text'));
  A.submit('requestForm');
  ok(await waitFor(() => $('requestList').children.length === 1 && /Dice button sticks/.test($('requestList').textContent)), P('the sent request is listed'));
  const card = $('requestList').children[0];
  ok(/Quality/.test(card.textContent) && /Dice button sticks/.test(card.textContent) && $('requestText').value === '', P('card shows type and text; the field is cleared'));
  const del = [...card.querySelectorAll('button')].find((b) => /DELETE/.test(b.textContent));
  ok(!!del, P('your own request has DELETE'));
  A.click(del); A.click(del);
  ok(await waitFor(() => $('requestList').children.length === 1 && /No requests/.test($('requestList').textContent)), P('two taps delete it'));
  // a dev: marks and deletes anyone's
  const V = devices.ava;
  A.setv($('requestText'), 'Another one'); A.submit('requestForm');
  await waitFor(() => $('requestList').children.length === 1 && /Another one/.test($('requestList').textContent));
  V.go('requests'); await wait(); V.go('home'); await wait(); V.go('requests');
  ok(await waitFor(() => V.$('requestList').children.length === 1), P('another account sees the request'));
  ok(!V.$('requestList').querySelector('button'), P('a non-dev sees no buttons on someone else\'s request'));
  await makeDev(V);
  V.go('home'); await wait(); V.go('requests');
  const q = await waitFor(() => V.$('requestList').querySelector('[data-status="queued"]'));
  ok(!!q && /OPEN/.test(V.$('requestList').textContent), P('a dev sees status buttons; it starts OPEN'));
  V.click(q);
  ok(await waitFor(() => /QUEUED/.test(V.$('requestList').children[0].textContent) && V.$('requestList').querySelector('[data-status="queued"]').getAttribute('aria-pressed') === 'true'), P('a dev marks it queued'));
  ok((await (async () => { const b = V.w.BSHBackend.create(V.w.BSH_CONFIG); await b.init(); return b.listRequests(); })())[0].status === 'queued', P('the mark is stored'));
  const dd = [...V.$('requestList').querySelectorAll('button')].find((b) => /DELETE/.test(b.textContent));
  ok(!!dd, P('a dev can delete anyone\'s'));
  V.click(dd); V.click(dd);
  ok(await waitFor(() => /No requests/.test(V.$('requestList').textContent)), P('the dev deleted it'));
}
(async () => {
  const accounts = async (url, extra) => { const w = {}; for (const [n, u] of Object.entries(USERS)) { const A = api(await boot({ supabaseUrl: url, ...extra })); await A.signUp(u); w[n] = A; } return w; };
  const shared = {};
  await scenario('local', await accounts(undefined, { shared }), () => { const a = JSON.parse(shared['bsh.accounts']); a[USERS.ava.email].dev = true; shared['bsh.accounts'] = JSON.stringify(a); });
  const m = await createMock();
  await scenario('supabase', await accounts(m.url), () => { m.db.devs.add(m.db.profiles.find((p) => p.username === 'ava_3').id); });
  const sh2 = {};
  await screen(await accounts(undefined, { shared: sh2 }), 'local', () => { const a = JSON.parse(sh2['bsh.accounts']); a[USERS.ava.email].dev = true; sh2['bsh.accounts'] = JSON.stringify(a); });
  const m2 = await createMock();
  await screen(await accounts(m2.url), 'supabase', () => { m2.db.devs.add(m2.db.profiles.find((p) => p.username === 'ava_3').id); });
  m2.close(); m.close(); done();
})();
