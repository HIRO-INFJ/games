// 画面・演出・音。ルールは core.js
{
const C = Core, fmt = C.fmt, $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const KIND = { atk: 'こうげき', def: 'ぼうぎょ', heal: 'かいふく', coin: 'コイン', self: 'じばく', bell: 'ベル' };
const pic = a => SPRITES[a] ? `<canvas class="px" data-s="${a}"></canvas>` : a.includes('.') && a[0] !== '<' ? `<img src="${a}" alt="">` : a, art = id => pic((C.info(id) || C.FOES[id]).art);
const nth = f => `第${(f / C.SIZE | 0) + 1}章`, last = f => f % C.SIZE === C.SIZE - 1;
// ---- ドット絵（1秒12コマ）。新しく置かれた絵はその場で、あとは一定の間隔で描く ----
let frame = 0;
SPRITES.king = SPRITES.archdemon;      // 大魔王は、大あくまの色ちがい（色は index.html）
function paint(c) {
  const p = SPRITES[c.dataset.s](c.dataset.s === 'coin' ? 0 : frame);   // コインは横向きだと読めないので正面で止める
  if (c.width !== p.width) c.width = c.height = p.width;
  const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); x.drawImage(p, 0, 0);
}
const paintAll = el => el.querySelectorAll('.px').forEach(paint);
new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType === 1) n.matches('.px') ? paint(n) : paintAll(n); }))).observe(document.body, { childList: true, subtree: true });
if (!calm) setInterval(() => { if (!document.hidden) { frame++; paintAll(document); } }, 1000 / 12);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const store = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem(k)); localStorage.setItem(k, JSON.stringify(v)); } catch { return null; } };
let S, view, busy = false, running = [], rec;
const blank = () => ({ wins: 0, max: 0, best: 0, met: [], mute: !!rec?.mute, gems: [], builds: {}, read: [], king: 0 }); rec = blank();      // 記録
let clock = Date.now();
const save = () => { const t = Date.now(); S.sec = (S.sec || 0) + Math.min(30, (t - clock) / 1000); clock = t;   // 遊んだ時間。置きっぱなしは30秒までしか数えない
  store('slot-hero-run', S); store('slot-hero-rec', rec); };

// ---- 音 ----
let ac;
function tone(f, at = 0, len = .12, type = 'square', vol = .05, to = f) {
  if (rec.mute || !ac) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
  o.type = type; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(to, t + len);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + len);
  o.connect(g).connect(ac.destination); o.start(t); o.stop(t + len);
}
const tune = (notes, gap = .09, len = .18, vol = .05) => notes.forEach((n, i) => tone(440 * 2 ** (n / 12), i * gap, len, 'square', vol));
const SE = {
  lever: () => tone(180, 0, .15, 'sawtooth', .05, 420), stop: i => tone(300 + i * 90, 0, .09, 'triangle', .16, 160),
  tick: i => tone(260 + i * 32, 0, .07, 'square', .035), pair: () => tune([3, 7, 10]), triple: () => tune([3, 7, 10, 15, 10, 15, 19, 22], .08, .25, .06),
  hit: () => tone(200, 0, .2, 'sawtooth', .09, 45), hurt: () => tone(130, 0, .28, 'square', .07, 50), coin: () => tune([14, 19], .06, .2, .04),
  heal: () => tune([0, 4, 7, 12], .07, .2, .03), fever: () => tune([3, 3, 3, 7, 10, 7, 10, 15, 19, 22, 27], .1, .3, .06), ally: () => tune([7, 12, 16, 19, 24], .11, .35, .06), lose: () => tune([3, 1, -2, -6], .22, .4),
};
const wake = () => { try { ac ||= new AudioContext(); ac.resume(); } catch {} };
const buzz = p => { try { navigator.vibrate?.(p); } catch {} };

// ---- 紙ふぶき・コイン ----
const cv = $('fx'), cx = cv.getContext('2d'); let bits = [], raf = 0;
function burst(n, kind, x = innerWidth / 2, y = innerHeight * .5) {
  if (calm) return;
  cv.width = innerWidth; cv.height = innerHeight;
  const col = ['#ffd23f', '#ff6b57', '#7be0d0', '#fff4d9', '#ff9d2e'];
  for (let i = 0; i < n && bits.length < 320; i++) {
    const a = -Math.PI * (.15 + Math.random() * .7), v = 5 + Math.random() * 12;
    bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 1.25, r: 4 + Math.random() * 6, s: Math.random() * 6, c: kind === 'coin' ? '#ffd23f' : col[i % 5], coin: kind === 'coin' });
  }
  if (!raf) raf = requestAnimationFrame(draw);
}
let drawn = 0;
function draw(now) {
  const k = Math.min(3, (now - drawn) / 16.7 || 1); drawn = now;
  cx.clearRect(0, 0, cv.width, cv.height);
  for (const b of bits) {
    b.vy += .42 * k; b.x += b.vx * k; b.y += b.vy * k; b.s += .2 * k;
    cx.fillStyle = b.c; cx.beginPath();
    const w = Math.abs(Math.cos(b.s)) * b.r + 1;
    if (b.coin) { cx.ellipse(b.x, b.y, w * 1.3, b.r * 1.3, 0, 0, 7); cx.fill(); cx.strokeStyle = '#a86b00'; cx.lineWidth = 2; cx.stroke(); } else cx.fillRect(b.x, b.y, w * 1.6, b.r);
  }
  bits = bits.filter(b => b.y < cv.height + 20);
  raf = bits.length ? requestAnimationFrame(draw) : 0;
  if (!raf) cx.clearRect(0, 0, cv.width, cv.height);
}
async function play(el, frames, opt) {   // 裏のタブでも止まらないよう、時間切れでも進める
  const a = el.animate(frames, { fill: 'forwards', ...opt, duration: calm ? 1 : opt.duration });
  running.push(a);
  await Promise.race([a.finished.catch(() => {}), sleep((calm ? 1 : opt.duration) + 250)]);
  running = running.filter(x => x !== a);
}
const shake = (el, p = 8) => calm || el.animate([0, -p, p, -p * .6, p * .6, 0].map(x => ({ transform: `translateX(${x}px)` })), 340);
async function banner(text, ms = 1000) {
  $('banner').textContent = text;
  await play($('banner'), [{ opacity: 0, transform: 'scale(2.2)' }, { opacity: 1, transform: 'scale(1)', offset: .18 }, { opacity: 1, transform: 'scale(1.06)', offset: .8 }, { opacity: 0, transform: 'scale(1.2)' }], { duration: ms });
}
function num(box, text, color, size = 34, dx = 0) {      // 桁が多いときは、はみ出さない大きさにする
  const e = document.createElement('div'); e.className = 'num'; if (typeof text === 'number') text = text.toLocaleString('ja-JP'); e.textContent = text; size = Math.min(size, $(box).clientWidth * .8 / (text.length * .68)); e.style.color = color; e.style.fontSize = size + 'px'; $(box).append(e);
  e.animate([{ transform: `translate(calc(-50% + ${dx}px),10px) scale(.4)` }, { transform: `translate(calc(-50% + ${dx}px),-16px) scale(1.15)`, offset: .25 }, { transform: `translate(calc(-50% + ${dx}px),-26px)`, opacity: 1, offset: .75 }, { transform: `translate(calc(-50% + ${dx}px),-50px)`, opacity: 0 }], 1100);
  setTimeout(() => e.remove(), 1080);
}

// ---- リール ----
const cell = (id, win) => `<div class="cell${win ? ' win' : ''}">${art(id)}</div>`;
const col = i => [S.top[i], S.reels[i], S.bot[i]];      // 縦1本（上・中・下）
const at = n => ({ transform: `translateY(calc(var(--c)*-1*(${n} + var(--off))))` });
const three = (c, pool) => c.map((id, i) => cell(id || C.pick(pool, Math.random), i === 1)).join('');
const still = (el, c, pool) => { const s = el.querySelector('.strip'); s.getAnimations().forEach(a => a.cancel()); s.innerHTML = three(c, pool); s.style.transform = at(0).transform; };
async function roll(el, c, pool, ms, n) {
  const s = el.querySelector('.strip'); let h = three(c, pool);
  for (let i = 0; i < n; i++) h += cell(C.pick(pool, Math.random));
  s.innerHTML = h;
  await play(s, [at(n), at(0)], { duration: ms, easing: ms > 2000 ? 'cubic-bezier(.1,.75,.25,1)' : 'cubic-bezier(.2,.6,.3,1.04)' });
}
// そろった絵柄を光らせ、3つそろった並びに線を引く
const ROW = [1, 0, 2], LINE = ['中段', '上段', '下段', '斜め', '斜め', '山形', '谷形'];
function light(hits) {
  document.querySelectorAll('.hot').forEach(e => e.classList.remove('hot'));
  const g3 = C.mask(S); let d = '';
  for (const h of hits) {
    const rows = C.LINES[h.l];
    rows.forEach((r, i) => { if (h.n === 3 || g3[r][i] === h.id || C.wild(S, g3[r][i])) reels[i].querySelector('.strip').children[ROW[r]]?.classList.add('hot'); });
    if (h.n === 3) d += `M5 ${ROW[rows[0]] * 100 + 50}L150 ${ROW[rows[1]] * 100 + 50}L295 ${ROW[rows[2]] * 100 + 50}`;
  }
  document.querySelectorAll('#lines path').forEach(p => p.setAttribute('d', d));
}
const reels = [0, 1, 2].map(i => { const b = document.createElement('button'); b.className = 'reel'; b.id = 'reel' + i; b.dataset.k = i + 1; b.innerHTML = '<div class="strip"></div>'; b.onclick = e => { e.stopPropagation(); busy ? hurry() : again(i); }; $('reels').append(b); return b; });
$('reels').insertAdjacentHTML('beforeend', '<svg id="lines" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true"><path/><path/></svg>');
const hurry = () => running.forEach(a => { try { a.finish(); } catch {} });
$('cab').addEventListener('click', e => { if (busy && e.target.id !== 'go') hurry(); });

// ---- 表示 ----
function scenery(svg, ch) { if (svg.dataset.ch === `${ch}`) return; svg.dataset.ch = ch; svg.innerHTML = Tale.BG[ch].replace(/(url\(#|id=")/g, `$1${svg.parentNode.id}`); }
// のろい：敵の名前の下に出し、入れかわったら光らせる
let cursed = '';
function curseShow() {
  const k = C.curse(S), on = k && view.foe > 0, x = C.CURSE[k], key = on ? `${S.floor}-${S.foe.turn}-${k}` : '';
  $('curse').textContent = on ? x.text(S) : '';
  $('foe').dataset.form = C.form(S); $('fb').parentNode.classList.toggle('forms', !!C.FOES[S.floor].forms);
  $('reels').classList.toggle('midonly', !busy && k === 'line');
  if (key && key !== cursed && !calm) $('curse').animate([{ transform: 'scale(.4)', opacity: 0 }, { transform: 'scale(1.3)', opacity: 1 }, { transform: 'none' }], 450);
  cursed = key;
}
function render() {
  const F = C.FOES[S.floor], choose = S.phase === 'choose' && !busy;
  $('floors').innerHTML = Array.from({ length: C.SIZE }, (_, i) => `<i class="${i < S.floor % C.SIZE ? 'done' : i === S.floor % C.SIZE ? 'now' : ''}"></i>`).join('');
  $('foename').textContent = `${nth(S.floor)}${last(S.floor) ? ' ボス' : ` ${S.floor % C.SIZE + 1}戦目`}　${F.name}`; $('trait').textContent = F.trait && !(F.trait === 'lock' && C.curse(S)) ? C.TRAIT[F.trait](S) : '';
  curseShow();
  scenery($('scene').querySelector('svg'), C.CH(S));
  $('foe').firstElementChild.innerHTML = art(S.floor); $('foe').style.opacity = view.foe ? 1 : 0;
  $('fb').style.transform = `scaleX(${view.foe / F.hp})`; $('ft').textContent = `${fmt(view.foe)} / ${fmt(F.hp)}`;
  $('hb').style.transform = `scaleX(${view.hp / S.max})`; $('ht').textContent = `${fmt(view.hp)} / ${fmt(S.max)}`;
  $('coin').innerHTML = `${art('coin')} ${view.coin}`;
  $('plan').innerHTML = `次の攻撃<b>${fmt(choose ? C.blow(S, C.outcome(S)) : C.hit(S))}</b>`;
  $('party').innerHTML = S.party.map(p => `<div>${art(p.id)}<small>Lv${p.lv}</small></div>`).join('') || '<div class="none">ベルを2つそろえると仲間が来る</div>';
  document.body.classList.toggle('fever', S.fever > 0); document.body.classList.toggle('rows3', C.tall(S));
  light(choose ? C.outcome(S).hits : []);
  $('gauge').innerHTML = S.fever ? `<span>フィーバー中！</span><b>あと${S.fever}回転　効果${C.BOOST[C.CH(S)]}倍${C.calm(S) ? '' : '・ドクロなし'}</b>` : '<span>フィーバーまで</span>' + Array.from({ length: C.GAUGE }, (_, i) => `<i class="${i < S.gauge ? 'on' : ''}"></i>`).join('');
  $('gems').innerHTML = S.gems.map(g => `<button data-g="${g}" aria-label="${C.GEM[g].name}">${pic(C.GEM[g].art)}</button>`).join('') || '<span>まだない</span>';
  $('gems').querySelectorAll('button').forEach(b => b.onclick = () => { if (!busy) owned(); });
  $('chips').innerHTML = C.faces(S).map(([id, n]) => `<span>${art(id)} ${C.info(id).name}${C.power(S, id) > 1 ? ' ' + fmt(C.power(S, id)) : ''} ×${n}</span>`).join('');
  const g = choose ? C.groups(C.mask(S)[0], S) : null;
  reels.forEach((r, i) => {
    const id = S.reels[i], k = C.wild(S, id) ? g?.as : id;
    r.classList.toggle('can', choose && C.canReroll(S, i)); r.classList.toggle('stuck', S.phase !== 'lose' && C.locked(S, i)); r.classList.toggle('sealed', S.phase !== 'lose' && C.sealed(S, i));
    r.classList.toggle('hit', !!g && (g.jackpot || (k && !C.sealed(S, i) && good(k) && g.n[k] > 1)));
    r.setAttribute('aria-label', `${i + 1}本目 ${C.info(id).name}${choose && C.canReroll(S, i) ? '。押すと回し直す' : ''}`);
  });
  $('go').disabled = busy; $('go').textContent = S.phase === 'choose' ? 'これで決まり' : S.fever ? 'フィーバーで回す！' : '回す';
  if (busy) return;
  if (choose) {
    const o = C.outcome(S), kill = C.kills(S, o), b = C.blow(S, o), t = Math.max(0, b - o.def) + o.self;
    const parts = Object.keys(KIND).filter(k => o[k] && !(k === 'bell' && !o.joins)).map(k => k === 'bell' ? '仲間が来る！' : `${KIND[k]} ${fmt(o[k])}`);
    $('say').innerHTML = `<em>${o.jackpot ? '777！' : parts.join('　') || 'なにも起きない'}</em><br>${kill ? 'これで倒せる！' : o.atk >= S.foe.hp - C.wall(S) ? '魔王の姿が変わる！' : o.stun ? '敵はひるむ！' : `受けるダメージ ${fmt(t)}`}　${S.free ? `リールを押すと${C.tall(S) ? '縦1本' : '1本'}回し直せる（無料）` : S.coin >= C.cost(S) ? `回し直しはコイン${C.cost(S)}枚` : ''}`;
  } else $('say').innerHTML = C.curse(S) ? `<em>のろい「${C.CURSE[C.curse(S)].name}」</em><br>この回は、${C.CURSE[C.curse(S)].text(S)}` : S.fever ? `<em>効果${C.BOOST[C.CH(S)]}倍のチャンス！</em>` : C.tall(S) ? `中段は2つから。ほかの${C.open(S).length - 1}本は3つで3倍` : 'そろえるほど強くなる。2つで3倍、3つで6倍';
}
const sync = () => { view = { hp: S.hp, foe: S.foe.hp, coin: S.coin }; render(); };

// ---- 遊びの流れ ----
const good = id => C.kind(S, id) !== 'self';
const isReach = two => { const g = C.groups(two, S); return g.as ? true : two[0] === two[1] && good(two[0]); };
// skip 番目のリールを残して、あと1つでそろう並びを数える。中段以外は2本以上重なったときだけ盛り上げる
function reachCount(skip) {
  if ([0, 1, 2].some(i => C.sealed(S, i))) return 0;      // 3つそろわない回は、あおらない
  const g3 = C.grid(S); let main = 0, side = 0;
  C.open(S).forEach(l => {
    const two = C.LINES[l].map((r, i) => g3[r][i]).filter((_, i) => i !== skip), g = C.groups(two, S);
    if (!l) main = isReach(two) ? 1 : 0; else if (two.every(x => C.wild(S, x)) || Object.keys(g.n).some(id => good(id) && g.n[id] === 2)) side++;
  });
  return main || side > 1 ? main + side : 0;
}
async function suspense(el, c, pool, n) {
  const t = ['', 'リーチ！', 'ダブルリーチ！', 'トリプルリーチ！'][n] || '激アツリーチ！';
  document.body.classList.add('reach'); el.classList.add('last'); $('say').innerHTML = `<em>${t}</em>`; banner(t, 800);
  let on = true, i = 0; (async () => { while (on) { SE.tick(i++); await sleep(Math.min(260, 70 + i * 9)); } })();
  await roll(el, c, pool, 2600, 34);
  on = false; document.body.classList.remove('reach'); el.classList.remove('last');
}
async function cheer() {
  const o = C.outcome(S), full = o.hits.filter(h => h.n === 3); light(o.hits);
  if (o.jackpot) { burst(200, 'coin'); SE.fever(); buzz([80, 40, 80, 40, 200]); shake($('cab'), 14); await banner('777\n大当たり！', 2200); burst(120); }
  else if (o.best === 3) { burst(Math.min(260, 110 * full.length)); SE.triple(); buzz([40, 30, 90]); shake($('cab')); await banner(full.length > 1 ? `${full.length}ライン\n同時！` : full[0].l ? `${LINE[full[0].l]}で\nそろった！` : 'そろった！', full.length > 1 ? 1500 : 1100); }
  else if (o.best === 2) { SE.pair(); buzz(25); }
}
async function spin() {
  const pool = C.faces(S); C.spin(S); busy = true; save(); render(); $('say').textContent = ''; SE.lever();
  const reach = reachCount(2);
  const third = reach ? null : roll(reels[2], col(2), pool, 1150, 22);
  if (reach) still(reels[2], [0, 'seven', 0], pool);
  await Promise.all([roll(reels[0], col(0), pool, 550, 12).then(() => SE.stop(0)), roll(reels[1], col(1), pool, 850, 17).then(() => SE.stop(1))]);
  await (reach ? suspense(reels[2], col(2), pool, reach) : third); SE.stop(2);
  await cheer(); busy = false; render();
}
async function again(i) {
  if (busy || !C.canReroll(S, i)) return;
  wake(); busy = true; const pool = C.faces(S), reach = reachCount(i);
  C.reroll(S, i); view.coin = S.coin; save(); render(); SE.lever();
  if (reach) await suspense(reels[i], col(i), pool, reach); else await roll(reels[i], col(i), pool, 700, 14);
  SE.stop(2); await cheer(); busy = false; render();
}
async function act() {
  busy = true; const r = C.resolve(S), now = { ...S }; save(); $('go').disabled = true; reels.forEach(e => e.classList.remove('can', 'hit')); light([]);
  const bar = () => { $('fb').style.transform = `scaleX(${view.foe / C.FOES[S.floor].hp})`; $('ft').textContent = `${fmt(view.foe)} / ${fmt(C.FOES[S.floor].hp)}`; $('hb').style.transform = `scaleX(${view.hp / S.max})`; $('ht').textContent = `${fmt(view.hp)} / ${fmt(S.max)}`; $('coin').innerHTML = `${art('coin')} ${view.coin}`; };
  rec.max = Math.max(rec.max, r.atk);
  if (r.atk) { view.foe = now.foe.hp - (r.regen || 0); SE.hit(); const big = Math.min(1, r.atk / C.FOES[S.floor].hp * 2); shake($('foe'), 6 + 18 * big); num('scene', r.atk, '#ffd23f', 36 + 54 * big); bar(); await sleep(450); }
  if (r.heal) { view.hp = Math.min(S.max, view.hp + r.heal); SE.heal(); num('cab', '+' + fmt(r.heal), '#9ff0b8', 32, -90); bar(); await sleep(260); }
  if (r.coin || r.bonus) { view.coin = now.coin + (r.stolen || 0); SE.coin(); const q = $('coin').getBoundingClientRect(); burst(10 + r.coin * 2, 'coin', q.x, q.y); bar(); await sleep(260); }
  if (!now.foe.hp) {
    $('foe').style.opacity = 0; burst(r.bonus ? 120 : 50, r.bonus ? 'coin' : '', innerWidth * (innerWidth < 900 ? .5 : .25), $('foe').getBoundingClientRect().bottom); buzz(60);
    if (r.bonus) { SE.triple(); await banner(`オーバーキル！\nコイン+${r.bonus}`, 1400); } else await sleep(500);
  } else if (r.blow) {
    await sleep(120); $('foe').animate([{ transform: 'none' }, { transform: 'translateY(26px) scale(1.18)' }, { transform: 'none' }], 300);
    if (r.taken) { SE.hurt(); shake($('cab')); buzz(40); num('cab', '-' + fmt(r.taken), '#fff', 40); } else { tone(700, 0, .12, 'triangle', .12); num('cab', 'ぼうぎょ成功！', '#7be0d0', 28); }
  }
  if (r.form) {
    $('foe').dataset.form = r.form; SE.fever(); buzz([60, 40, 120]); burst(80); shake($('foe'), 20);
    await banner(r.form === 2 ? '魔王\n最後の姿！' : '魔王が\n姿を変えた！', 1500);
  }
  if (r.stun && now.foe.hp) num('scene', 'ひるんだ！', '#7be0d0', 30);
  if (r.interest) { num('cab', `お札 コイン+${r.interest}`, '#ffd23f', 26); SE.coin(); }
  for (const id of r.grew) { num('cab', `${C.ALLY[id].name} Lv+1`, '#9ff0b8', 28); SE.ally(); await sleep(350); }
  if (r.self) num('cab', `ドクロ -${fmt(r.self)}`, '#fff', 28, 90);
  const quirk = r.stolen ? `コイン -${r.stolen}` : r.regen ? `さいせい +${fmt(r.regen)}` : r.drained ? 'ゲージ -1' : '';
  if (quirk) { num('scene', quirk, '#ffb3a8', 26); tone(300, 0, .2, 'sawtooth', .05, 180); }
  view.hp = now.hp; view.foe = now.foe.hp; view.coin = now.coin; bar(); await sleep(450);
  while (S.calls || S.guest) { await meet(); render(); }
  if (r.feverStart && S.phase !== 'lose' && S.phase !== 'win') { document.body.classList.add('fever'); burst(150); SE.fever(); buzz([50, 40, 50, 40, 150]); await banner('フィーバー！', 1700); }
  busy = false; save(); sync(); phase();
}
$('go').onclick = () => { if (busy) return; wake(); S.phase === 'ready' && !S.offer ? spin() : S.phase === 'choose' ? act() : phase(); };

// ---- 小窓 ----
const D = $('dlg'); D.addEventListener('cancel', e => e.preventDefault());
let openedAt = 0;
const open = html => { openedAt = Date.now(); D.innerHTML = html; if (!D.open) D.showModal(); D.scrollTop = 0; };
const skill = (id, lv) => { const a = C.ALLY[id]; return `${KIND[a.kind]} ${fmt((a.base + a.step * (lv - 1)) * C.big(S, id))}`; };
// 2つから選ぶ→確定。連打では決まらない。list は [ボタンの中身, 確定ボタンの文字]
const decide = (box, list, idle) => new Promise(done => {
  box.insertAdjacentHTML('beforeend', `<div class="two">${list.map(([h], i) => `<button data-k="${i + 1}" aria-pressed="false">${h}</button>`).join('')}</div><button class="main" id="ok" data-k="Space" disabled>${idle}</button>`);
  const ok = box.querySelector('#ok'), b = [...box.querySelectorAll('.two button')]; let sel = -1;
  b.forEach((x, i) => x.onclick = () => { b.forEach(y => y.setAttribute('aria-pressed', y === x)); sel = i; ok.disabled = false; ok.textContent = list[i][1]; ok.scrollIntoView({ block: 'nearest' }); });
  ok.onclick = () => done(sel);
});
async function meet() {      // 仲間スロットを1回。返事を待っている仲間がいれば、その続きから
  const j = S.guest ? { id: S.guest, lv: 1, fresh: true } : C.call(S), a = C.ALLY[j.id], bones = j.id === 'bones', rare = bones || j.id === 'dragon'; save();
  open('<h2>仲間スロット！</h2><div class="reel" id="allyreel"><div class="strip"></div></div><div id="who" aria-live="polite" style="min-height:130px">だれが来るかな…</div>');
  const pool = (j.pool || Object.keys(C.ALLY)).map(k => [k, C.ALLY[k].rate]);
  if (j.pool) {
    let on = true, i = 0; (async () => { while (on) { SE.tick(i++); await sleep(60 + i * 8); } })();
    await roll($('allyreel'), [0, j.id, 0], pool, 2400, 30); on = false;
  } else still($('allyreel'), [0, j.id, 0], pool);
  openedAt = Date.now();
  if (!rec.met.includes(j.id)) rec.met.push(j.id);
  SE.ally(); if (rare) SE.fever(); buzz([40, 30, 80]);
  $('allyreel').querySelector('.win').animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)' }, { transform: 'scale(1)' }], 500);
  if (j.fresh) {
    const n = C.faces({ ...S, fever: 0 }).reduce((t, f) => t + f[1], 0), out = C.swap(S), lv = out ? out.lv : 1, m = C.faces({ ...S, fever: 0, party: [...S.party.filter(p => p !== out), { id: j.id, lv }] }).reduce((t, f) => t + f[1], 0), coin = C.farewell(S);
    $('who').innerHTML = `<h2>${rare ? '激レア！ ' : ''}${a.name}が来た！</h2><p>${skill(j.id, lv)}。${bones ? '<b>いっしょにいる間、ドクロで傷つかず、ガイコツと同じ強さで攻撃する。ドクロもふやせる</b>' : ''}${bones ? '<br>' : ''}仲間 ${S.party.length} / ${C.pals(S)}匹</p>`;
    const yes = await decide($('who'), [[out ? `<b>${C.ALLY[out.id].name}と入れかえる</b>Lv${lv}を引きつぐ。${C.ALLY[out.id].name}とはお別れ` : `<b>仲間にする</b>リールの絵柄が${n}→${m}個。ほかの絵柄は出にくくなる`, `${a.name}を仲間にする`], [`<b>見送る</b>リールはそのまま。${coin ? `コイン+${coin}` : 'コインは満タン'}`, `${a.name}を見送る`]], 'どうするか選ぶ') === 0;
    C.welcome(S, yes); if (!yes && coin) SE.coin(); view.coin = S.coin; save();
  } else {
    $('who').innerHTML = `<h2>${rare ? '激レア！ ' : ''}${a.name}が Lv${j.lv} に！</h2><p>${skill(j.id, j.lv)}。リールに${a.name}の絵柄が出ると、前より強く活躍する</p><button class="main" data-k="Space">いっしょに行く</button>`;
    await new Promise(r => { const b = $('who').querySelector('button'); b.onclick = r; b.focus(); });
  }
  D.close();
}
function phase() {
  if (!$('title').hidden || !K.hidden) return;
  if (S.phase === 'king') { kingShow(); return; }
  if (S.calls || S.guest) { if (!busy) (async () => { busy = true; render(); while (S.calls || S.guest) { await meet(); render(); } busy = false; save(); sync(); phase(); })(); return; }      // 途中で閉じたときの続き
  if (S.phase === 'win' && S.king === 'won') { kingWon(); return; }
  if ((S.phase === 'ready' || S.phase === 'win') && S.told < story()) { tell(); return; }
  if (S.phase === 'ready' && S.offer) { treasure(); return; }
  if (S.phase === 'reward') {
    const next = { ...S, floor: S.floor + 1 };      // 強さは、次の戦いでの数字で見せる
    const row = (t, act, cls, f) => `<h3 class="row">${t}</h3><div class="pick ${cls}">${Object.keys(C.SYM).filter(id => C.canReward(S, act, id)).map(id => `<button data-a="${act}" data-i="${id}" aria-pressed="false"><span class="a">${art(id)}</span> ${C.SYM[id].name}<br>${f(id)}</button>`).join('')}</div>`;
    const boss = last(S.floor);
    open(`<h2 tabindex="-1" autofocus>${boss ? `${nth(S.floor)} 突破！` : `${C.FOES[S.floor].name}に勝った！`}</h2><p>リールを1つ変えよう。${boss ? `HPは全回復<br><b>最大HP ${fmt(S.max)} → ${fmt(C.life(C.CH(S) + 1))}<br>自分も仲間も、強さの桁が上がる！</b>` : `HPも${fmt(C.REST * C.grow(S))}回復`}</p>` + row('1つふやす', 'add', '', id => `${S.bag[id]} → ${S.bag[id] + C.addSize(S, id)}個`) + row('強くする', 'up', 'up', id => `強さ+${fmt(C.upped(next, id) - C.power(next, id))}`) + row(C.has(S, 'scissors') ? '2個までへらす' : '1つへらす', 'cut', 'cut', id => `${S.bag[id]} → ${S.bag[id] - C.cutSize(S, id)}個`) + '<button class="main" id="ok" data-k="Space" disabled>変えたいものを選ぶ</button>');
    // 連打のまま押しても決まらないよう、選ぶ→確定の2段階
    // 数字キー：まず段（1〜3）、次に絵柄。0で段の選び直し
    const heads = [...D.querySelectorAll('.row')], keys = on => heads.forEach((h, r) => {
      if (on < 0) h.dataset.k = r + 1; else if (r === on) h.dataset.k = 0; else delete h.dataset.k;
      h.nextElementSibling.querySelectorAll('button').forEach((b, n) => { if (r === on) b.dataset.k = n + 1; else delete b.dataset.k; });
    });
    heads.forEach((h, r) => h.onclick = () => keys(h.dataset.k === '0' ? -1 : r)); keys(-1);
    let sel; const ok = $('ok'), todo = { add: '1つふやす', up: '強くする' };
    D.querySelectorAll('[data-a]').forEach(b => b.onclick = () => {
      sel?.setAttribute('aria-pressed', false); sel = b; b.setAttribute('aria-pressed', true);
      b.scrollIntoView({ block: 'nearest' }); ok.disabled = false; ok.textContent = `${C.SYM[b.dataset.i].name}を${b.dataset.a === 'cut' ? `${C.cutSize(S, b.dataset.i)}つへらす` : b.dataset.a === 'add' ? `${C.addSize(S, b.dataset.i)}つふやす` : todo[b.dataset.a]}`;
    });
    ok.onclick = () => { if (sel && C.reward(S, sel.dataset.a, sel.dataset.i)) { SE.pair(); D.close(); save(); sync(); $('foe').animate([{ transform: 'translateY(-120px)' }, { transform: 'none' }], { duration: calm ? 1 : 450, easing: 'cubic-bezier(.3,1.5,.6,1)' }); phase(); } };
  } else if (S.phase === 'win' || S.phase === 'lose') {
    const w = S.phase === 'win', again = C.canRetry(S);
    if (w) { if (!S.done) { rec.wins++; rec.best = rec.best ? Math.min(rec.best, S.spins) : S.spins; const b = C.style(S); if (b) rec.builds[b] = Math.min(rec.builds[b] || Infinity, S.spins); } SE.fever(); burst(220); } else SE.lose();
    S.done = w; save();
    const min = Math.max(1, Math.round(S.sec / 60)), pals = `<p>${S.party.length ? '仲間：' + S.party.map(p => `${art(p.id)} Lv${p.lv}`).join('　') : 'まだ仲間に会えていない'}</p>`;
    open(w ? `<div class="big">👑</div><h2>運は、世界にかえった</h2>${C.style(S) ? `<p class="sty">${pic(C.BUILD[C.style(S)].art)} ${C.BUILD[C.style(S)].name}</p>` : ''}<p>${S.spins}回転・約${min}分でクリア${S.falls ? `　復活 ${S.falls}回` : '　一度も負けなかった！'}</p>${pals}<p class="got">${S.gems.map(g => pic(C.GEM[g].art)).join('')}</p>${records()}${S.king === 'near' ? '<button class="main" id="new" data-k="Space">…スロの様子が、おかしい</button>' : '<button class="main" id="new" data-k="Space">もう1回、まわす！</button><button class="sub" id="home" data-k="0">タイトルへ</button>'}`
      : `<div class="big" style="display:grid;place-items:center">${pic(Tale.CAST.suro.art)}</div>${again ? `<h2>「はずれたら、<br>もう1回！」</h2><p>${C.FOES[S.floor].name}の残りHPは ${fmt(S.foe.hp)}<br><b>復活できるのは、1つの章で1回だけ<br>${S.coin ? `コイン${S.coin}枚を、すべて失う` : 'いまはコインがないので、失うものはない'}</b><br>リールと仲間とお宝はそのまま。敵には前の傷が残る</p>` : `<h2>冒険は、ここまで</h2><p>${nth(S.floor)}の${C.FOES[S.floor].name}に負けた<br>敵の残りHPは ${fmt(S.foe.hp)}<br>この章の復活は、もう使ってしまった<br>${S.spins}回転・約${min}分の冒険だった<br>記録と図鑑は残る</p>`}${pals}<button class="main" id="new" data-k="Space">${again ? '復活していどむ' : '最初から、もう1回！'}</button><button class="sub" id="home" data-k="0">タイトルへ</button>`);
    openedAt += 900;   // 結果を見逃さないよう、少し長めに連打を無視
    if ($('home')) $('home').onclick = showTitle;
    $('new').onclick = () => { D.close(); if (w && S.king === 'near') { kingMeet(); return; } if (!C.retry(S)) S = C.newGame(rec.king); save(); fresh(); };
  }
}
// ---- お宝 ----
const count = b => S.gems.filter(g => C.GEM[g].build === b).length;
const gemInfo = g => `<span class="ga">${pic(C.GEM[g].art)}</span><span class="gt"><b>${C.GEM[g].name}</b>${C.GEM[g].text}</span>`;
const tag = (b, n) => !b ? '<span class="tag">大魔王のお宝</span>' : `<span class="tag">${pic(C.BUILD[b].art)} ${C.BUILD[b].name} ${n} / 3</span>${n > 2 && C.BUILD[b].full ? `<span class="tag">${C.BUILD[b].full}</span>` : ''}`;
function treasure() {        // 3つから1つ。選ぶ→確定の2段階
  save();   // 再読み込みで引き直せないように
  const more = C.due(S) - S.gems.length, first = !S.gems.length;
  open(`<h2 tabindex="-1" autofocus>お宝を1つ選ぼう</h2><p>${C.rest(S) ? `<b>${C.BUILD[C.rest(S)].name}</b>も完成させると、${C.BUILD[C.EVOLVE.to].name}に進化する` : more > 1 ? `あと${more}個選べる` : first ? '同じしるし3つで、遊び方が完成' : '同じしるしを3つ集めよう'}</p><div class="gems3">${S.offer.map((g, i) => `<button data-g="${g}" data-k="${i + 1}" aria-pressed="false"${g === 'black' ? ' class="dark"' : ''}>${gemInfo(g)}${tag(C.GEM[g].build, count(C.GEM[g].build) + 1)}</button>`).join('')}</div><button class="main" id="ok" data-k="Space" disabled>ほしいお宝を選ぶ</button>`);
  let sel; const ok = $('ok');
  D.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { sel?.setAttribute('aria-pressed', false); sel = b; b.setAttribute('aria-pressed', true); b.scrollIntoView({ block: 'nearest' }); ok.disabled = false; ok.textContent = `${C.GEM[b.dataset.g].name}をもらう`; });
  ok.onclick = async () => {
    const g = sel?.dataset.g, was = S.evo, low = !C.tall(S); if (!g || !C.takeGem(S, g)) return;
    for (const x of S.gems) if (!rec.gems.includes(x)) rec.gems.push(x);
    D.close(); SE.ally(); save(); sync(); reels.forEach((r, i) => still(r, col(i), C.faces(S)));
    const b = C.GEM[g].build;
    if (low && C.tall(S)) { busy = true; render(); burst(160); SE.fever(); buzz([40, 30, 90]); shake($('cab')); await banner('リールが\n3段に！', 1900); busy = false; render(); }
    if (b && count(b) === 3) { busy = true; render(); burst(180); SE.fever(); buzz([50, 40, 50, 40, 150]); await banner(`${C.BUILD[b].name}\n完成！`, 1900); busy = false; render(); }
    if (S.evo && !was) return evolved();
    phase();
  };
}
async function evolved() {   // 2つの遊び方がそろって、上位の遊び方になった
  const E = C.EVOLVE, b = C.BUILD[E.to];
  busy = true; render(); burst(260, 'coin'); SE.fever(); buzz([80, 40, 80, 40, 300]); shake($('cab'), 12); await banner(`${b.name}に\n進化！`, 2400); busy = false; render();
  open(`<h2 tabindex="-1" autofocus>${b.name}に<br>進化！</h2><p>${E.from.map(k => C.BUILD[k].name).join('と')}を、両方きわめた。${S.gift ? `お宝を${S.gift}つまとめて手に入れた` : ''}</p><p><b>塔の魔王の、その先で…<br>「ゼロ」が、かならず待っている</b></p><div class="gems3">${Object.keys(C.GEM).filter(g => C.GEM[g].build === E.to).map(g => `<div>${gemInfo(g)}</div>`).join('')}</div><button class="main" data-k="Space">つづける</button>`);
  D.querySelector('.main').onclick = () => { D.close(); phase(); };
}
function owned() {           // 持っているお宝の説明
  const s = C.style(S);
  open(`<h2>持っているお宝</h2>${s ? `<p>いまの遊び方：<b>${C.BUILD[s].name}</b></p>` : ''}<div class="gems3">${S.gems.map(g => `<div>${gemInfo(g)}${C.GEM[g].now ? `<span class="tag">いま ${C.GEM[g].now(S)}</span>` : tag(C.GEM[g].build, count(C.GEM[g].build))}</div>`).join('')}</div><button class="main" data-k="Space">とじる</button>`);
  D.querySelector('.main').onclick = () => { D.close(); phase(); };
}
const allGems = () => Object.keys(C.GEM).length - !rec.gems.includes('black');      // 黒い7は、見つけるまで数に入れない
function book() {            // 図鑑：見つけたお宝と、クリアした遊び方
  const B = Object.keys(C.BUILD), n = B.filter(b => rec.builds[b]).length;
  open(`<h2>お宝図鑑</h2><p>お宝 ${rec.gems.length} / ${allGems()}　クリアした遊び方 ${n} / ${B.length}</p>${B.map(b => `<h3 class="bk">${pic(C.BUILD[b].art)} ${C.BUILD[b].name}${rec.builds[b] ? `<em>👑 ${rec.builds[b]}回転</em>` : ''}</h3><p class="bh">${C.BUILD[b].hint}</p><div class="gems3">${Object.keys(C.GEM).filter(g => C.GEM[g].build === b).map(g => rec.gems.includes(g) ? `<div>${gemInfo(g)}</div>` : '<div class="un">？？？　まだ見つけていない</div>').join('')}</div>`).join('')}<h3 class="bk">${rec.king ? `👑 大魔王のお宝<em>${rec.king}回たおした</em>` : '？？？'}</h3><p class="bh">${rec.king ? '冒険のはじめに、1つめのお宝として選べる' : '塔の魔王に勝ったあと、なにかが起きることがある'}</p><div class="gems3">${rec.gems.includes('black') ? `<div class="dark">${gemInfo('black')}</div>` : '<div class="un">？？？　まだ見つけていない</div>'}</div><button class="main" data-k="Space">とじる</button>`);
  D.querySelector('.main').onclick = () => { D.close(); phase(); };
}
async function grown() {   // 章が進んで強くなった
  busy = true; render(); reels.forEach((r, i) => still(r, col(i), C.faces(S))); await sleep(350);
  burst(160); SE.fever(); buzz([40, 30, 90]); shake($('cab'));
  await banner(['', '剣・盾・薬が\n強くなった！', '剣・盾・薬が\n強くなった！', '仲間が\n4人に！', 'フィーバー\n3倍に！'][C.CH(S)], 1900);
  busy = false; render();
}
// ---- 物語 ----
const K = $('talk'); let talkAt = 0, next = () => {};
const story = () => S.phase === 'win' ? C.FOES.length : Tale.STORY[S.floor] ? S.floor : -1;
async function tell() {      // いまの戦いの前（または結末）の話を流す
  const f = story(); if (rec.read.includes(f) && S.brief === undefined) S.brief = await ask();
  if (!(S.brief && rec.read.includes(f))) await talk(f); if (!rec.read.includes(f)) rec.read.push(f); S.told = f; save();
  await leave(); if (f && f % C.SIZE === 0 && S.phase === 'ready') await grown(); phase();
}
// 2周目から：読んだ話をまとめて飛ばすか、冒険のはじめに1回だけ聞く
const ask = () => new Promise(ok => {
  open('<h2>お話はどうする？</h2><p>前に読んだお話を、この冒険のあいだ飛ばせます</p><button class="main" data-k="1" id="a-skip">読んだお話は飛ばす</button><button class="sub" data-k="2" id="a-read">もう一度読む</button>');
  $('a-skip').onclick = () => { D.close(); ok(true); }; $('a-read').onclick = () => { D.close(); ok(false); };
});
async function leave() { if (!K.hidden) await play(K, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }); K.hidden = true; K.getAnimations().forEach(a => a.cancel()); under(false); }
async function talk(f) {
  const lines = Tale.STORY[f]; let ch = Math.max(0, Math.min(f, C.FOES.length - 1) - (f % C.SIZE ? 0 : 1)) / C.SIZE | 0, shown = '', at = 0;   // 章の最初の話は、前の章の場所から始まる
  K.hidden = false; under(true); talkAt = Date.now(); $('tk-pic').innerHTML = ''; $('tk-card').innerHTML = '';
  while (at < lines.length) {
    const [who, text] = lines[at], card = who === '章', c = Tale.CAST[who], t0 = Date.now(); let i = 0, skip = false;
    if (card) ch = text;
    scenery($('tk-view').querySelector('svg'), ch);
    if (who !== shown) { shown = who; $('tk-pic').innerHTML = c ? pic(c.art) : ''; if (c && !calm) $('tk-pic').firstElementChild.animate([{ transform: 'translateY(14px) scale(.94)' }, { transform: 'none' }], { duration: 260, easing: 'ease-out' }); }
    $('tk-card').innerHTML = card ? `<small>第${text + 1}章</small><strong>${Tale.CHAPTERS[text].name}</strong><p>${Tale.CHAPTERS[text].goal}</p>` : '';
    if (card) SE.triple();
    const full = card ? '' : text, put = n => { $('tk-text').innerHTML = `${full.slice(0, n)}<i>${full.slice(n)}</i>`; };
    $('tk-name').textContent = c ? c.name : ''; $('tk-live').textContent = (c ? c.name + '：' : '') + (card ? Tale.CHAPTERS[text].name : text);
    $('tk-next').textContent = card ? '冒険に出る' : at === lines.length - 1 ? (f === C.FOES.length ? 'おわり' : f > C.FOES.length ? 'つぎへ' : 'たたかう') : 'つぎへ';
    $('tk-skip').hidden = card;   // 場所ごと消して、残ったボタンを横幅いっぱいにする
    if (calm) i = full.length; put(i);
    await new Promise(ok => {      // 1回目の押しで全文、2回目で次へ
      const timer = setInterval(() => { if (i < full.length) { put(++i); if (i % 3 === 1 && c) tone(who === 'suro' ? 520 : who === 'maou' ? 130 : who === 'king' ? 90 : 330, 0, .04, 'triangle', .03); } }, 30);
      const done = s => { skip = s; clearInterval(timer); ok(); };
      next = () => { if (Date.now() - t0 < 180) return; if (i < full.length) put(i = full.length); else if (!card || Date.now() - t0 > 700) done(false); };
      $('tk-skip').onclick = e => { e.stopPropagation(); done(true); };
    });
    if (skip) { const n = lines.findIndex(l => l[0] === '章'); at = n > at ? n : lines.length; } else at++;
  }
  next = () => {};
}
K.onclick = () => { wake(); next(); };
const records = () => `<h3>これまでの記録</h3><p style="text-align:start">クリア ${rec.wins}回　最短 ${rec.best ? rec.best + '回転' : 'まだなし'}　最大ダメージ ${fmt(rec.max)}<br>出会った仲間 ${rec.met.length} / ${Object.keys(C.ALLY).length}　${Object.keys(C.ALLY).map(k => rec.met.includes(k) ? art(k) : '？').join(' ')}<br>見つけたお宝 ${rec.gems.length} / ${allGems()}　クリアした遊び方 ${Object.keys(rec.builds).length} / ${Object.keys(C.BUILD).length}</p>`;
$('help').onclick = () => {
  if (busy) return;
  open(`<h2>遊び方</h2><ul><li>回して、出た絵柄で戦う。全5章、章ごとに5戦。塔の魔王に勝てばクリア。章が進むと、自分も敵も強さの桁が上がる。</li><li>負けても、1つの章で1回だけ、同じ敵の前で復活できる。ただし、コインをすべて失う。同じ章でまた負けると、冒険は終わって最初から。途中でやめても続きから遊べる。</li><li>同じ絵柄は2つで3倍、3つで6倍の効果。</li><li>しるし「${C.BUILD.wide.name}」のお宝を取ると、リールが3段になる。取るごとにそろう並びがふえ、3つ集めると山と谷の形もそろう。中段以外の並びは、3つそろうと3倍。ドクロが痛いのは中段だけ。</li><li>止まったリールを押すと回し直せる。戦いごとに1回無料、そのあとはコイン。同じ戦いで使うほど高くなる。</li><li>名前の下に「くせ」が出る敵もいる。「からめとり」の敵は、暗くなったリールを回し直せない。</li><li>第5章の敵は「のろい」を使う（むらさきの札）。こうげき半分、リール1本が効かない、中段しかそろわない、1回のダメージに上限がある、の4つ。回すたびに入れかわり、のろいのない回もある。塔の魔王は、HPが減ると2回姿を変える。</li><li>お宝は、旅のはじめと、各章の途中、ボスのあとに1つずつもらえる。同じしるしを3つ集めると遊び方が完成。3つのうち1つは、集めかけのしるしが出やすい。</li><li>${C.EVOLVE.from.map(k => C.BUILD[k].name).join('と')}を、1回の冒険で両方完成させると、${C.BUILD[C.EVOLVE.to].name}に進化する。お宝も3つまとめてもらえる。</li><li>コインは${C.PURSE}枚まで持てる。</li><li>${art('bell')}を2つそろえると仲間スロットが回る。仲間は3人（第4章から4人）まで、同じ仲間や満員のあとはレベルアップ。</li><li>新しい仲間は、見送ってもいい（コイン+2）。仲間がふえるほど、ほかの絵柄は出にくくなる。</li><li>${art('seven')}はどの絵柄にも化ける。777は大当たり。</li><li>そろえるとゲージがたまり、満タンで${C.FEVER}回転のフィーバー。</li><li>回転中に台を押すと早送り。</li><li class="kbd">キーボード：スペースで回す・決める・早送り、1〜3でリールの回し直し。ほかの場面では、ボタンに出ている数字を押す。</li></ul>${records()}<button class="main" data-k="Space">とじる</button><button class="sub" id="bk" data-k="4">お宝図鑑</button>${$('title').hidden ? '<button class="sub" id="reread" data-k="3">この章のお話を読み返す</button><button class="sub" id="home" data-k="0">タイトルへ</button>' : ''}`);
  $('bk').onclick = book;
  if ($('reread')) $('reread').onclick = async () => { D.close(); const c = C.CH(S) * C.SIZE; for (let f = c; f <= Math.min(S.told, c + 4); f++) if (Tale.STORY[f]) await talk(f); await leave(); phase(); };
  if ($('home')) $('home').onclick = showTitle;
  D.querySelector('.main').onclick = () => { D.close(); phase(); };
};
// ---- 大魔王：ルールは core.js の KING ----
const G = $('kg'), kr = [0, 1, 2].map(i => { const b = document.createElement('button'); b.className = 'reel'; b.dataset.k = i + 1; b.innerHTML = '<div class="strip"></div>'; b.onclick = () => { busy ? hurry() : kingAgain(i); }; $('kg-reels').append(b); return b; });
$('kg-reels').insertAdjacentHTML('beforeend', '<svg id="kg-lines" viewBox="0 0 300 300" preserveAspectRatio="none" aria-hidden="true"><path/><path/></svg>');
scenery(G.querySelector('svg'), 4); $('kg-pic').innerHTML = pic('king');
const kcol = (k, i) => [k.top[i], k.reels[i], k.bot[i]];
async function kingMeet() {    // 出会い：消えるものを見せてから、いどむか帰るかを選ぶ
  if (!S.kt) { await talk(C.FOES.length + 1); S.kt = 1; save(); await leave(); }
  const N = C.KING, list = [`クリアの記録（${rec.wins}回・最短${rec.best}回転）`, `お宝図鑑（お宝${rec.gems.length}・遊び方${Object.keys(rec.builds).length}）`, `出会った仲間（${rec.met.length}匹）と、最大ダメージ（${fmt(rec.max)}）`, ...(rec.king ? ['大魔王の王冠と、黒い7'] : [])];
  open(`<div class="kface">${pic('king')}</div><h2 tabindex="-1" autofocus>大魔王に、いどむ？</h2><p>育てた力は使えない。ドクロと7だけの台で、<b>777の並びを${N.heart}本</b>そろえれば勝ち。回し直しは、ぜんぶで${C.kingRolls(S)}回${S.evo ? `（${C.BUILD[C.EVOLVE.to].name}は、${N.rollEvo - N.roll}回多い）` : ''}</p><div class="stake"><b>負けると、消えるもの</b><ul>${list.map(x => `<li>${x}</li>`).join('')}</ul></div><div class="stake win"><b>勝つと、もらえるもの</b><ul>${rec.king ? '<li>大魔王をたおした回数+1（王冠と黒い7は、もう持っている）</li>' : '<li>お宝「黒い7」：次の冒険から、はじめに選べる</li><li>タイトルにかざる、大魔王の王冠</li>'}</ul></div>`);
  const go = await decide(D, [['<b>帰る</b>なにも失わない', '村に帰る'], ['<b>いどむ</b>負けたら、ぜんぶ最初から', '記録をかけて、いどむ']], 'どうするか選ぶ') === 1;
  D.close();
  if (go) { C.kingStart(S); save(); SE.fever(); buzz([80, 40, 200]); } else { S.king = ''; save(); }
  phase();
}
function klight(o) {
  document.querySelectorAll('#kg .hot').forEach(e => e.classList.remove('hot')); let d = '';
  for (const h of o ? o.hits : []) { const w = C.LINES[h.l]; w.forEach((r, i) => kr[i].querySelector('.strip').children[ROW[r]]?.classList.add('hot')); d += `M5 ${ROW[w[0]] * 100 + 50}L150 ${ROW[w[1]] * 100 + 50}L295 ${ROW[w[2]] * 100 + 50}`; }
  document.querySelectorAll('#kg-lines path').forEach(p => p.setAttribute('d', d));
}
function kingDraw(k = S.k) {
  const N = C.KING, on = k.on && !busy, o = on ? C.kingLook(k) : null, pips = (n, m) => Array.from({ length: m }, (_, i) => `<i class="${i < n ? 'on' : ''}"></i>`).join('');
  $('kg-foe').innerHTML = pips(k.foe, N.heart); $('kg-ft').textContent = `777の並び、あと${k.foe}本`;
  $('kg-hb').style.transform = `scaleX(${k.hp / N.hp})`; $('kg-ht').textContent = `${k.hp} / ${N.hp}`;
  $('kg-roll').innerHTML = `<span>回し直し あと${k.roll}回</span>${pips(k.roll, k.max || N.rollEvo)}`;
  klight(o);
  kr.forEach((b, i) => { b.classList.toggle('can', on && k.roll > 0); b.setAttribute('aria-label', `${i + 1}本目 上から ${kcol(k, i).map(x => C.info(x).name).join('・')}${on && k.roll ? '。押すと回し直す' : ''}`); });
  $('kg-go').disabled = busy; $('kg-go').textContent = k.on ? 'これで決まり' : '回す';
  if (!busy) $('kg-say').innerHTML = !o ? '<em>7を3つ、ならべろ！</em><br>中段のドクロは、1個で1、2個で3、3個で6痛い'
    : `<em>${o.lines ? `777が${o.lines}本！` : '777はまだない'}</em><br>${o.lines >= k.foe ? 'これで倒せる！' : `${o.pain >= k.hp ? '<b class="ng">このままだと負ける！</b>' : `受けるダメージ ${o.pain}`}${k.roll ? '　リールを押すと縦1本回し直せる' : ''}`}`;
}
function kingShow() { if (D.open) D.close(); G.hidden = false; under(true); kr.forEach((b, i) => still(b, kcol(S.k, i), C.KFACES)); kingDraw(); }
async function kroll(i, ms, n, hype) {
  const k = S.k;
  if (!hype) return roll(kr[i], kcol(k, i), C.KFACES, ms, n);
  document.body.classList.add('reach'); kr[i].classList.add('last'); banner(hype, 800);
  let on = true, t = 0; (async () => { while (on) { SE.tick(t++); await sleep(Math.min(260, 70 + t * 9)); } })();
  await roll(kr[i], kcol(k, i), C.KFACES, 2600, 34); on = false; document.body.classList.remove('reach'); kr[i].classList.remove('last');
}
// あと1本で何本そろうか。とどめになるか、3本以上のときだけ盛り上げる
const khype = skip => { const g = [S.k.reels, S.k.top, S.k.bot], n = C.KLINES.filter(w => w.every((r, i) => i === skip || g[r][i] === 'seven')).length; return n && n >= S.k.foe ? 'とどめの\nリーチ！' : n >= 3 ? '激アツリーチ！' : ''; };
let tapAt = 0; for (const t of ['keydown', 'pointerdown']) addEventListener(t, () => { tapAt = Date.now(); }, true);
async function kingStop() {      // 止まったあと、少しだけ「これで決まり」を押せなくして、連打で決まらないようにする
  const o = C.kingLook(S.k); klight(o);
  if (o.lines > 2) { burst(70 * o.lines, 'coin'); SE.fever(); shake($('kg-cab'), 12); await banner(`777が\n${o.lines}本！`, 1300); } else if (o.lines) { burst(60); SE.triple(); } else if (o.skulls === 3) { SE.hurt(); shake($('kg-cab')); }
  busy = false; kingDraw(); $('kg-go').disabled = true; tapAt = Date.now();
  const free = () => busy ? 0 : Date.now() - tapAt < 600 ? setTimeout(free, 80) : $('kg-go').disabled = false; free();
}
async function kingGo() {
  C.kingSpin(S); busy = true; save(); kingDraw(); $('kg-say').textContent = ''; SE.lever();
  const hype = khype(2), last = hype ? null : kroll(2, 1150, 22); if (hype) still(kr[2], ['skull', 'seven', 'skull'], C.KFACES);
  await Promise.all([kroll(0, 550, 12).then(() => SE.stop(0)), kroll(1, 850, 17).then(() => SE.stop(1))]);
  await (last || kroll(2, 0, 0, hype)); SE.stop(2); await kingStop();
}
async function kingAgain(i) {
  if (busy || !S.k.on || !S.k.roll) return;
  wake(); busy = true; const hype = khype(i); C.kingReroll(S, i); save(); kingDraw(); SE.lever();
  await kroll(i, 700, 14, hype); SE.stop(2); await kingStop();
}
async function kingHit() {
  const k = S.k, o = C.kingHit(S); busy = true;
  if (o.end === 'lost') { S = C.newGame(); rec = blank(); }      // 負けた瞬間に消える。閉じても、もどらない
  if (o.end === 'won') { rec.king++; if (!rec.gems.includes('black')) rec.gems.push('black'); }
  save(); $('kg-go').disabled = true; klight(); kr.forEach(b => b.classList.remove('can'));
  if (o.lines) { SE.hit(); shake($('kg-pic'), 10 + o.lines * 4); num('kg-view', C.KING.dmg * o.lines, '#ffd23f', Math.min(90, 44 + o.lines * 9)); $('kg-foe').querySelectorAll('i').forEach((e, i) => e.classList.toggle('on', i < k.foe)); await sleep(700); }
  if (o.end !== 'won' && o.pain) { $('kg-pic').animate([{ transform: 'none' }, { transform: 'translateY(26px) scale(1.18)' }, { transform: 'none' }], 300); SE.hurt(); shake($('kg-cab')); buzz(50); num('kg-cab', `ドクロ -${o.pain}`, '#fff', 40); $('kg-hb').style.transform = `scaleX(${k.hp / C.KING.hp})`; $('kg-ht').textContent = `${k.hp} / ${C.KING.hp}`; await sleep(600); }
  if (!o.end) { busy = false; kingDraw(); return; }
  if (o.end === 'won') {
    burst(260, 'coin'); SE.fever(); buzz([80, 40, 80, 40, 300]); $('kg-pic').style.opacity = 0; await banner('大魔王を\nたおした！', 2400); burst(200);
    await talk(C.FOES.length + 2); G.hidden = true; $('kg-pic').style.opacity = ''; busy = false; sync(); await leave(); phase();
  } else {
    SE.lose(); await banner('すべて、\nゼロに…', 2200);
    open(`<div class="kface">${pic('king')}</div><h2>ゼロに、もどった</h2><p>冒険も、記録も、図鑑も、最初から。</p><p>それでも、となりでスロが鳴っている。<br><b>「はずれたら、もう1回！」</b></p><button class="main" data-k="Space">はじめから、まわす</button>`); openedAt += 900;
    D.querySelector('.main').onclick = () => { G.hidden = true; busy = false; under(false); showTitle(); fresh(); };
  }
}
function kingWon() {
  SE.fever(); burst(220);
  open(`<div class="crownbig">👑</div><h2>大魔王ゼロに、勝った！</h2><p>${S.k.spins}回転の勝負。大魔王の王冠を、タイトルにかざった</p><div class="gems3"><div class="dark">${gemInfo('black')}${tag()}</div></div><p style="margin-top:10px">次の冒険から、はじめのお宝に「黒い7」が並ぶ</p>${records()}<button class="main" id="new" data-k="Space">もう1回、まわす！</button><button class="sub" id="home" data-k="0">タイトルへ</button>`); openedAt += 900;
  $('home').onclick = showTitle; $('new').onclick = () => { D.close(); S = C.newGame(rec.king); save(); fresh(); };
}
$('kg-go').onclick = () => { if (busy) return; wake(); S.k.on ? kingHit() : kingGo(); };
$('kg-cab').addEventListener('click', e => { if (busy && e.target.id !== 'kg-go') hurry(); });
// ---- タイトル ----
const T = $('title'), under = on => document.querySelectorAll('header,main').forEach(e => e.inert = on);
const over = () => S.phase === 'lose' && !C.canRetry(S);      // 復活を使い切って終わった冒険
function showTitle() {
  if (D.open) D.close();
  const deep = S.phase === 'king' || S.phase === 'win' && S.king === 'near', going = deep || S.phase !== 'win' && !over() && (S.spins > 0 || S.told >= 0);      // deep＝大魔王の前
  $('t-go').innerHTML = deep ? 'つづきから<small>大魔王が、まっている</small>' : going ? `つづきから<small>${nth(S.floor)} ${Tale.CHAPTERS[C.CH(S)].name}　${last(S.floor) ? 'ボス' : `${S.floor % C.SIZE + 1}戦目`}</small>` : 'はじめる'; $('t-new').hidden = !going || S.phase === 'king';      // いどんだあとは、逃げられない
  $('t-boss').classList.toggle('crowned', rec.king > 0);
  $('t-rec').textContent = rec.wins ? `${rec.king ? `👑 大魔王を${rec.king}回たおした　` : ''}クリア ${rec.wins}回　最短 ${rec.best}回転` : rec.max ? `最大ダメージ ${fmt(rec.max)}　出会った仲間 ${rec.met.length} / ${Object.keys(C.ALLY).length}` : '';
  T.hidden = false; under(true);
  T.getAnimations().forEach(a => a.cancel());
}
async function enter(anew) {
  if (T.dataset.leaving) return;
  T.dataset.leaving = 1; wake(); SE.triple(); if (D.open) D.close();
  if (anew) { S = C.newGame(rec.king); save(); }
  fresh(); await play(T, [{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: 500, easing: 'cubic-bezier(.6,0,.8,.4)' });
  T.hidden = true; delete T.dataset.leaving; under(false); phase();
}
$('t-party').innerHTML = Object.keys(C.ALLY).filter(k => k !== 'bones').map(art).join(''); $('t-boss').innerHTML = art(C.FOES.length - 1) + '<svg viewBox="0 0 60 40" aria-hidden="true"><path fill="#ffd23f" stroke="#3a1512" stroke-width="4" stroke-linejoin="round" d="M6 36 3 11l14 10L30 4l13 17 14-10-3 25z"/><path fill="none" stroke="#1a1020" stroke-width="5" d="M23 20h13l-7 13"/></svg>';
$('t-go').onclick = () => enter(over() || S.phase === 'win' && S.king !== 'near');
$('t-book').onclick = book;
$('t-help').onclick = () => $('help').onclick();
$('t-new').onclick = () => {
  open(`<h2>最初からはじめる？</h2><p>${nth(S.floor)}まで進んだ、いまの冒険は消えます。記録は残ります</p><button class="main" data-k="Space">やめる</button><button class="sub" id="wipe" data-k="3" disabled>消してはじめる</button>`);
  setTimeout(() => { if ($('wipe')) $('wipe').disabled = false; }, 600);   // 2度押しで消えないように
  D.querySelector('.main').onclick = () => D.close(); $('wipe').onclick = () => enter(true);
};

// ---- キーボード：いま一番手前の画面で、data-k が同じボタンを押す ----
addEventListener('keydown', e => {
  const k = e.code === 'Space' ? 'Space' : /^(?:Digit|Numpad)(\d)$/.exec(e.code)?.[1];
  if (!k || e.ctrlKey || e.metaKey || e.altKey) return;
  e.preventDefault(); if (e.repeat || (D.open && Date.now() - openedAt < 600) || (!K.hidden && !D.open && Date.now() - talkAt < 600)) return;   // 押しっぱなしと、窓が出た直後の連打は無視
  const b = (D.open ? D : !T.hidden ? T : !K.hidden ? K : !G.hidden ? G : document.querySelector('main')).querySelector(`[data-k="${k}"]:not(:disabled):not([hidden])`);
  if (b) b.click(); else if (k === 'Space' && busy) hurry();
});
addEventListener('keyup', e => { if (e.code === 'Space') e.preventDefault(); });
const label = () => { $('snd').textContent = rec.mute ? '音なし' : '音あり'; $('snd').setAttribute('aria-pressed', !rec.mute); };
$('snd').onclick = () => { rec.mute = !rec.mute; wake(); label(); save(); SE.coin(); };
function fresh() { const p = C.faces(S); reels.forEach((r, i) => { still(r, col(i), p); }); sync(); phase(); }
function start(d) {
  const run = d?.run || store('slot-hero-run'); rec = { ...rec, ...(d?.rec || store('slot-hero-rec')) };
  for (let f = rec.wins ? C.FOES.length : run?.told ?? -1; f >= 0; f--) if (Tale.STORY[f] && !rec.read.includes(f)) rec.read.push(f);   // 読んだ話を覚える前の記録
  S = C.load(run); label();
  for (const r of ['top', 'bot']) S[r] ||= [0, 1, 2].map(() => C.pick(C.faces(S), Math.random));   // 1段だったころのセーブ
  if (d?.playing) { $('title').hidden = true; fresh(); } else { showTitle(); fresh(); }
}
const hot = window.claude?.hot;
hot?.snapshot?.(() => ({ run: S, rec, playing: $('title').hidden }));
hot?.ready ? hot.ready(start) : start(hot?.data);
}
