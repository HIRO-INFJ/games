// 勇者スロットのルール部分（画面には触らない）。数字の調整はここだけでできる。
{
  // art に書けるもの：sprites.js の名前（動くドット絵）／画像のパス（例 'img/sword.png'）／絵文字
  const SYM = {
    sword:  { name: '剣',     art: 'ironsword', kind: 'atk',  base: 4, step: 6 },
    shield: { name: '盾',     art: 'woodenshield', kind: 'def',  base: 4, step: 6 },
    heal:   { name: '回復',   art: 'healthpotion', kind: 'heal', base: 3, step: 6 },
    coin:   { name: 'コイン', art: 'coin', kind: 'coin', base: 2, step: 1 },
    bell:   { name: '仲間ベル', art: 'bell', kind: 'bell', base: 1, step: 0 },
    skull:  { name: 'ドクロ', art: 'skull', kind: 'self', base: 3, step: 0 },
    seven:  { name: 'セブン', art: '<i class="red7">7</i>', kind: 'wild', base: 0, step: 0 },   // どの絵柄にも化ける
  };
  // 仲間。rate は仲間スロットでの出やすさ
  const ALLY = {
    wolf:   { name: 'おおかみ',     art: 'wolf', kind: 'atk',  base: 6,  step: 3, rate: 25 },
    turtle: { name: 'かめ',         art: 'tortoise', kind: 'def',  base: 7,  step: 3, rate: 25 },
    fairy:  { name: 'ようせい',     art: 'fairy', kind: 'heal', base: 5,  step: 3, rate: 22 },
    cat:    { name: 'ねこ',         art: 'cat', kind: 'coin', base: 4,  step: 2, rate: 18 },
    dragon: { name: 'ドラゴン',     art: 'dragon', kind: 'atk',  base: 11, step: 5, rate: 10 },
    bones:  { name: 'ガイコツ',     art: 'skeleton', kind: 'atk',  base: 6,  step: 3, rate: 10 },   // レア仲間。出るかどうかは T.bones で決まり、rate は仲間になったあとのLvアップの出やすさ
  };
  // hit は敵の攻撃力の順番（くり返す）。trait は敵のくせ（下の TRAIT）。5体で1章、最後がボス
  const FOES = [
    { name: 'のんびりスライム', art: 'slime', hp: 21, hit: [3, 4] },
    { name: 'のろのろカタツムリ', art: 'thornsnail', hp: 29, hit: [4, 6] },
    { name: 'よふかしコウモリ', art: 'bat', hp: 42, hit: [7, 10, 5] },
    { name: 'いたずらゴブリン', art: 'goblin', hp: 47, hit: [7, 10], trait: 'steal' },
    { name: '森のぬしオーク', art: 'orc', hp: 66, hit: [10, 8, 18] },
    { name: 'カタカタガイコツ', art: 'skeleton', hp: 825, hit: [45, 70] },
    { name: 'ぐるぐるミイラ', art: 'mummy', hp: 990, hit: [45, 50, 75], trait: 'lock' },
    { name: 'すなばのヘビ', art: 'snake', hp: 1260, hit: [40, 40, 100] },
    { name: 'おきぬけゾンビ', art: 'zombie', hp: 1320, hit: [60, 70], trait: 'regen' },
    { name: 'ランプの精', art: 'lamp_djinn', hp: 1930, hit: [75, 50, 120], trait: 'drain' },
    { name: 'しっとりカッパ', art: 'kappa_yokai', hp: 12300, hit: [540, 610], trait: 'steal' },
    { name: 'さまようゴースト', art: 'ghost', hp: 15600, hit: [400, 630, 330] },
    { name: 'そらとぶエイ', art: 'manta', hp: 19200, hit: [400, 400, 880] },
    { name: 'からめとりグモ', art: 'starspider', hp: 22000, hit: [420, 420, 630], trait: 'lock' },
    { name: '九尾のきつね', art: 'kyubi_fox', hp: 29200, hit: [650, 420, 650, 1070], trait: 'drain' },
    { name: 'あかおに', art: 'akaoni_club', hp: 158000, hit: [4050, 3450, 6300], trait: 'armor' },
    { name: '影のしかくにん', art: 'assassin', hp: 200000, hit: [2550, 2550, 8400] },
    { name: 'ネクロマンサー', art: 'necromancer', hp: 223000, hit: [3900, 4500], trait: 'regen' },
    { name: 'いにしえの竜', art: 'elderdragon', hp: 248000, hit: [3900, 3150, 6450], trait: 'armor' },
    { name: '聖騎士レオン', art: 'paladin', hp: 334000, hit: [5700, 5100, 4050, 9300], trait: 'armor' },
    { name: '堕ちた天使', art: 'fallenangel', hp: 1690000, hit: [26600, 32800, 23400], trait: 'regen', curse: ['half', ''] },
    { name: 'やみの召喚士', art: 'summoner', hp: 1870000, hit: [24200, 33600], trait: 'lock', curse: ['seal', ''] },
    { name: '大あくま', art: 'archdemon', hp: 2320000, hit: [28100, 22700, 39800], trait: 'steal', curse: ['line', 'line', ''] },
    { name: '虚空の覇者', art: 'voidboss', hp: 2450000, hit: [24200, 24200, 40600], trait: 'drain', curse: ['cap'] },
    { name: '塔の魔王', art: 'demonlord', hp: 2860000, hit: [28100, 35200, 21100, 48400], trait: 'lock', forms: [['half', ''], ['seal', 'line'], ['half', 'seal', 'line', '']] },
  ];
  // インフレの大もと：章ごとの桁。味方の攻撃・防御・回復・最大HPに掛かる（コインとベルには掛からない）。敵の数字は上の表に直接書く
  const GROW = [1, 5, 25, 125, 625], grow = S => GROW[CH(S)];
  const SIZE = 5, CH = S => S.floor / SIZE | 0;   // 1章の戦いの数／いまの章（0から）
  // 敵のくせ
  const TRAIT = {
    steal: S => `どろぼう：攻撃を受けるとコイン-${2 + CH(S)}`,
    lock:  () => 'からめとり：1本だけ回し直せない',
    regen: S => `さいせい：毎回HP+${fmt(part(S))}`,
    drain: () => 'すいとり：フィーバーゲージ-1',
    armor: S => `かたい：こうげき-${fmt(part(S))}`,
  };
  const fmt = n => n < 1e4 ? Math.round(n).toLocaleString('ja-JP') : n < 1e6 ? Math.floor(n / 100) / 10 + 'K' : Math.floor(n / 1e4) / 100 + 'M';      // 大きな数の書き方（35.2K、2.86M）
  const trait = S => FOES[S.floor].trait;
  const part = S => Math.round(FOES[S.floor].hp * .03);        // 再生と、かたさの量
  // のろい（第5章の敵）：回す前に見えていて、回ごとに入れかわる。curse の順番をくり返す（''はなし）
  // forms がある敵は、HPが減ると姿が変わり、のろいの順番も変わる。1回の攻撃では、次の姿より先までは減らせない
  const CAP = .3;                 // 「やみのころも」：1回に通るダメージは、敵の最大HPのこの割合まで
  const CURSE = {
    half: { name: 'ちからうばい', text: () => 'こうげき半分' },
    seal: { name: 'リールふうじ', text: S => `${S.foe.turn % 3 + 1}本目が効かない` },
    line: { name: 'ならびふうじ', text: () => '中段しかそろわない' },
    cap:  { name: 'やみのころも', text: S => `1回のダメージは${fmt(capOf(S))}まで` },
  };
  const capOf = S => Math.round(FOES[S.floor].hp * CAP);
  const form = S => { const F = FOES[S.floor], n = F.forms?.length || 1; return Math.min(n - 1, Math.max(0, n - Math.ceil(S.foe.hp * n / F.hp))); };   // いまの姿（0から）
  const wall = S => { const F = FOES[S.floor], n = F.forms?.length || 1; return Math.floor(F.hp * (n - 1 - form(S)) / n); };      // この回に減らせる下限のHP
  const curse = S => { const F = FOES[S.floor], l = F.forms ? F.forms[form(S)] : F.curse, k = l ? l[S.foe.turn % l.length] : ''; return k === 'line' && !tall(S) ? 'half' : k; };      // もともと中段だけなら、ならびふうじは「こうげき半分」に変わる
  const sealed = (S, i) => curse(S) === 'seal' && S.foe.turn % 3 === i;
  const locked = (S, i) => (trait(S) === 'lock' || curse(S) === 'seal') && S.foe.turn % 3 === i;
  const mask = (S, g3 = grid(S)) => curse(S) === 'seal' ? g3.map(r => r.map((id, i) => sealed(S, i) ? null : id)) : g3;      // ふうじられたリールを抜いた出目
  const kills = (S, o) => o.atk >= S.foe.hp && !wall(S);
  const MULT = [0, 1, 3, 6];      // 同じ絵柄が1・2・3個のときの倍率
  const SIDE = [0, 0, 0, 3];      // 中段以外の並び。3つそろったときだけ効く
  // 並び（左・中・右のリールで使う段。0=中 1=上 2=下）：中段・上段・下段・斜め2本・山と谷
  const LINES = [[0, 0, 0], [1, 1, 1], [2, 2, 2], [1, 0, 2], [2, 0, 1], [2, 0, 2], [1, 0, 1]], KLINES = LINES.slice(0, 5);      // KLINES＝大魔王戦の並び
  // 章ごとの成長：仲間の上限／フィーバーの倍率
  const PARTY = [3, 3, 3, 4, 4], BOOST = [2, 2, 2, 2, 3];
  const REROLL = 4;               // 2回目からの回し直しに使うコイン。同じ戦いで使うたびに、この分ずつ上がる
  const GAUGE = 5, FEVER = 3;     // ゲージ満タンの数／フィーバーの回転数
  const PURSE = 99;                // コインを持てる数
  const JACKPOT = [777, 7777, 77777, 777777, 7777777], OVERKILL = .4, BONUS = 4;   // 777のダメージ（章ごと）／敵のHPの何割ぶん余分に当てるとコイン何枚
  const FAREWELL = 2;              // 新しい仲間を見送ったときのコイン
  const ALLY_FACES = 2, REST = 10, VIGOR = 20, GEAR = 6;   // 仲間の絵柄の数／勝つと回復／章をこえるたびに最大HPと、剣・盾・回復の強さが上がる

  // ---- お宝：build が同じ3つをそろえると、遊び方がはっきり変わる ----
  const BUILD = {
    skull: { name: 'ドクロ使い', art: 'skull', hint: 'ドクロをふやして武器にする' },
    rich:  { name: '大金持ち', art: 'coin', hint: 'コインを使わずにためて戦う' },
    solo:  { name: '相棒ひとすじ', art: 'pawprint', hint: '1匹の仲間だけを育てぬく' },
    crowd: { name: 'にぎやか隊', art: 'bell', hint: 'ちがう仲間をたくさん集める' },
    seven: { name: 'セブンの申し子', art: '<i class="red7">7</i>', hint: 'ドクロ使いと大金持ちを両方完成させると、進化する' },
    pure:  { name: '剣一本', art: 'ironsword', hint: 'いらない絵柄をけずる' },
    wide:  { name: '三段リール', art: 'window', hint: 'リールを3段にして、たくさんの並びをそろえる。3つ集めると山と谷の形も', full: '完成で、山と谷の形の並びも増える' },
    life:  { name: 'いのちの泉', art: 'healthpotion', hint: 'あふれるほど回復する' },
  };
  const T = { skull3: 14, weak: .3, rich: .03, richMax: 3, interest: .2, interestMax: 10, magnet: 4, solo: 3, soloHit: 1, soloFaces: 2, crowd: .05, juke: 1, rainbow: 1, bulb: .03, bulbMax: 25, twin: 160, pure: .1, spill: 2, full: .5, spring: 2, bones: .01, guard: .3, guardCat: .1 };   // お宝の強さ（guard・guardCat は、攻撃型の相棒とねこが守る強さ。bones は、ガイコツが仲間スロットに出る割合）
  const EVOLVE = { to: 'seven', from: ['skull', 'rich'] };      // from を両方そろえると to に進化し、そのお宝3つをまとめてもらう。to のお宝は、ふだんは並ばない
  const pc = n => Math.round(n * 100) + '%';
  // text＝説明、now＝いまの効き目（あるものだけ）、get＝手に入れた瞬間に起きること
  const GEM = {
    crow:     { name: '黒いカラス', art: 'crow', build: 'skull', text: `ドクロで傷つかなくなり、剣と同じ強さで攻撃する。3つそろうと${T.skull3}倍。ドクロが2個ふえ、「1つふやす」でも2個ずつふやせる`, get: S => S.bag.skull += 2 },
    shovel:   { name: '墓ほりシャベル', art: 'shovel', build: 'skull', text: 'ドクロが3個ふえ、このあともふやせるようになる。中段にドクロが出るたび、フィーバーゲージ+1。フィーバー中は、ドクロも剣と同じ強さで攻撃する', get: S => S.bag.skull += 3 },
    staff:    { name: 'のろいの杖', art: 'woodenstaff', build: 'skull', text: `中段のドクロ1つにつき、敵の攻撃が${pc(T.weak)}弱まる。ドクロが1個ふえ、このあともふやせるようになる。フィーバー中は、ドクロも剣と同じ強さで攻撃する`, get: S => S.bag.skull += 1 },
    purse:    { name: 'がま口財布', art: 'coinpurse', build: 'rich', text: `持っているコイン1枚につき、攻撃+${pc(T.rich)}（最大+${pc(T.richMax)}）`, now: S => '+' + pc(rich(S)) },
    note:     { name: 'ふえるお札', art: 'banknote', build: 'rich', text: `戦いに勝つと、持っているコインが${T.interest * 10}割ふえる（最大${T.interestMax}枚）` },
    magnet:   { name: '金よせ磁石', art: 'magnet', build: 'rich', text: 'コインの絵柄で攻撃もする。持っているコインが多いほど痛い' },
    paw:      { name: '肉球のお守り', art: 'pawprint', build: 'solo', text: `連れて行く仲間が1匹だけになり、効果が${T.solo}倍。どの仲間でも攻撃するようになる。「相棒ひとすじ」のお宝が2つになると、攻撃やコインの仲間は守りもする。ほかの仲間のLvは、その1匹に足される`, get: S => { if (S.party.length) { const a = S.party.reduce((x, y) => y.lv > x.lv ? y : x); a.lv = S.party.reduce((n, p) => n + p.lv, 0); S.party = [a]; } } },
    onigiri:  { name: 'はんぶんこおにぎり', art: 'onigiri', build: 'solo', text: `仲間が1匹だけなら、その絵柄が${T.soloFaces}個ふえる` },
    harp:     { name: 'きずなのハープ', art: 'harp', build: 'solo', text: '仲間の絵柄が3つそろうと、その仲間のLvが1上がる（1戦に1回）' },
    tent:     { name: 'みんなのテント', art: 'tent', build: 'crowd', text: `仲間をもう1匹連れて行ける。仲間1匹につき、全員の効果+${pc(T.crowd)}`, now: S => '+' + pc(T.crowd * S.party.length) },
    juke:     { name: 'お祭りジュークボックス', art: 'jukebox', build: 'crowd', text: `ベルが2個ふえる。ベルが3つそろうと、仲間全員が働く`, get: S => S.bag.bell += 2 },
    rainbow:  { name: 'にじの橋', art: 'rainbow', build: 'crowd', text: '中段の3つがぜんぶちがう絵柄なら、仲間全員が働く' },
    key:      { name: '7のかぎ', art: 'key', build: 'seven', text: 'セブンが1個ふえる。このあとも、リールにセブンをふやせるようになる', get: S => S.bag.seven += 1 },
    bulb:     { name: 'ひらめき電球', art: 'lightbulb', build: 'seven', text: `中段のセブンが化けるたび、ずっと攻撃+${pc(T.bulb)}（最大+${pc(T.bulb * T.bulbMax)}）`, now: S => '+' + pc(bulb(S)) },
    target:   { name: '大当たりの的', art: 'target', build: 'seven', text: '中段にセブンが2つ出ると、それだけで大ダメージ' },
    spear:    { name: '一本気の槍', art: 'spear', build: 'pure', text: `リールから絵柄を1種類なくすごとに、攻撃+${pc(T.pure)}（仲間は数えない）`, now: S => '+' + pc(pure(S)) },
    scissors: { name: '思いきりバサミ', art: 'scissors', build: 'pure', text: '「1つへらす」で、いちどに2個までへらせる' },
    axe:      { name: 'ひるませる斧', art: 'axe', build: 'pure', text: '中段に剣が3つそろうと、その回は敵が攻撃できない' },
    window:   { name: 'のぞき窓', art: 'window', build: 'wide', text: 'リールが3段に。上段と下段も、3つそろうと3倍' },
    ruler:    { name: 'ななめ定規', art: 'ruler', build: 'wide', text: 'リールが3段に。左上から右下への斜めも、3つそろうと3倍' },
    mirror:   { name: 'あわせ鏡', art: 'mirror', build: 'wide', text: 'リールが3段に。左下から右上への斜めも、3つそろうと3倍' },
    herb:     { name: 'あふれる薬草', art: 'herb', build: 'life', text: `HPが満タンをこえたぶんの回復が、${T.spill}倍の攻撃になる` },
    fountain: { name: '命のふんすい', art: 'fountain', build: 'life', text: `回復が2個ふえる。HPが満タンなら、回復の強さが${T.spring}倍`, get: S => S.bag.heal += 2 },
    black:    { name: '黒い7', art: '<i class="red7 black7">7</i>', text: 'ドクロが7の代わりにもなる。ただし、中段のドクロの痛さは2倍。ドクロをふやせるようになる' },   // 大魔王のお宝。はじめの1つにだけ並ぶ
    heart:    { name: '満タンハート', art: 'heart', build: 'life', text: `HPが満タンのとき、攻撃+${pc(T.full)}` },
  };
  const has = (S, id) => S.gems.includes(id);
  const own = (S, b) => S.gems.filter(g => GEM[g].build === b).length;
  const rest = S => { const l = EVOLVE.from.filter(b => own(S, b) < 3); return !S.evo && l.length === 1 ? l[0] : ''; };      // 進化まで、あと1つの遊び方
  const rich = S => Math.min(T.richMax, T.rich * S.coin), bulb = S => T.bulb * Math.min(T.bulbMax, S.glow || 0), full = S => S.hp >= S.max;
  const pure = S => T.pure * Object.values(S.bag).filter(n => !n).length;
  const armed = S => has(S, 'crow');                       // ドクロが武器になっているか
  const tame = S => S.party.some(p => p.id === 'bones');     // ガイコツがいる間は、ドクロで傷つかず、ガイコツの強さで攻撃する
  const haunt = S => S.fever > 0 && (has(S, 'shovel') || has(S, 'staff'));      // カラスがなくても、フィーバー中だけはドクロが味方になる
  const calm = S => armed(S) || tame(S) || haunt(S);
  const wild = (S, id) => id === 'seven' || id === 'skull' && has(S, 'black');      // どの絵柄にも化けるか
  const kind = (S, id) => id === 'skull' && calm(S) ? 'atk' : info(id).kind;
  const amp = S => 1 + (has(S, 'purse') ? rich(S) : 0) + (has(S, 'bulb') ? bulb(S) : 0) + (has(S, 'spear') ? pure(S) : 0) + (has(S, 'heart') && full(S) ? T.full : 0);
  const pals = S => has(S, 'paw') ? 1 : PARTY[CH(S)] + has(S, 'tent');       // 仲間の上限
  const palPower = S => has(S, 'paw') && S.party.length === 1 ? T.solo : has(S, 'tent') ? 1 + T.crowd * S.party.length : 1;
  // いままでにもらえるお宝の数：はじめに1つ、各章の2戦目のあとと、ボスのあとに1つずつ（全部で10個）
  const due = S => S.phase === 'win' ? 0 : (S.gift || 0) + 1 + CH(S) * 2 + (S.floor % SIZE >= 2);
  function prepare(S, rng = Math.random) {
    if (S.offer || S.gems.length >= due(S)) return;
    const mine = id => S.gems.some(g => GEM[g].build === id), ng = mine('solo') ? 'crowd' : mine('crowd') ? 'solo' : '';
    const left = Object.keys(GEM).filter(id => id !== 'black' && !has(S, id) && GEM[id].build !== ng && (GEM[id].build !== EVOLVE.to || mine(EVOLVE.to))), take = l => l[rng() * l.length | 0], out = [];
    const n = id => own(S, GEM[id].build), top = Math.max(0, ...left.map(n)), last = rest(S), near = last ? left.filter(id => GEM[id].build === last) : top ? left.filter(id => n(id) === top) : []; if (near.length) out.push(take(near));      // 1つは、進化まであと1つの遊び方か、集めかけの遊び方から
    while (out.length < 3) { const l = left.filter(id => !out.some(o => GEM[o].build === GEM[id].build)), m = l.length ? l : left.filter(id => !out.includes(id)); if (!m.length) break; out.push(take(m)); }
    S.offer = out.sort(() => rng() - .5); if (S.dark && !S.gems.length) S.offer.push('black');
  }
  function evolve(S) {
    if (S.evo || EVOLVE.from.some(b => own(S, b) < 3)) return;
    S.evo = true; S.gift = 0;
    for (const g in GEM) if (GEM[g].build === EVOLVE.to && !has(S, g)) { S.gems.push(g); S.gift++; GEM[g].get?.(S); }
  }
  function takeGem(S, id, rng) {
    if (!S.offer?.includes(id)) return false;
    S.gems.push(id); GEM[id].get?.(S); S.offer = null; evolve(S); prepare(S, rng);
    return true;
  }
  // この冒険の遊び方：先に3つそろえたもの。なければ、2つ以上でいちばん多いもの
  function style(S) {
    if (S.evo) return EVOLVE.to;
    const n = {}; for (const g of S.gems) { const b = GEM[g].build; if (b && (n[b] = (n[b] || 0) + 1) === 3) return b; }
    return Object.keys(n).filter(b => n[b] > 1)[0] || null;
  }

  const life = ch => (40 + VIGOR * ch) * GROW[ch];      // 章ごとの最大HP
  const info = id => SYM[id] || ALLY[id];
  const GEARED = ['sword', 'shield', 'heal'], big = (S, id) => ['coin', 'bell'].includes(info(id).kind) ? 1 : grow(S);
  const upped = (S, id) => power({ ...S, up: { ...S.up, [id]: (S.up[id] || 0) + 1 } }, id);      // 「強くする」を選んだあとの強さ
  const power = (S, id) => {
    if (id === 'skull' && (armed(S) || haunt(S))) return power(S, 'sword');
    if (id === 'skull' && tame(S)) return power(S, 'bones');
    const a = S.party.find(p => p.id === id), x = info(id);
    if (a) return Math.round((x.base + x.step * (a.lv - 1)) * palPower(S)) * big(S, id);
    return (id === 'heal' && has(S, 'fountain') && full(S) ? T.spring : 1) * (x.base + x.step * (S.up[id] || 0) + (GEARED.includes(id) ? GEAR * CH(S) : 0)) * big(S, id);
  };
  const faces = S => [...Object.entries(S.bag), ...S.party.map(p => [p.id, ALLY_FACES + (has(S, 'onigiri') && S.party.length === 1 ? T.soloFaces : 0)])]
    .map(([id, n]) => [id, !S.fever ? n : id === 'skull' && !calm(S) ? 0 : id === 'seven' ? n + 2 : n])   // フィーバー中はドクロなし・7が増える
    .filter(f => f[1] > 0);
  function pick(list, rng) {
    let r = rng() * list.reduce((s, f) => s + f[1], 0);
    for (const [id, w] of list) if ((r -= w) < 0) return id;
    return list[list.length - 1][0];
  }
  const newGame = dark => ready({
    v: 2, big: 1, dark: !!dark, phase: 'ready', floor: 0, told: -1, falls: 0, sec: 0, hp: 40, max: 40, coin: 4, spins: 0,
    bag: { sword: 5, shield: 3, heal: 2, coin: 2, bell: 4, skull: 2, seven: 1 }, up: {}, party: [],
    foe: { hp: FOES[0].hp, turn: 0 }, free: true, gauge: 0, fever: 0, reels: ['sword', 'bell', 'shield'], top: ['heal', 'sword', 'coin'], bot: ['shield', 'coin', 'sword'],
  });
  function ready(S) { S.gems ||= []; prepare(S); return S; }
  const tired = S => Math.max(.3, 1 - .2 * Math.max(0, (S.foe.lost || 0) - 1));      // 同じ敵に2回負けると、敵の攻撃も弱まっていく
  const hit = S => { const h = FOES[S.floor].hit; return Math.round(h[S.foe.turn % h.length] * tired(S)); };
  function spin(S, rng = Math.random) {
    if (S.phase !== 'ready' || S.offer || S.calls || S.guest) return false;
    for (const r of ['reels', 'top', 'bot']) S[r] = [0, 1, 2].map(() => pick(faces(S), rng));
    S.phase = 'choose'; S.spins++;
    return true;
  }
  const cost = S => (REROLL + CH(S)) * (1 + (S.foe.paid || 0));
  const canReroll = (S, i) => S.phase === 'choose' && (S.free || S.coin >= cost(S)) && !locked(S, i);   // i を省くと「どれかを」
  function reroll(S, i, rng = Math.random) {
    if (!canReroll(S, i)) return false;
    if (S.free) S.free = false; else { S.coin -= cost(S); S.foe.paid = (S.foe.paid || 0) + 1; }
    for (const r of grid(S)) r[i] = pick(faces(S), rng);   // 縦1本まるごと
    return true;
  }
  // 7を化けさせた後の、絵柄ごとの個数と「何に化けたか」
  function groups(reels, S) {
    const n = {}, ids = reels.filter(id => id && !wild(S, id)), w = reels.filter(id => wild(S, id)).length;
    for (const id of ids) n[id] = (n[id] || 0) + 1;
    if (w === 3) return { n: {}, as: null, w, jackpot: true };
    let as = null;
    if (w) {
      const c = Object.keys(n).filter(id => kind(S, id) !== 'self');
      as = c.sort((a, b) => n[b] - n[a] || (info(b).kind === 'atk') - (info(a).kind === 'atk'))[0] || 'sword';
      n[as] = (n[as] || 0) + w;
    }
    return { n, as, w, jackpot: false };
  }
  // 3段×3本の出目。S.reels が中段、S.top と S.bot が上段と下段
  const grid = S => [S.reels, S.top, S.bot];
  const tall = S => own(S, 'wide') > 0;                    // リールが3段か
  const open = S => curse(S) === 'line' ? [0] : [0, ...has(S, 'window') ? [1, 2] : [], ...has(S, 'ruler') ? [3] : [], ...has(S, 'mirror') ? [4] : [], ...own(S, 'wide') > 2 ? [5, 6] : []];      // いま有効な並び（LINES の番号）
  function outcome(S, g3 = grid(S)) {
    const x = S.fever ? BOOST[CH(S)] : 1, o = { atk: 0, def: 0, heal: 0, coin: 0, self: 0, bell: 0, joins: 0, best: 1, as: null, jackpot: false, hits: [], skulls: 0, weak: 1, stun: false, spill: 0, team: 0 };
    g3 = mask(S, g3);
    let big = 0;      // 777など、ほかの効果で増えないダメージ
    open(S).forEach(l => {
      const rows = LINES[l], g = groups(rows.map((r, i) => g3[r][i]), S), m = l ? SIDE : MULT;
      if (!l) {
        o.as = g.as; o.skulls = g3[0].filter(id => id === 'skull').length;
        if (has(S, 'black') && !calm(S)) o.self += 2 * o.skulls * power(S, 'skull');
        if (g.w === 2 && has(S, 'target')) big += T.twin * (CH(S) + 1) * grow(S);
        if (has(S, 'rainbow') && !g.w && Object.keys(g.n).length === 3) o.team += T.rainbow;
      }
      if (g.jackpot) { big += JACKPOT[CH(S)]; o.coin += 7; o.best = 3; o.jackpot = true; o.hits.push({ l, n: 3, id: 'seven' }); return; }
      for (const id in g.n) {
        const k = kind(S, id), c = g.n[id];
        if (k === 'self') { if (!l) o.self += c * power(S, id); continue; }   // ドクロは中段だけ
        if (!m[c]) continue;
        if (k === 'bell') { o.bell = Math.max(o.bell, c); o.joins += c - 1; } else o[k] += (id === 'skull' && c === 3 && armed(S) ? T.skull3 : m[c]) * power(S, id) * x;
        if (ALLY[id] && k !== 'atk' && has(S, 'paw')) o.atk += Math.round(m[c] * power(S, id) * T.soloHit) * x * (k === 'coin' ? grow(S) : 1);
        if (ALLY[id] && has(S, 'paw') && own(S, 'solo') > 1 && ['atk', 'coin'].includes(k)) o.def += Math.round(m[c] * power(S, id) * (k === 'coin' ? T.guardCat * grow(S) : T.guard)) * x;
        if (id === 'coin' && has(S, 'magnet')) o.atk += Math.round(m[c] * (power(S, id) + S.coin * T.magnet)) * x * grow(S);
        if (!l && id === 'sword' && c === 3 && has(S, 'axe')) o.stun = true;
        o.best = Math.max(o.best, c);
        if (c > 1) o.hits.push({ l, n: c, id });
      }
    });
    if (o.bell === 3 && has(S, 'juke')) o.team += T.juke;
    if (o.team) for (const p of S.party) o[ALLY[p.id].kind] += Math.round(o.team * power(S, p.id)) * x;      // 仲間がいっせいに働く
    if (has(S, 'herb')) o.atk += T.spill * (o.spill = Math.max(0, S.hp + o.heal - S.max));
    if (has(S, 'staff')) o.weak = Math.max(0, 1 - T.weak * o.skulls);
    o.atk = Math.round(o.atk * amp(S)) + big;
    if (trait(S) === 'armor') o.atk = Math.max(0, o.atk - part(S));
    if (curse(S) === 'half') o.atk = Math.round(o.atk / 2);      // 777にも効く
    if (curse(S) === 'cap') o.atk = Math.min(o.atk, capOf(S));
    return o;
  }
  const blow = (S, o) => o.stun ? 0 : Math.round(hit(S) * o.weak);      // この回に敵が出す攻撃（防御する前）
  // 仲間スロットを1回まわす（S.calls が残り回数）。同じ仲間ならLvアップ、新しい仲間なら S.guest で返事を待つ
  function call(S, rng = Math.random) {
    if (!S.calls || S.guest) return null;
    const pool = S.party.length < pals(S) ? Object.keys(ALLY).filter(k => k !== 'bones' || tame(S)) : S.party.map(p => p.id);
    const id = !tame(S) && rng() < T.bones ? 'bones' : pick(pool.map(k => [k, ALLY[k].rate]), rng), old = S.party.find(p => p.id === id);
    S.calls--;
    if (old) old.lv++; else S.guest = id;
    return { id, lv: old ? old.lv : 1, pool, fresh: !old };
  }
  const swap = S => S.party.length < pals(S) ? null : S.party.reduce((a, b) => b.lv < a.lv ? b : a);      // 満員のときに入れかわる、いちばんLvの低い仲間
  const farewell = S => Math.min(PURSE - S.coin, FAREWELL);      // 見送るともらえるコイン
  function welcome(S, yes) {
    if (!S.guest) return false;
    const out = swap(S);
    if (yes && out) out.id = S.guest;      // 入れかえるときは、Lvを引きつぐ
    else if (yes) S.party.push({ id: S.guest, lv: 1 }); else S.coin += farewell(S);
    S.guest = null;
    return true;
  }
  function foeTrait(S, r) {
    const t = trait(S);
    if (t === 'steal' && r.taken) S.coin -= r.stolen = Math.min(S.coin, 2 + CH(S));
    if (t === 'regen') S.foe.hp += r.regen = Math.min(part(S), FOES[S.floor].hp - S.foe.hp);
    if (t === 'drain' && !S.fever && S.gauge) { S.gauge--; r.drained = true; }
  }
  function resolve(S, rng = Math.random) {
    if (S.phase !== 'choose') return null;
    const o = outcome(S), r = { ...o, taken: 0, blow: 0, over: 0, feverStart: false, feverEnd: false, grew: [] };
    const was = form(S), low = wall(S);
    r.over = o.atk - S.foe.hp;
    S.foe.hp = Math.max(low, S.foe.hp - o.atk);
    r.form = S.foe.hp && form(S) > was ? form(S) : 0;      // 姿が変わったら、その番号
    S.coin += o.coin;
    S.hp = Math.min(S.max, S.hp + o.heal);
    const dead = S.foe.hp === 0;
    if (o.as) S.glow = (S.glow || 0) + 1;
    if (has(S, 'harp') && !S.foe.sung) for (const h of o.hits) if (h.n === 3 && ALLY[h.id]) { const p = S.party.find(p => p.id === h.id); if (p) { p.lv++; r.grew.push(p.id); S.foe.sung = true; break; } }
    if (dead && r.over >= OVERKILL * FOES[S.floor].hp) S.coin += r.bonus = BONUS;
    if (dead && has(S, 'note')) S.coin += r.interest = Math.min(T.interestMax, Math.floor(S.coin * T.interest));
    if (S.fever) r.feverEnd = --S.fever === 0;
    else {
      S.gauge = Math.min(GAUGE, S.gauge + (o.best === 3 ? 3 : o.best === 2 ? 1 : 0) + (has(S, 'shovel') ? o.skulls : 0));
      if (S.gauge === GAUGE) { S.gauge = 0; S.fever = FEVER; r.feverStart = true; }
    }
    if (!dead) { r.blow = blow(S, o); r.taken = Math.max(0, r.blow - o.def); S.foe.turn++; foeTrait(S, r); }
    S.hp = Math.max(dead ? 1 : 0, S.hp - o.self - r.taken);   // 敵を倒した回は倒れない
    // 1つの並びにベル2個で1回、3個で2回、仲間スロットが回る
    S.coin = Math.min(PURSE, S.coin);
    S.phase = S.hp <= 0 ? 'lose' : !dead ? 'ready' : S.floor === FOES.length - 1 ? 'win' : 'reward';
    S.calls = S.hp > 0 && S.phase !== 'win' ? o.joins : 0;
    if (S.phase === 'win') S.king = S.evo || rng() < KING.rate ? 'near' : '';      // 大魔王が現れるかは、勝った瞬間に決まる。セブンの申し子に進化していれば、かならず
    return r;
  }
  const cutSize = (S, id) => Math.min(S.bag[id], has(S, 'scissors') ? 2 : 1);
  const addSize = (S, id) => id === 'skull' && armed(S) ? 2 : 1;      // ドクロが武器になったら、2個ずつふやせる
  const canReward = (S, act, id) =>
    act === 'add' ? (id === 'skull' ? own(S, 'skull') > 0 || has(S, 'black') || tame(S) : id === 'seven' ? has(S, 'key') : true)
      : act === 'up' ? SYM[id].step > 0
      : S.bag[id] > 0 && (id !== 'seven' || has(S, 'spear')) && Object.values(S.bag).reduce((a, b) => a + b, 0) - cutSize(S, id) >= 5;
  function reward(S, act, id) {
    if (S.phase !== 'reward' || !SYM[id] || !canReward(S, act, id)) return false;
    if (act === 'add') S.bag[id] += addSize(S, id); else if (act === 'up') S.up[id] = (S.up[id] || 0) + 1; else S.bag[id] -= cutSize(S, id);
    S.floor++;
    if (S.floor % SIZE) S.hp = Math.min(S.max, S.hp + REST * grow(S)); else S.hp = S.max = life(CH(S));
    meetFoe(S); prepare(S);
    return true;
  }
  const SCAR = .3;                // 復活したとき、敵に残る傷（最大HPの割合）
  function meetFoe(S, lost = 0) { S.foe = { hp: Math.round(FOES[S.floor].hp * Math.max(.5, 1 - SCAR * lost)), turn: 0, lost }; S.free = true; S.phase = 'ready'; }
  // 復活は章ごとに1回だけ（back＝最後に復活した章+1）。コインをすべて失い、同じ敵からやり直す。使ったあとにまた負けたら、冒険は終わり
  const canRetry = S => S.phase === 'lose' && S.back !== CH(S) + 1;
  function retry(S) {
    if (!canRetry(S)) return false;
    S.falls++; S.back = CH(S) + 1; S.coin = 0; S.hp = S.max; meetFoe(S, (S.foe.lost || 0) + 1);   // 前に与えた傷が少し残る
    return true;
  }
  // ---- 大魔王：塔の魔王に勝つと、たまに現れる（セブンの申し子なら、かならず）。ドクロと7だけのリールで、育てた力は関係ない ----
  // 7が3つの並び1本で heart を1つけずる。中段のドクロは1・2・3個で pain だけ痛い。回し直しは戦い全体で roll 回だけ（セブンの申し子は rollEvo 回）
  const KING = { name: '大魔王ゼロ', rate: .2, heart: 10, hp: 15, roll: 5, rollEvo: 7, pain: [0, 1, 3, 6], seven: .5, dmg: 77777777 };
  const KFACES = [['seven', KING.seven], ['skull', 1 - KING.seven]];
  const kgrid = k => [k.reels, k.top, k.bot];
  const kdraw = (k, i, rng) => { for (const r of kgrid(k)) r[i] = pick(KFACES, rng); };
  const kingRolls = S => S.evo ? KING.rollEvo : KING.roll;
  function kingStart(S) {        // いどむと、あとには引けない
    if (S.phase !== 'win' || S.king !== 'near') return false;
    S.phase = 'king'; S.king = 'fight';
    S.k = { foe: KING.heart, hp: KING.hp, roll: kingRolls(S), max: kingRolls(S), on: false, spins: 0, reels: ['skull', 'seven', 'skull'], top: ['seven', 'skull', 'seven'], bot: ['seven', 'skull', 'seven'] };
    return true;
  }
  function kingSpin(S, rng = Math.random) {
    if (S.phase !== 'king' || S.k.on) return false;
    for (let i = 0; i < 3; i++) kdraw(S.k, i, rng);
    S.k.on = true; S.k.spins++;
    return true;
  }
  function kingReroll(S, i, rng = Math.random) {
    if (S.phase !== 'king' || !S.k.on || !S.k.roll) return false;
    S.k.roll--; kdraw(S.k, i, rng);
    return true;
  }
  function kingLook(k) {
    const g = kgrid(k), hits = [];
    KLINES.forEach((rows, l) => { if (rows.every((r, i) => g[r][i] === 'seven')) hits.push({ l, n: 3, id: 'seven' }); });
    const skulls = k.reels.filter(id => id === 'skull').length;
    return { hits, lines: hits.length, skulls, pain: KING.pain[skulls] };
  }
  function kingHit(S) {          // 先に大魔王をたおせば、その回は痛くない
    if (S.phase !== 'king' || !S.k.on) return null;
    const k = S.k, o = kingLook(k);
    k.on = false; k.foe = Math.max(0, k.foe - o.lines);
    o.end = k.foe === 0 ? 'won' : ''; if (!o.end) { k.hp = Math.max(0, k.hp - o.pain); if (!k.hp) o.end = 'lost'; }
    if (o.end) { S.phase = 'win'; S.king = o.end; }
    return o;
  }
  const LATE = [1, 1.1, 1.25, 1.5, 1.7];      // インフレ前とくらべて、敵のHPをさらに何倍にしたか（古いセーブを直すときだけ使う）
  // 前の版（6階の塔）のセーブは、育てたリールと仲間を持って第1章から
  function load(d) {
    if (d?.v === 2 && d.foe && !d.big) {      // インフレ前のセーブ：HPを、いまの桁に直す
      const ch = CH(d); d.hp = Math.min(life(ch), Math.ceil(d.hp * life(ch) / d.max)); d.max = life(ch); d.foe.hp = Math.round(d.foe.hp * GROW[ch] * LATE[ch]); d.big = 1;
    }
    if (d?.v === 2 && d.foe) d.foe.hp = Math.min(d.foe.hp, FOES[d.floor].hp);      // 敵のHPを下げる前のセーブ
    if (d?.v === 2) { if (!d.gems && d.phase === 'ready') meetFoe(d, d.foe.lost); return ready(d); }      // お宝がなかったころの続きからでも、そこまでの分をもらえる
    const S = newGame();
    if (d?.v === 1 && d.phase !== 'win' && d.phase !== 'lose') for (const k of ['bag', 'up', 'party', 'coin']) if (d[k]) S[k] = d[k];
    return S;
  }
  globalThis.Core = { GROW, grow, life, big, upped, fmt, KING, KFACES, kingRolls, kingStart, kingSpin, kingReroll, kingLook, kingHit, call, welcome, swap, calm, farewell, wild, BUILD, EVOLVE, rest, GEM, T, has, kind, amp, pals, PURSE, due, prepare, takeGem, style, blow, addSize, cutSize, SYM, ALLY, FOES, MULT, SIDE, LINES, KLINES, tall, open, grid, REROLL, GAUGE, FEVER, PARTY, BOOST, REST, VIGOR, GEAR, SIZE, CH, TRAIT, trait, CURSE, curse, form, wall, sealed, mask, kills, locked, canRetry, retry, load, info, power, faces, pick, newGame, hit, spin, cost, canReroll, reroll, groups, outcome, resolve, canReward, reward };
}
