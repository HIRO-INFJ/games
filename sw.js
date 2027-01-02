// オフラインでも遊べるようにする係。一覧のスイッチを入れた人の端末でだけ動く（stats.js が呼び出す）。
// ネットがあるときは必ず新しい版を出し、つながらないときだけ端末に保存した版を出す。
// ゲームやファイルを足したり消したりしたら、下の FILES も直す（1つでも読めないと、保存の更新が全部止まる）。
const FILES = [
  '/', '/stats.js', '/favicon.png', '/manifest.webmanifest', '/icon-180.png', '/icon-192.png', '/icon-512.png', '/privacy/',
  '/slot-hero/', '/slot-hero/sprites.js', '/slot-hero/core.js', '/slot-hero/story.js', '/slot-hero/ui.js',
  '/fuda-no-meikyu/', '/purutto-rensa/', '/rune-sweeper/', '/shadow-fort/', '/yoake-no-tou/',
  '/tenth-day-island/', '/space-salvage/', '/maou-quest/',
  ...['slot-hero', 'sinking-spaceship', 'fuda-no-meikyu', 'purutto-rensa', 'rune-sweeper', 'shadow-fort',
    'yoake-no-tou', 'tenth-day-island', 'space-salvage', 'maou-quest'].map(n => `/shots/${n}.webp`),
];
const PAGE = 'hg-page-', FONT = 'hg-font', DONE = '/__done';   // 保存場所の名前。DONE は全部そろった印
const WAIT = 5000;             // 電波が弱いとき、保存した版に切りかえるまでの時間
const AGAIN = 6 * 3600e3;      // 変わっていなくても、保存を見直す間隔
const known = new Set(FILES);
const fromSaved = new Set();   // 保存した版で開いた画面。部品も保存した版でそろえ、新旧が混ざらないようにする

const tag = r => (r.headers.get('etag') || r.headers.get('last-modified') || '').replace(/^W\//, '');
const keyOf = url => url.pathname.replace(/\/index\.html$/, '/');

// 全部そろっている保存のうち、いちばん新しいもの
async function current() {
  for (const n of (await caches.keys()).filter(n => n.startsWith(PAGE)).sort().reverse()) {
    const c = await caches.open(n);
    if (await c.match(DONE)) return { c, n, at: +n.slice(PAGE.length) };
  }
  return null;
}
async function saved(key) { const s = await current(); return s && s.c.match(key); }

let stop = new AbortController();   // スイッチを切ったとき、途中の保存もやめる

// 全ファイルを新しい保存場所に取りなおす。全部そろってから切りかえるので、途中で切れても前の版が残る
let running = null;
function refresh() {
  const { signal } = stop;
  return running || (running = (async () => {
    const got = await Promise.all(FILES.map(async f => {
      const r = await fetch(f, { cache: 'no-cache', signal });
      if (!r.ok || r.redirected) throw new Error(`${f} ${r.status}`);
      return [f, r];
    }));
    const name = PAGE + Date.now(), c = await caches.open(name);
    try {
      await Promise.all(got.map(([f, r]) => c.put(f, r)));
      signal.throwIfAborted();
      await c.put(DONE, new Response('ok'));
    } catch (e) { await caches.delete(name); throw e; }
    for (const n of await caches.keys()) if (n.startsWith(PAGE) && n !== name) await caches.delete(n);
  })().finally(() => { running = null; }));
}

// ページが使う文字の形のうち、実際に出てくる字のぶんだけを保存する
let fonting = null;
function saveFonts() {
  const { signal } = stop;
  return fonting || (fonting = (async () => {
    const s = await current(); if (!s) return;
    const box = await caches.open(FONT), want = new Set();
    for (const f of FILES.filter(f => f.endsWith('/'))) {
      let text = await (await s.c.match(f)).text();
      const sheets = [...text.matchAll(/href="(https:\/\/fonts\.googleapis\.com\/css2[^"]+)"/g)].map(m => new URL(m[1].replace(/&amp;/g, '&')).href);
      if (!sheets.length) continue;
      for (const j of FILES.filter(j => f !== '/' && j.startsWith(f) && j.endsWith('.js'))) text += await (await s.c.match(j)).text();
      const chars = [...new Set(text)].map(c => c.codePointAt(0));
      for (const u of sheets) {
        const r = await fetch(u, { signal }); if (!r.ok) throw new Error('font css');
        const css = await r.clone().text();
        want.add(u);
        for (const [face] of css.matchAll(/@font-face\s*{[^}]*}/g)) {
          const src = face.match(/url\(["']?(https:\/\/fonts\.gstatic\.com\/[^"')]+)/), ur = face.match(/unicode-range:([^;}]*)/);
          if (!src) continue;
          const ranges = ur && [...ur[1].matchAll(/U\+([0-9a-f]+)(?:-([0-9a-f]+))?/gi)].map(m => [parseInt(m[1], 16), parseInt(m[2] || m[1], 16)]);
          if (!ranges || chars.some(c => ranges.some(([a, z]) => a <= c && c <= z))) want.add(src[1]);
        }
        await box.put(u, r);
      }
    }
    const have = new Set((await box.keys()).map(q => q.url)), todo = [...want].filter(u => !have.has(u));
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let u; (u = todo.pop());) { const r = await fetch(u, { signal }); if (!r.ok) throw new Error('font'); signal.throwIfAborted(); await box.put(u, r); }
    }));
    for (const q of await box.keys()) if (!want.has(q.url)) await box.delete(q);
  })().finally(() => { fonting = null; }));
}

const soon = (p, ms) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error('slow')), ms))]);

async function page(e, url) {
  const key = keyOf(url), nav = e.request.mode === 'navigate', hit = await saved(key);
  if (hit && !nav && fromSaved.has(e.clientId)) return hit;
  const net = fetch(e.request);
  try {
    const r = await (hit ? soon(net, WAIT) : net);
    if (r.status >= 500 && hit) throw new Error('server');
    if (hit && r.ok && tag(r) !== tag(hit)) refresh().catch(() => {});   // 新しい版が出ていたら、保存も取りなおす
    return r;
  } catch (err) {
    net.catch(() => {});
    if (!hit) throw err;
    if (nav && e.resultingClientId) fromSaved.add(e.resultingClientId);
    return hit;
  }
}
async function font(e, url) {
  const hit = await caches.match(url.href, { cacheName: FONT, ignoreVary: true });
  if (!hit) return fetch(e.request);
  if (url.host === 'fonts.gstatic.com') return hit;   // 文字の形は同じURLなら中身が変わらない
  try { return await soon(fetch(e.request), WAIT); } catch (_) { return hit; }
}

self.addEventListener('install', () => self.skipWaiting());   // ここでは保存しない。保存は 'save' を受けてから
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    if (known.has(keyOf(url))) e.respondWith(page(e, url).finally(() => { if (running) e.waitUntil(running.catch(() => {})); }));
    else if (e.request.mode === 'navigate' && known.has(url.pathname + '/')) {
      e.respondWith(fetch(e.request).catch(() => Response.redirect(url.pathname + '/' + url.search)));
    }
    // そのほか（記録の引っ越し move/ や計測）には手を出さない
  } else if (url.host === 'fonts.googleapis.com' || url.host === 'fonts.gstatic.com') e.respondWith(font(e, url));
});
// stats.js からの知らせ。'save'＝保存する（スイッチが入っている間、ページを開くたびに来る）、'off'＝全部消す
self.addEventListener('message', e => {
  const say = t => e.source && e.source.postMessage(t);
  if (e.data === 'save') e.waitUntil((async () => {
    if (stop.signal.aborted) { await Promise.allSettled([running, fonting]); stop = new AbortController(); }
    const { signal } = stop, s = await current();
    if (!s || Date.now() - s.at > AGAIN) await refresh().catch(() => {});
    await saveFonts().catch(() => {});
    if (!signal.aborted) say(await current() ? 'saved' : 'failed');
  })());
  if (e.data === 'off') e.waitUntil((async () => {
    stop.abort();
    await Promise.allSettled([running, fonting]);
    for (const n of await caches.keys()) if (n.startsWith('hg-')) await caches.delete(n);
    say('removed');
  })());
});
