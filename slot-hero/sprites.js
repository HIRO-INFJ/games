// ドット絵：Pixel Grove（CC0、ごえもんさん作）から、使う63点だけを抜き出したもの
// https://github.com/goemon-labs/pixel-grove
// 絵を足すときは、図鑑の collection/○-16bit.js から該当の function を「名前: function(){…}」の形で貼る
globalThis.SPRITES = {
ironsword: function(){
const ironsword_16bit = (() => {
  // 鉄の剣　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 68;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#434d71", S: "#6d84a9",
    A: "#a4c1de", C: "#daebf7", W: "#fffefd", j: "#482333",
    H: "#733828", J: "#aa5128", O: "#ca7026", T: "#ea9647",
    G: "#ffbf2f", Y: "#fff28a"
  };

  const blade = { x: 7, y: -2, rows: [
    "......................................KKKKK.",
    "..................................KKKKKKKKKK",
    ".............................KKKKKKKKKKBBBKK",
    "..........................KKKKKKKKKBWWWCABKK",
    ".........................KKKKKBWWWWWWCCASBKK",
    "........................KKKBWWWWWWWCCCABSKKK",
    ".......................KKKBWWWWWWCCCCABSBKK.",
    "......................KKKBWWWWWCCCCCABBSBKK.",
    ".....................KKKBWWWWCCCCCCABBSSBKK.",
    "....................KKKBWWWWCCCCCAABBSSSBKK.",
    "...................KKKBWWWWCCCCCWABBBSSBKKK.",
    "..................KKKBWWWWCCCCCWABBBSSSBKK..",
    ".................KKKBWWWWCCCCCWABBBSSSSBKK..",
    "................KKKBWWWWCCCCCWABBBBSSSSBKK..",
    "...............KKKBWWWWCCCCCWABBBBSSASBKKK..",
    "..............KKKBWWWWCCCCCWABBBBSSAASBKK...",
    ".............KKKBWWWWCCCCCWABBBBSSAASSBKK...",
    "............KKKBWWWWCCCCCWABBBBSSAAACBKKK...",
    "...........KKKBWWWWCCCCCWABBBBSSAAACBKKK....",
    "..........KKKBWWWWCCCCAWABBBBSSAAACBKKK.....",
    ".........KKKBWWWWCCCCAWABBBBBSAAACBKKK......",
    "........KKKBWWWWCCCCAWABBBBBSAAACBKKK.......",
    ".......KKKBWWWWCCCCAWABBBBBSAAACBKKK........",
    "......KKKBWWWWCCCCAWABBBBBSAAACBKKK.........",
    ".....KKKBWWWWCCCCAWABBBBBSAAACBKKK..........",
    "....KKKBWWWWCCCCAWABBBBBSAAACBKKK...........",
    "...KKKBWWWWCCCCAWABBBBBSAAACBKKK............",
    "..KKKBWWWWCCCCAWABBBBBSAAACBKKK.............",
    ".KKKBWWWWCCCAAWABBBBBSAAACBKKK..............",
    "KKKBWWWWCCCAAWABBBBBSAAACBKKK...............",
    "KKBSAWWCCCAAWABBBBBSAAACBKKK................",
    "KKKBSWCCCAAWABBBBBSAAACBKKK.................",
    ".KKKBAACAAWABBBBBBAAACBKKK..................",
    "..KKKBAAAWABBBBBBAAACBKKK...................",
    "...KKKBAWABBBBBBAAACBKKK....................",
    "....KKKAABBBBBBAAACBKKK.....................",
    ".....KKKBBBBBBAAACBKKK......................",
    "......KKKBBBBAAACBKKK.......................",
    ".......KKKBSAAACBKKK........................",
    "........KKKBSACBKKK.........................",
    ".........KKKBSBKKK..........................",
    "..........KKKBKKK...........................",
    "...........KKKKK............................",
    "............KKK............................."
  ] };

  const grip = { x: -2, y: 29, rows: [
    "..............K.......",
    ".............KjK......",
    "............KjOjK.....",
    "...........KjHHOjK....",
    "..........KjOHHHHjK...",
    ".........KTTOOHHHHHK..",
    "........KHHOTTJJHHHHK.",
    ".......KjHHHHJTTJJHHjK",
    "......KjOOHHHHHJJJOjK.",
    "....KKTTOOJJHHHHHOjK..",
    "...KHHHOTTJJJJHHHjK...",
    "...KOGHHHJTTJJJOjK....",
    "..KHGGYYHHHJJJOjK.....",
    "..KGWWYYGGHHHOjK......",
    ".KHGWWYGGGOHHjK.......",
    ".KOGGGGGGGOHjK........",
    "KHOGGGGGGGOOK.........",
    ".KHGGGGGGGOOHK........",
    ".KHOGGGGGOOHHK........",
    "..KHOOGOOOHHK.........",
    "..KHHHOOOHHK..........",
    "...KKKHHHHK...........",
    "......KKKK............"
  ] };

  const guard = { x: 2, y: 22, rows: [
    "..KKKKKKK.................",
    ".KHHHHHHHK................",
    ".KHOWWWGGHK...............",
    ".KHOWWWGGGHK..............",
    "KHOGGYYYGGGHK.............",
    "KHOGGGYYYGGGK.............",
    "KHHOGGGYYYGGHKK...........",
    ".KHHHOGGYYYGOOOKKK........",
    "..KKHHHOGGGGYYYGOHK.......",
    "....KKHHGGYWWWYYOOHK......",
    "......KKGGJWWWYYJOHK......",
    ".......KGGJYYYYYJOHHK.....",
    ".......KGGJJYYYJJOHHK.....",
    ".......KHGGJJJJJOOHGHK....",
    "........KGGGJJJGOHGYOHK...",
    "........KHHHOOOHHHGGYOHK..",
    ".........KHHHHHHHGGGYGHHK.",
    "..........KKHHHHHOGGGYOHHK",
    "............KKKKHOOGGGYOHK",
    "................KHOOGGGOHK",
    "................KHOOGGOOHK",
    ".................KOOOGOOHK",
    ".................KHOOOOOHK",
    "..................KOOOHHHK",
    "..................KHHHKKK.",
    "...................KKK...."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 10, y + 9, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function shine(x, y, radius, color = "W") {
    for (let i = -radius; i <= radius; i++) {
      dot(x + i, y, color);
      dot(x, y + i, color);
    }
  }

  function reflect(part, lineX, dy = 0) {
    part.rows.forEach((row, j) => {
      const y = part.y + j;
      for (let i = 0; i < row.length; i++) {
        const x = part.x + i;
        const d = x + Math.round(y / 2) - lineX;
        const c = row[i];
        if (c === "." || c === "K" || c === "D") continue;
        if (d >= 0 && d <= 2) dot(x, y + dy, d === 2 ? "C" : "W");
      }
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    paint(blade);
    if (t >= 6 && t <= 26) reflect(blade, t + 22);
    if (t >= 24 && t <= 30) shine(44, 4, 4 - Math.abs(t - 27));
    paint(grip);
    paint(guard);
    return canvas;
  };
})();
return ironsword_16bit;
},
woodenshield: function(){
const woodenshield_16bit = (() => {
  // 木の盾　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 70;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", S: "#788ca8",
    A: "#afc9d9", C: "#dfedfd", W: "#fffefd", j: "#482333",
    H: "#733828", J: "#aa5128", O: "#ca7026", T: "#ea9647",
    I: "#ffdf9e"
  };

  const shield = { x: -2, y: -2, rows: [
    ".....................KKKKKKKKKK......................",
    ".................KKKKKKKKKKKKKKKKKK..................",
    "...............KKKKKKKAAAAAAABKKKKKKKK...............",
    ".............KKKKKAAAAAAACSCCAAAABKKKKKK.............",
    "...........KKKKKAAAACCCCCWWSSSAAAAABDKKKK............",
    "..........KKKKAAAACCCCCCDDSDDSSSSSAAABDKKKK..........",
    ".........KKKAAAACCCWWWCCCDDDSSSSSSSSAAABKKKK.........",
    "........KKKAAACCCWWWWWCCKKDKKSSSSSSSSSAABDKKK........",
    ".......KKKAACCWWWWWWKKKKHHHHHKKKKSSSSSSAABDKKK.......",
    "......KKKAASCWWWWWKKHjTHHHHHHHjTHKKSSSSSASBDKKK......",
    ".....KKKAAWWSWWCKKHHHjTOOOOJJHHTHHHKKSSSWWSBDKKK.....",
    ".....KKAADDSDDKKHHHOHjTIOOOJJHHTJJHHHKKDDSDDBDKK.....",
    "....KKKACCDDDKKHHHOOHjTIOOOJJHHTJJJHHHKKDDDABBKKK....",
    "...KKKACCWWDKKHHOOOOHjTIOOOJJHHTJJJJJHHKKDSSABDKKK...",
    "...KKDACWWWKKTHOOOOOHJTIOOOJJHHTJJJJJJHjKKSSSBBDKK...",
    "..KKKACWWWCKjTOOOOOOHJTIOOOJJHHTJJJJJJHjTKSSSABDKKK..",
    "..KKDACWWCKHjTOHOOOOHJTOOOOJJHHTJJJJJJHjTHKSSSBBDKK..",
    "..KKACCCCKKHjTOHOOOOHJTOKKKKKHHTJJJJJJHjTHKKSSABDKK..",
    ".KKKACCCCKHHjTOHJOOOHJKSSSSSBKKTJJJJJJHjTHHKSSSBBKKK.",
    ".KKDCCCCCKHHjTOHJOOOKSSASSSSSSBKKJJJJJHjTJHKSSSBBDKK.",
    ".KKDCCCCKHHHjTOHJOOKSAACCCAAASSBKKJJJJHjTJHHKSSBBDKK.",
    ".KKCCCCCKHHHjTOHJOOSSACCCWWAAASSBKJJJJHjTJHHKSSABDKK.",
    "KKKCCCCCKHOHjTOHJOKSACCWWWWCAASSBBKJJJHjTJJHKSSSBBKKK",
    "KKDCCCCKKHOHjTOOJOKSAAWWWWCAAAASBBKJJJHjTJJHKKSSBBDKK",
    "KKDCCSCKHHOHjTOOJKSSAAWWCCAAAAASBBKKJJHjTTJHHKSSCBDKK",
    "KKDCWWSKHHOHjTOOOKDSAAAAAAAAAAASBBDKJJHjTTJHHKWWSBDKK",
    "KKDDDSDDHHOHjTOOOKDSBAAAAAAAAASSBBDKJJHjTTJHHDDSDDDKK",
    "KKDCDDDKHHOHjTOOOKDSSAAAAAAAAASBBBDKJJHjTTJHHKDDDBDKK",
    "KKDBCDCKHHOHjTOOOKKBSBAAAAAAACCCBBKKJJHjTTJHHKCDCBDKK",
    "KKDDCCCKKHOHjTOOOjKDBSBBSSSSSCCCBDKHJJHjTJJHKKCCCDDKK",
    "KKKDCCCCKHOHjTOOOjKDDBBBBBBBBBBBDDKHJJHjTJJHKCCCCDKKK",
    ".KKDCCCCKHHHjTOOOjOKDDBBBBBBBBBDDKJHJJHjTJHHKCCCCDKK.",
    ".KKDCCCCKHHHjTOOOjOKKDDDBBBBBDDDKKJHJJHjTJHHKCCCCDKK.",
    ".KKDCCASSKHHjTOOOjOOKKDDDDDDDDDKKJJHJJHjTJHKCCCCDDKK.",
    ".KKKDBASSKHHjTOOOjOOHjKKKDDDKKKTOJJHJJHjTHHKCCCCDKKK.",
    "..KKDDAASKKHjTOOOOOOHjTHKKKKKHjTOJJHJJHjTHKKCCCDDKK..",
    "..KKDDBASSKHjTOOOOOOHjTHOTOJJHjTOJJHJJHjTHKCCCCDDKK..",
    "..KKKDDAASSKjTOOOOOOHjTHOTOJJHjTOJJHJJHjTKCCCCDDKKK..",
    "...KKDDBAASKKTHOOOOOHjTHOTOJJHjTJJJHJJHjKKCCCCDDKK...",
    "...KKKDDBAASKKHHOOOOHjTHOTOJJHjTJJJJJHHKKSCCCDDKKK...",
    "....KKKDDBWWSKKHHHOOHjTHOTOJJHjTJJJHHHKKWWSCCDKKK....",
    ".....KKDDDDSDDKKHHHOHjTOOTOJJHjTJJHHHKKDDSDDDDKK.....",
    ".....KKKDDDDDASSKKHHHjTOOOOJJHjTHHHKKCCCDDDDDKKK.....",
    "......KKKDDDBBASSSKKHjTHHHHHHHjTHKKCCCCCCDDDKKK......",
    ".......KKKDDDBBBASSSKKKKHHHHHKKKKCCCCCCCDDDKKK.......",
    "........KKKDDDDBBBASSSSSKKSKKSCCCCCCCCDDDDKKK........",
    ".........KKKKDDDDBBBBBASSWWSSCCCCCCCCDDDKKKK.........",
    "..........KKKKDDDDDBBBBBDDSDDCCCCCCDDDDKKKK..........",
    "............KKKKDDDDDDDBBDDDCCCDDDDDDKKKK............",
    ".............KKKKKKDDDDDDDDDDDDDDDKKKKKK.............",
    "...............KKKKKKKKDDDDDDDKKKKKKKK...............",
    "..................KKKKKKKKKKKKKKKKK..................",
    "......................KKKKKKKKK......................"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 10, 1, 1);
  }

  function shine(x, y, radius, color = "W") {
    for (let i = -radius; i <= radius; i++) {
      dot(x + i, y, color);
      dot(x, y + i, color);
    }
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const slam = pulse(t, 9, 12, 13, 18) - .45 * pulse(t, 14, 18, 19, 25);
    tilt(shield, 24, 24, -.13 * slam, -Math.round(2 * slam), Math.round(slam));
    if (t >= 24 && t <= 37) {
      const x = 18 + t - 24;
      const y = 19 + Math.round((x - 23) ** 2 / 8);
      shine(x, y, Math.round(3 * pulse(t, 24, 27, 31, 37)));
    }
    return canvas;
  };
})();
return woodenshield_16bit;
},
healthpotion: function(){
const healthpotion_16bit = (() => {
  // 回復薬　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 68;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", B: "#45578c", S: "#7095cd", A: "#97c1f5",
    C: "#c2dfff", W: "#fffefd", M: "#871439", E: "#bd1036",
    R: "#d9103c", P: "#ff6583", H: "#733828", J: "#aa5128",
    O: "#ca7026", T: "#ea9647", I: "#ffdf9e", F: "#fff2ce"
  };

  const glass = { x: -1, y: -2, rows: [
    "..................KKKKKKK..................",
    "..............KKKKKKKKKKKKKKK..............",
    ".............KKKKKKIIIIIKKKKKK.............",
    "............KKKJIIIIIITTIIITKKK............",
    "...........KKKJIIIITTTTTTTTITKKK...........",
    "...........KKHITTTTTTTTTTTTTITKK...........",
    "...........KKHTITTTTTTTTTTTITTKK...........",
    "...........KKHTTIIITTTTTIIITTHKK...........",
    "...........KKHTTTJJIIIIITTTOJHKK...........",
    "..........KKKHOOTTTTTTTTJJOOJHKKK..........",
    ".........KKKSHJOOTTTTTTTJJOJJHSKKK.........",
    "........KKKSWWHJJTTTTTTJJJJJHCCSKKK........",
    "........KKBAWWWWHHHHHHHHHHHHAAASBKK........",
    "........KKBAWWWWCCCCCCCAAAAAAAASBKK........",
    "........KKBSAAAACCCCCCCAAAAAAASSBKK........",
    "........KKKBSSSSSSSSSSSSSSSSSSSBKKK........",
    ".........KKKBBBBBBBBBBBBBBBBBBBKKK.........",
    "........KKKKBAWWWWWCCCCCCSAABABKKKK........",
    ".......KKKKACWWWWWWCCCCCCSAAAAAAKKKK.......",
    "......KKKBACWWWWWWWCCCCCCSAAAAAAABKKK......",
    ".....KKKBACWWWWWWWWCCCCCCSAAAAAAAABKKK.....",
    "....KKKBACWWWWWWWCCCCCCCCCAAAAAAAAABKKK....",
    "...KKKBACWWWWWWCCCCCCCCCCCAAAAAAAAAABKKK...",
    "...KKBBCWWWWWCCCCCCCCCCCCCCAAAAAAAAAABKK...",
    "..KKKBCWWWWWCCCCCCCCCCCCCCCCCAAAAAAAABKKK..",
    "..KKBSCWWWWCCCCCCCCCCCCCCCCCCCCAAAAAAABKK..",
    ".KKKBCWWWWCCCCCCCCCCCCCCCCCCCCCCCAAAAAAKKK.",
    ".KKBSCWWWCCCCCCCCCCCCCCCCCCCCCCCCAAAAAABKK.",
    ".KKBSWWWWCCCCCCCCCCCCCCCCCCCCCCCCCAAAAABKK.",
    ".KKBSWWWCCCCCCCCCCCCCCCCCCCCCCCCCCCAAAAAKK.",
    "KKKBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAAAAAKKK",
    "KKBSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAAAABKK",
    "KKBSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAAAABKK",
    "KKBSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAASBKK",
    "KKBSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAASBKK",
    "KKBSSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAASSBKK",
    "KKKBSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAASBKKK",
    ".KKBSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAASBKK.",
    ".KKBSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAASBKK.",
    ".KKBSSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAASSBKK.",
    ".KKKBSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAASBKKK.",
    "..KKBSSCCCCCCCCCCCCCCCCCCCCCCCCCCCAASSBKK..",
    "..KKKBSACCCCCCCCCCCCCCCCCCCCCCCCCAAASBKKK..",
    "...KKBBSACCCCCCCCCCCCCCCCCCCCCCCAAASBBKK...",
    "...KKKBSSACCCCCCCCCCCCCCCCCCCCCAAASSBKKK...",
    "....KKKBSSACCCCCCCCCCCCCCCCCCCAAASSBKKK....",
    ".....KKKBBSACCCCCCCCCCCCCCCCCAAASBBKKK.....",
    "......KKKBBSSACCCCCCCCCCCCCAAASSBBKKK......",
    ".......KKKKBBSSAAACCCCCAAAAASSBBKKKK.......",
    "........KKKKBBBSSSSAAAAASSSSBBBKKKK........",
    "..........KKKKKBBBBSSSSSBBBBKKKKK..........",
    "...........KKKKKKKKBBBBBKKKKKKKK...........",
    "..............KKKKKKKKKKKKKKK..............",
    "..................KKKKKKK.................."
  ] };

  const liquid = { x: 5, y: 30, rows: [
    "RRRRRRRRRRRRRRRRRRRRRRRRRRRRRRE",
    "ERRPPPPPPPPPPPPPPPPPPPPPPPPRRRE",
    "MRRRPPPPPPPPPPPPPPPPPPPPPPPRRRE",
    "MERRRPPPPPPPPPPPPPPPPPPPPPRRREM",
    "MERRRRRRRRRRRRRRRRRRRRRRRRRRRE.",
    "MEERRRRRRRRRRRRRRRRRRRRRRRRREE.",
    "MMEERRRRRRRRRRRRRRRRRRRRRRREEM.",
    ".MEEEERRRRRRRRRRRRRRRRRRRREEE..",
    ".MMEEEEERRRRRRRRRRRRRRRREEEE...",
    "..MMEEEEEEEEEERRRRRRREEEEEEE...",
    "..MMMEEEEEEEEEEEEEEEEEEEEEE....",
    "...MMMEEEEEEEEEEEEEEEEEEEE.....",
    "....MMMEEEEEEEEEEEEEEEEEM......",
    ".....MMMMEEEEEEEEEEEEEEM.......",
    ".......MMMMEEEEEEEEEEM.........",
    "........MMMMMMMMMMMM...........",
    "............MMMMM.............."
  ] };

  const reflection = { x: 7, y: 22, rows: [
    "......WW..................",
    "....WWWWW.................",
    "WW.WWWWWW.................",
    "WW.WWWWW..................",
    "..WWWWW...................",
    ".WWWWW....................",
    ".WWWW.....................",
    ".WWWW.....................",
    ".WWW......................",
    "..........................",
    "..WW......................",
    ".WWWW.....................",
    ".WWWW.....................",
    "..WW......................",
    "........................PP",
    "........................PP",
    "..........................",
    "......................PP..",
    "....................PPPP..",
    "...................PPPP...",
    "...................PP.....",
    "..........................",
    "..........................",
    "..........................",
    ".....CCC..................",
    "........CCCC.............."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 14, y + 9, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function disk(x, y, radius, color) {
    for (let j = -radius; j <= radius; j++) {
      const span = Math.floor(Math.sqrt(radius * radius + radius / 2 - j * j));
      for (let i = -span; i <= span; i++) dot(x + i, y + j, color);
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const phase = t * Math.PI / 24;
    paint(glass);
    paint(liquid);
    for (let x = 5; x <= 35; x++) {
      const y = 28 + Math.round(Math.sin(phase * 2 + x * .17) + .006 * (x - 20) ** 2);
      for (let j = y; j <= 33; j++) dot(x, j, j === y ? "P" : j < y + 4 ? "R" : "E");
    }
    const bubble = t % 24;
    if (bubble < 21) {
      const x = (t < 24 ? 23 : 16) + Math.round(Math.sin(bubble * .36));
      const y = 42 - Math.floor(.56 * bubble);
      disk(x, y, bubble < 6 || bubble > 17 ? 1 : 2, "P");
      dot(x - 1, y - 1, "F");
    }
    paint(reflection);
    return canvas;
  };
})();
return healthpotion_16bit;
},
coin: function(){
const coin_16bit = (() => {
  // 跳ねる金貨　12fps・36コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 75;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", W: "#fffefd", H: "#733828", O: "#ca7026",
    T: "#ea9647", G: "#ffbf2f", Y: "#fff28a", I: "#ffdf9e"
  };

  const gold = { x: -2, y: -2, rows: [
    ".....................KKKKKKKKKKK.....................",
    ".................KKKKKKKKKKKKKKKKKK..................",
    "..............KKKKKKKKOOOOOOOOOKKKKKKK...............",
    "............KKKKKKGGGGGYYYYYYYGOOOKKKKKK.............",
    "...........KKKKGGGGYYYYYYYYYYYYYYYOOOKKKK............",
    "..........KKKGGGGYYYYYYYYYYYYYYYYYYYOOOKKKK..........",
    "........KKKKGGGYYYYYYYYYGGGGGGYYYYYYYYOOKKKK.........",
    ".......KKKKGGYYYYYYYYYYYYYYGGGGGGYYYYYYYOOKKK........",
    ".......KKGGGYYYYYWWWWWYOOOOOOOGGGGGGYYYYYOOKKK.......",
    "......KKKGGYYYYWWWWWWWOOOOOOOOOOOGGGGYYYYYOOKKK......",
    ".....KKKGGYYYYWWWYOOOOOYYYOYYYOOOOOGGGGYYYYOOKKK.....",
    "....KKKGGYYYYWWWOOOOYYYYGOOOGYYGGOOOOGGGYYYYOHKK.....",
    "....KKGGYYYYWWWOOOYYYGGGOOOOOGGGGGGOOOGGGYYYYOKKK....",
    "...KKKGGYYYWWWOOOYYGGGGOOOYOOOGGGGGGOOOGGGYYYOOKKK...",
    "...KKGGYYYWWWOOYYGGGGGOOOYYYOOOGGGGGGGOOGGYYYYOHKK...",
    "..KKKGGYYWWWOOYYGGGGGOOOYYYYYOOOGGGGGGGOOGGYYYOOKKK..",
    "..KKHGYYYWWOOOYGGGGGOOOYYYYYYYOOOGGGGGGOOOGGYYYOHKK..",
    "..KKGGYYYYYOOYGGGGGOOOYYYYGYYYYOOOGGGGGGOOGGYYYOOKK..",
    ".KKKGYYYYYOOYYGGGGGOOYYYYTGGYYYYOOOGGGGGGOOGYYYYOKKK.",
    ".KKHGYYYGGOOYGGGGGOOYYYYTGGGGYYYYOOGGGGGGOOGGYYYOHKK.",
    ".KKOGYYYGOOYGGGGGOOOYYYTTGGGGGYYYOOOGGGGGGOOGYYYOOKK.",
    ".KKOGYYYGOOYGGGGOOOYYYTTTGGGGGGYYYOOOGGGGGOOGYYYOOKK.",
    "KKKOYYYGGOOGGGGOOOYYYYTTGGGGGGGYYYYOOOGGGGOOGOYYYOKKK",
    "KKHOYYYGOOGGGGOOIIIYYTTTGGGGGGGGYYYYOOOGGGGOOOYYYOHKK",
    "KKHOYYYGOOGGGOOOIIIYTTTTGGGGGGGGGYYYYOOOGGGOOOYYYOHKK",
    "KKHOYYYGOOGGOOOYIIITTTTGGGGGGGGGGGYYYYOOOGGOOOYYYOHKK",
    "KKHOYYYGOOGOOOYYYYTTTTTGGGGGGGGGGGGYYYYOOOGOOOYYYOHKK",
    "KKHOYYYGOOGGOOOYYYYTTTTTGGGGGGGGGGYYYYOOOGGOOOYYYOHKK",
    "KKHOYYYGOOGGGOOOYYYYTTTTGGGGGGGGTYYYYOOOGGGOOOYYYOHKK",
    "KKHOOYYYOOGGGGOOOYYYYTTTTGGGGGGTYYYYOOOGGGGOOYYYOOHKK",
    "KKKOOYYYGOOGGGGOOOYYYYTTTGGGGTTYYYYOOOGGGGOOOYYYOOKKK",
    ".KKHOYYYGOOGGGGOOOOYYYTTTTGTTTTYYYOOOOGGGGOOOYYYOHKK.",
    ".KKHOYYYYOOGGGGGOOOOYYYTTTTTTTYYYOOOOGGGGOOOYYYYOHKK.",
    ".KKHOOYYYGOOGGGGGOOOYYYYTTTTTYYYYOOOGGGGOOOOYYYOOHKK.",
    ".KKKHOYYYGOOGGGGGGOOOYYYYTTTYYYYOOOGGGGGOOOOYYYOHKKK.",
    "..KKHOOYYYOOOGGGGGGOOOYYYYTYYYYOOOGGGGGOOOOYYYOOHKK..",
    "..KKHHOYYYYOOOGGGGGGOOOYYYYYYYOOOGGGGGOOOOYYYYOHHKK..",
    "..KKKHOOYYYOOOGGGGGGGOOOYYYYYOOOGGGGGOOOOOYYYOOHKKK..",
    "...KKHHOYYYYOOOGGGGGGGOOOYYYOOOGGGGGOOOOOYYYYOHHKK...",
    "...KKKHHOYYYYOOOOOGGGGOOOOYOOOOGGGOOOOOOYYYYOHHKKK...",
    "....KKKHOOYYYYOOOOOOOGGOOOOOOOGGOOOOOOOYYYYOOHKKK....",
    ".....KKHHOOYYYYYOOOOOOOOOOOOOOOOOOOOOYYYYYOOHHKK.....",
    ".....KKKHHOOYYYYYOOOOOOOOOOOOOOOOOOOYYYYYOOHHKKK.....",
    "......KKKHHOOYYYYYYYOOOOOOOOOOOOOYYYYYYYOOHHKKK......",
    ".......KKKHHHOOYYYYYYYYOOOOOOOYYYYYYYYOOHHHKKK.......",
    "........KKKHHHOOOYYYYYYYYYYYYYYYYYYYOOOHHHKKK........",
    ".........KKKKHHHOOOYYYYYYYYYYYYYYYOOOHHHKKKK.........",
    "..........KKKKHHHHHOOOOYYYYYYYOOOOHHHHHKKKK..........",
    "............KKKKHHHHHHOOOOOOOOOHHHHHHKKKK............",
    ".............KKKKKKHHHHHHHHHHHHHHHKKKKKK.............",
    "...............KKKKKKKKHHHHHHHKKKKKKKK...............",
    "..................KKKKKKKKKKKKKKKKK..................",
    "......................KKKKKKKKK......................"
  ] };

  const rim = { x: 19, y: 0, rows: [
    "....KKK....",
    "...KOOOK...",
    "..KOYYYOK..",
    ".KOGGGGOOK.",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGOOOOOOHK",
    "KHGOOOOOOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGOOOOOOHK",
    "KHGOOOOOOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGOOOOOOHK",
    "KHGOOOOOOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGOOOOOOHK",
    "KHGOOOOOOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGOOOOOOHK",
    "KHGOOOOOOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHGGGGGGOHK",
    "KHOGGGGOOHK",
    ".KHOGGOOHK.",
    "..KHOOOHK..",
    "...KHHHK...",
    "....KKK...."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 13, y + 17, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function shine(x, y, radius, color = "W") {
    for (let i = -radius; i <= radius; i++) {
      dot(x + i, y, color);
      dot(x, y + i, color);
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 36;
    const lift = -Math.round(7 * Math.sin(t * Math.PI / 36) ** 2);
    const angle = t * Math.PI / 18;
    const width = Math.round(26 * Math.abs(Math.cos(angle)));
    paint(rim, 0, lift);
    if (width > 2) {
      gold.rows.forEach((row, j) => {
        for (let i = -width; i <= width; i++) {
          const index = Math.round((1 + i / width) * (row.length - 1) / 2);
          dot(24 + i, gold.y + j + lift, row[index]);
        }
      });
    }
    if (t >= 15 && t <= 21) shine(37, 5 + lift, 4 - Math.abs(18 - t));
    return canvas;
  };
})();
return coin_16bit;
},
bell: function(){
const bell_16bit = (() => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 69;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#401c24", W: "#fffefd", G: "#f5a826",
    Y: "#fff28a", O: "#d37c27", H: "#773125", T: "#ffcf36",
    V: "#99451f"
  };

  const bell = { x: 10, y: 7, rows: [
    "....................KKKKKKKK....................",
    "...................KKKKKKKKKK...................",
    "..................KKKGYYGGGKKK..................",
    ".................KKKGWWWGGGGKKK.................",
    "................KKKWWYYGGGGGGKKK................",
    "................KKGWWYGHHGGGGGKK................",
    "...............KKKYYYHKKKKHGGGKKK...............",
    "...............KKOYYHK....KHGGOKK...............",
    "...............KKOGGKK....KKGGOKK...............",
    "...............KKOGGKK....KKGGOKK...............",
    "...............KKKOGHKKKKKKHGOKKK...............",
    "..............KKKKOOGOOOOOOGOOKKKK..............",
    ".............KKKKOTTTTTTTTTOOOOKKKK.............",
    "............KKKOTTTTTTTTTTTTTOOOOKKK............",
    "..........KKKKTTTTTTTTTTTTTTTTTGOOKKK...........",
    ".........KKKKTTTWWWWWWTTTTTTTTTGGOOKKK..........",
    ".........KKTTTTYWWWWWWTTTTTTTTTTGGGOKKK.........",
    "........KKKTTTWWWWWWWWTTTTTTTTTTGGGGOKKK........",
    "........KKTTTWWWWWWWWWTTTTTTTTTTTGGGGOKK........",
    ".......KKKTTTWWWWWWWWWTTTTTTTTTTTGGGGOKKK.......",
    ".......KKTTTYWWWWWWTTTTTTTTTTTTTTTGGGGOKK.......",
    "......KKKTTTYWWWWWWTTTTTTTTTTTTTTTGGGGOKKK......",
    "......KKOTTTYWWWWWWTTTTTTTTTTTTTTTGGGGOOKK......",
    "......KKOTTYYWWWWWWTTTTTTTTTTTTTTTGGGGGOKK......",
    "......KKOTTYYYYTTTTTTTTTTTTTTTTTTTGGGGGOKK......",
    "......KKOTTTTTTTTTTTTTTTTTTTTTTTTTGGGGGOKK......",
    ".....KKKOTTTTTTTTTTTTTTTTTTTTTTTTTGGGGGOKKK.....",
    ".....KKOOTTTTTTTTTTTTTTTTTTTTTTTTTGGGGGOOKK.....",
    ".....KKOOTTTTTTTTTTTTTTTTTTTTTTTTTGGGGGOOKK.....",
    ".....KKOTTTTTTTTTTTTTTTTTTTTTTTTTTGGGGGOOKK.....",
    ".....KKOTTTTTTTTTTTTTTTTTTTTTTTTTTGGGGGOOKK.....",
    ".....KKOTTTTTTTTTTOOOOOOOOOOOOOOOOOOGGGOOKKK....",
    "....KKKOTTGGGTWWWWWTTTTTTTTTTTTTTTTGGGOOOOKK....",
    "....KKOOGGTTTYWWWWWTTTTTTTTTTTTTTTTTTTGGOOKKK...",
    "...KKKGGTYYYWWWWWWWTTTTTTTTTTTTTTTTTTTTTGGOKK...",
    "..KKKGGTYYYYWWWWWWWTTTTTTTTTTTTTTTTTTTTTGGGKKK..",
    ".KKKGTYYYYYYWWWWWWWTTTTTTTTTTTTTTTTTTTTTGGGGKKK.",
    "KKKGTYYYYYTTWWWWWWWTTTTTTTTTTTTTTTTTTTTTGGGGGKKK",
    "KKGGTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTGGGGGGKK",
    "KKGTTTTTGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGKK",
    "KKGTTGGOOOOOODDDDDDDDDDDDDDDDDDDDDDOOOOOOGGGGGKK",
    "KKGGGOOODDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDOOOGGGKK",
    "KKGOOODDDDDDHHHHHHHHHHHHHHHHHHHHHHHHDDDDDDOOOGKK",
    "KKOOODDDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHDDDOOOKK",
    "KKKOHHDHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHDHHOOKK",
    ".KKKOHHHHVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVHHHHOKKKK",
    "..KKKOHHHVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVHHHOKKKK.",
    "...KKKKOOOOGGGGGGGGGGGGGGGGGGGGGGGGGGOOOOKKKK...",
    "....KKKKKOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOKKKKK....",
    "......KKKKKKKKKOOOOOOOOOOOOOOOOOOKKKKKKKKK......",
    "........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK........",
    "..............KKKKKKKKKKKKKKKKKKKK.............."
  ] };

  const clapper = { x: 26, y: 46, rows: [
    "....KKKKKKKK....",
    "...KKKKKKKKKK...",
    "..KKKOGGGOOKKK..",
    ".KKKGTTTGGGOKKK.",
    "KKKTTTTTTTGGOKKK",
    "KKTTWWWTTTTGGOKK",
    "KKTTWWWTTTTGGOKK",
    "KKTTTTTTTTTGGOKK",
    "KKTTTTTTTTTGGOKK",
    "KKTTTTTTTTTGGOKK",
    "KKOTTTTTTTGGOOKK",
    "KKKOGTTTYYYOOKKK",
    ".KKKOOGGGOOOKKK.",
    "..KKKOOOOOOKKK..",
    "...KKKKKKKKKK...",
    "....KKKKKKKK...."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x, y, 1, 1);
  }

  // Two integer shears keep the pixel grid solid around the top loop.
  function swing(part, lean) {
    part.rows.forEach((row, j) => {
      const y = part.y + j;
      const shift = Math.round((y - 12) * lean);
      for (let i = 0; i < row.length; i++) {
        const x = part.x + i + shift;
        dot(x, y - Math.round((x - 34) * lean), row[i]);
      }
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 36;
    const angles = [0,2,5,7,6,3,-2,-6,-8,-6,-2,2,5,5,3,0,-3,-3,-2,0,1,1];
    const lean = (angles[t] || 0) * Math.PI / 180;
    swing(bell, lean);
    swing(clapper, (angles[t - 1] || 0) * Math.PI / 240);
    return canvas;
  };
})();
return bell_16bit;
},
skull: function(){
const skull_16bit = (() => {
  // ドクロ　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 69;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#22182a", D: "#403040", B: "#7a6270", S: "#a7908b",
    A: "#c7b29f", C: "#eedbb6", W: "#fff8df"
  };

  const mouth = { x: 9, y: 28, rows: [
    "......DDDDDDDDDDDDDDDD......",
    ".....DDDDDDDDDDDDDDDDDD.....",
    "....DDDDDDDDDDDDDDDDDDDD...B",
    "BB.DDDDDDDDDDDDDDDDDDDDDD.BB",
    "BBBBDDDDDDDDDDDDDDDDDDDDDBBB",
    "BBKKKKKKKKKKKKKKKKKKKKKKKKBB",
    "BBKKKKKKKKKKKKKKKKKKKKKKKKBB",
    "BBBKKKKKKKKKKKKKKKKKKKKKKBBB",
    "BBBKKKKKKKKKKKKKKKKKKKKKKBB.",
    ".BBKKKKKKKKKKKKKKKKKKKKKKBB.",
    ".BBKKKKKKKKKKKKKKKKKKKKKKBB.",
    ".BBBKKKKKKKKKKKKKKKKKKKKBBB.",
    ".BBBKKKKKKKKKKKKKKKKKKKKBBB.",
    ".BBBKKKKKKKKKKKKKKKKKKKKBBB.",
    ".BBBKKKKKKKKKKKKKKKKKKKKBB..",
    ".BBBBKKKKKKKKKKKKKKKKKKBBB..",
    "..BBBKKKKKKKKKKKKKKKKKKBB...",
    "...BBBBBBBBBBBBBBBBBBBBB....",
    "....BBBBBBBBBBBBBBBBBBBB....",
    ".....BBBBBBBBBBBBBBBBBB....."
  ] };

  const jaw = { x: 8, y: 33, rows: [
    "..KKKKKKKKKKKKKKKKKKKKKKKKKK..",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKKKK.",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKKKK.",
    ".KBSSKKKKKKKKKKKKKKKKKKKASSBK.",
    "KBSSAKCWCKKKCCKKKCCKKKCCAASSBK",
    "KBSAACWWWCWCWWCWCWWCWCWWCAASBK",
    "KBSAACCWCCWCCCCWCCCCWCCCCAASBK",
    "KBSAACCCCWWWCCWWWCCWWWCCCAASBK",
    "KBSSAACCCWWWWWWWWWWWWCCCAASSBK",
    "KBBSSAACCCCCCWWWWWWCCCCAASSBBK",
    ".KBBSSAACCCCCCCCCCCCCCAASSBBK.",
    "..KBBSSAAAAAAAAAAAAAAAASSBBK..",
    "...KBBSSSSSSSSSSSSSSSSSSBBK...",
    "....KBBBBBBBBBBBBBBBBBBBBK....",
    ".....KKKKKKKKKKKKKKKKKKKK....."
  ] };

  const skull = { x: -2, y: -2, rows: [
    "..................KKKKKKKKKKKKKKK..................",
    "................KKKKKKKKKKKKKKKKKKKK...............",
    ".............KKKKKKBBBBBBBBBBBBBKKKKKKK............",
    "...........KKKKKKBBBBSSWWWCCCCCCSBBKKKKKK..........",
    "..........KKKKBBBCCCWWWWWWWWWWCCCCSBBBKKKK.........",
    ".........KKKBBSCWWWWWWWWWWWWWWWWWWCCSBBBKKK........",
    ".......KKKKBSCWWWWWWWWWWWWWWWCCWWWWWWSSBBKKK.......",
    "......KKKKBCWWWWWWWWWWWWWWWWWCCCCCWWWWCSSBKKK......",
    ".....KKKBBCWWWWWWWWWWWWWWWWWWCCCCWWWWWWCCSBKK......",
    "....KKKBSCWWWWWWWWWWWWWWWWWWWCCCCWWWWWWWCCSKKK.....",
    "...KKKBSWWWWWWWWWWWWWWWWWWWWWCCCWWWWWWWWCCSBKKK....",
    "...KKBSWWWWWWWWWWWWWWWWWWWWWWCCCCWWWWWWWWCCSBKKK...",
    "..KKKBCWWWWWWWWWWWWWWWWWWWWWWCCCCCCWWWWWWWCSSBKK...",
    "..KKBSWWWWWWWWWWWWWWWWWWWWWWCCWWWCCCWWWWWWCCSSKKK..",
    "..KKBCWWWWWWWWWWWWWWWWWWWWWWCWWWWWWWWWWWWWCCSSBKK..",
    ".KKKSWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCSSKKK.",
    ".KKBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCSSBKK.",
    "KKKSWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCSBKK.",
    "KKBCWWWWWWWWWDDDDDWWWWWWWWWWWWWWWDDDDDWWWWWCCCSBKKK",
    "KKBCWWWWWWWDDDDDDDDDWWWWWWWWWWWDDDDDDDDDWWWCCCSSBKK",
    "KKBCCWWWWADDDDKKKDDDDAWWWWWWWADDDDKKKDDDDAWCCCSSBKK",
    "KKBSCWWWADDKKKKKKKKKDDAWWWWWADDKKKKKKKKKDDACCCSSBKK",
    "KKBBCCWADDKKKKKKKKKKKDDAWWWADDKKKKKKKKKKKDDACCSSBKK",
    "KKBBCCWADKKKKKKKKKKKKKDAWWWADKKKKKKKKKKKKKDACCSSBKK",
    "KKKBCCCDDKKKKKKKKKKKKKDDWCCDDKKKKKKKKKKKKKDDCCSSBKK",
    ".KKBSCADKKKKKKKKKKKKKKKDACADKKKKKKKKKKKKKKKDACSBKKK",
    ".KKBSCADKKKKKKKKKKKKKKKDACADKKKKKKKKKKKKKKKDASSBKK.",
    ".KKBSCAAKKKKKKDDDDDKKKKAACAAKKKKDDDDDKKKKKKAASBBKK.",
    ".KKBBSCADKKKDDDDDDDDDKDAWWCADKDDDDDDDDDKKKDASSBBKK.",
    ".KKKBBSAAKKDDDDDDDDDDDAAWWWAADDDDDDDDDDDKKAASBBKKK.",
    "..KKKBBAAAKKDDDDDDDDDAAAKKKAAADDDDDDDDDKKAAABBKKK..",
    "...KKKBBAAAKKKDDDDDKAAAWKKKWAAAKDDDDDKKKAAABKKKK...",
    "....KKKBBAAAADKKKDAAAAWKKKKKWAAAADKKKDAAAABKKKK....",
    ".....KKKBWWAAAAAAAAAWWWKKKKKWWWAAAAAAAAACBBKK......",
    "......KKBSWWWAAAAAWWWWKKKKKKKWWWWAAAAAWWCSBKK......",
    "......KKBCCWWWCCCWWWWWKKKWKKKWWCCCCCCCCCCSBKK......",
    "......KKBCCCCSSSWWCSSSSSSSSSSSSSWCSSSSSSSSBKK......",
    "......KKBSSSSSSWWWWCSSWCSSSWCSSWWWCSSSSSSBBKK......",
    "......KKBBBBBBSWWWWCSWWWCSWWWCSWWWCSSSSBBBKKK......",
    "......KKKBBBBBSWWWWCDWWWCDWWWCDWWWCSBBBBKKKK.......",
    ".......KKKKBBBSCWWCCDWWWCDWWWCDCWCCSBBKKKKK........",
    "........KKKKKKKCCCCCDCWCCDCWCCDCCCCKKKKKK..........",
    "..........KKKKKKCCCSDSCCSDSCCSDSCCKKKKK............",
    "..............KKKKKKKKKKKKKKKKKKKKKK...............",
    "...............KKKKKKKKKKKKKKKKKKKK................"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 8, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const clack = pulse(t, 5, 10, 11, 14) + pulse(t, 14, 18, 20, 23);
    paint(mouth);
    paint(jaw, 0, Math.round(5 * clack));
    paint(skull);
    return canvas;
  };
})();
return skull_16bit;
},
wolf: function(){
const wolf_16bit = (() => {
  // オオカミ　12fps・68コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 80;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#495579", S: "#707f9e",
    A: "#9cb9d0", C: "#daeaff", W: "#fffefd", G: "#ffbf2f",
    Y: "#fff28a", p: "#ff90b5"
  };

  const tail = { x: -3, y: 22, rows: [
    "...........KKKKKKKKK.",
    "..........KDDDDDDDDDK",
    ".........KDDBBBBBBBDK",
    "........KDDBBBBBBBBDK",
    "........KDBBSSSSSBBDK",
    ".......KDDBSSSSSSBDK.",
    "......KDDBBSSSSSBBDK.",
    ".....KDDBBSSSSSSBBDK.",
    ".....KDDBBSSSSSSBBDK.",
    ".....KDDBSSSSSSBBBDK.",
    "......KDDSSSSSSBBDK..",
    "......KDDBSSSSBBBDK..",
    "......KDDBSBBSBBBDK..",
    ".....KDDDBBBSSBBDK...",
    "....KDDDBBCBSBBBDK...",
    "...KDDBBBCCBSCBDDK...",
    "..KDDBBBCCBCCCDDK....",
    ".KDDBBBBCCCCCDDDK....",
    "..KDDDBCCCCCCDDK.....",
    "..KDDBCCCCCCDDK......",
    "..KDBCCCCBDDKK.......",
    ".KDBBBDDDDDK.........",
    "KDDDDDKKKKK..........",
    ".KKKKK..............."
  ] };

  const wolf = { x: 8, y: -1, rows: [
    "................KK................................",
    "...............KDDKKK...................KK........",
    "...............KDDDDDKK................KDDKK......",
    "...............KDDBDDDDK..............KDDDDDK.....",
    "................KDBBDDDDK............KDDDBDDK.....",
    "................KDBBBDDDDK..........KDDDBBDDK.....",
    "................KDBBpBDDDDK.........KDDBBBDDK.....",
    "................KDDBppBDDDK........KDDBBpBDDK.....",
    "................KDDBpppBDDDK....KKKDDBBppBDDK.....",
    ".................KDBppppBDDDKKKKDDDDBBBppBDDK.....",
    ".................KDBBpppBBDDSSAAADBBBBpppBDK......",
    ".................KDBBppppBSSAAAAAAAASBpppDDK......",
    ".................KDBBpppppAAAAAAAAAAAApppDDK......",
    ".................KDBBpppAAAAAAAAAAAAASpppDDK......",
    "..................KDBppSSAAAAAAAAAAAASSSpDDK......",
    "..................KDSSSSSSSAAAAAAAAASSSSSDDK......",
    ".................KKDSSSSSSSSSAAAAAASSSSSBDDK......",
    "................KDDSSSSSSSSSSSSAAAASSSSSBBDDK.....",
    "...............KDDBSSSSSSSSSSSSSSASCSSSBBBBDDK....",
    "..............KDDBSSSSSSSSSSSSSSSCCCCCSBBBBBDDK...",
    "..............KDBBSSSSSSSSSSSSSSCCCWWCCWWWCDDKK...",
    ".............KDBBSSSSCCCSSSSSSSCCCWWWWWWWWWWKKKK..",
    "............KDDBBSSCCCCCCCCSSCCCCWWWWWWWWWWKKKKKK.",
    "..........KKDDBBSCCCCCCCCCCCCCCCCWWWWWWWWWKKKKKKKK",
    "........KKDDDBBCCCCCCCCWWWWCCCCCWCWWWWWWWWWKKKKKK.",
    "......KKDDDDDCCCCCCCCCCCWWWWWWWWWCWWWWWWWWWWKKKCK.",
    "....KKDDSSDDDADDBBCCCCCCCCWWWWWWWCCWWWWWWWWWWWCCK.",
    "...KDDSSSAAAADDBBBBBBCCCCCCWWWWWWWCCDDDWWWWWWCCK..",
    "...KBBSAAAAASDBBBBBBCCCCCCCCCWWWWWWCCCCDDDDCCCK...",
    "..KDBAAAAASSDBBBBDDCCCCCCCCCCCCWWWWWCCCCCCCCCK....",
    "..KBAAAAASSDDDDDDDCCCCDBBBCCCCCCCCCCCCCCCCCKK.....",
    "..KBBSSSSSSSSSSSDDBBDDDDDBBBCCCCCCCCCCCCDDK.......",
    ".KDBSSSSSSSSSSSSDBDDDDSCDDDBBBCCCCCCDDKKKK........",
    ".KDBSSSSSSSSSSSDDDDDSCCCCWWDDDDDWWWCCCK...........",
    ".KBSSSSBBSSSSSSDDDSSCCCCCCWWWWWWWWCCCK............",
    "KDBSSSSSBBBCCCCDCCCCCCCCCCCWWWWWWWCCK.............",
    "KDDDBBBBBBBBCCCCCCCCCCCCCCCCCWWWWCCCK.............",
    ".KDDDDBBBBBBBCCCCCCCCCCCDDCCCCWWWCCDK.............",
    "..KKDBBBBDDDBBCCCCCCCDDDDDDCCCCWCCCDK.............",
    "...KDBBBBDDDDDDCCDDDDDDDDDDDCCCCCCDDK.............",
    "..KDDBBBDDDDDDDDDDDDKKKDDDDDBCCCCDDDK.............",
    "..KDDBBBDDDDDDDDKKKK..KDDDDDDBCCCDDK..............",
    "..KDBBBDDDDDDDDK......KDDDDDKBBCBDDK..............",
    "..KDBBBDKDDDDDDK......KDDDDDKBBBBDDK..............",
    ".KDDBBBDKKDDDDDDK.....KDDDDDKBBBBDDK..............",
    ".KDBBBBBDKDDDDDDK.....KDDDDDKDBBBDDKK.............",
    ".KDAAAAADKDDBBBBDK....KDDBBBDDBBAAAAAK............",
    ".KAWWWWWADDBSSSBBDK...KDBSSBBDDAWWWWWAK...........",
    "KBCCCCCCABDBSSSBBDK...KDBSSBBDBCCCCCCABK..........",
    "KBCCCCCCABDDBBBBDDK...KDDBBBDDBCCCCCCABK..........",
    "KBACCCCAABDDDDDDDK.....KDDDDDKBACCCCAABK..........",
    ".KBAAAAABDDKKKKKK.......KKKKKKDBAAAAABDK..........",
    "..KBBBBBKKK...................KKBBBBBKK...........",
    "...KKKKK........................KKKKK............."
  ] };

  const gaze = { x: 30, y: 12, rows: [
    "DDD................DD",
    "DDDDDDDK.........DDDD",
    "..DDDDDDDD.....DDDDD.",
    "...KGWDDDD.....DDDGK.",
    "..KGGWWKKYK....KGGGK.",
    "..KGGGKKKGK....KGGGK.",
    "..KGGGKKKGK.....KGK..",
    "...KGGGKGK.......K...",
    "....KGGKK............",
    ".....KKK............."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 14, y + 14, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function bend(part, shift, dy = 0) {
    part.rows.forEach((row, j) => {
      const dx = Math.round(shift(j, part.y + j));
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
    if (sx <= 0 || sy <= 0) return;
    const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
    const x = cx + dx + Math.round((part.x - cx) * sx);
    const y = cy + dy + Math.round((part.y - cy) * sy);
    for (let j = 0; j < h; j++) {
      const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
      for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 68;
    const a = t * Math.PI / 34;
    bend(tail, (j, y) => Math.sin(2 * a - j * .09) * (y - 23) * .16);
    paint(wolf);
    const narrow = pulse(t, 15, 21, 26, 31);
    stretch(gaze, 39, 17, 1, 1 - .65 * narrow);
    return canvas;
  };
})();
return wolf_16bit;
},
tortoise: function(){
const tortoise_16bit = (() => {
  // リクガメ　12fps・68コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 76;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", W: "#fffefd", P: "#ff8980", j: "#482333",
    H: "#713722", J: "#9c5225", O: "#c77431", T: "#eca54d",
    I: "#ffdb87", V: "#54251e", N: "#8c4a22", U: "#be722c"
  };

  const feet = { x: -4, y: 24, rows: [
    "...........................................KKKK...",
    "....KKKKKK................................KKKKKK..",
    "..KKKKKKKKKKK........KKK.................KKKNNKKK.",
    ".KKKKTTJJKKKKKKKK...KKKKK....KKKKKKKKKKKKKKNUNNKKK",
    "KKKTTTTTTTJJKKKKKKKKKKNKKK..KKKKKKKKKKKKKKVUUUNVKK",
    "KKTTTTTTTTTTTJJJKKKKKNNNKKK.KKJJJJJJJJJJKKVUUUNVKK",
    "KKKTTTTTTTTTTTTTTJJKVUUNVKK.KKJJJJJTTTTJKKVUUUNVKK",
    ".KKKTTTTTTTTTTTTTTTJJUUNVKK.KKJTTTTTTTTJKKVUUUNVKK",
    "..KKKKTTTTTTTTTTTTTJVUUNVKK.KKJTTTTTTTJJKKVUUUNVKK",
    "...KKKKTTTTTTTTTTTJJVUUNVKK.KKJTTTOOOTJJKKVUUUNVKK",
    ".....KKJTTTTTTOTTTJKVUUNVKKKKKJTTTOOOTJKKKVUUUNVKK",
    ".....KKJTTTTTOOOTJJKVUUNVKKKKJTTTTTTTTJKKKVUUUNVKK",
    ".....KKJTTTTTTOTTJKKVUUNVKKKKJTOOOTTTJJKKKVUUUNVKK",
    ".....KKJTTOTTTTTJJKKVUUNVKKKKJTOOOTTTJJKKKVUUUNVKK",
    ".....KKJTOOOTTTTJKKKVUUNVKKKKJTOOOTTTTJKKKVUUUNVKK",
    ".....KKJTTOTTTTJJKKKHHHHHHKKKJJTTTTTTTTJKKHHHHHHKK",
    ".....KKJTTTITTTIKKKKHHHHHHKKKKJTTITTTITJJJHHHHHHKK",
    ".....KKJJTTIITIIIKKKHHHHHHKKKKJJTIITTIITJJJHHHHHKK",
    ".....KKKJTIIITIIIJKKKKKKKKKKKKKJIIIIIIIITJJKKKKKKK",
    "......KKJJIIIIIIIIJKKKKKKKK..KKJIIIIIIIIIJKKKKKKK.",
    "......KKKKKKKKKKKKKKK........KKKKKKKKKKKKKKK......",
    ".......KKKKKKKKKKKKK..........KKKKKKKKKKKKK......."
  ] };

  const face = { x: 23, y: 12, rows: [
    ".................KKKKKKKK........",
    "...............KKJJJJJJJJK.......",
    ".............KKJJOTTTOOOOJKK.....",
    "............KJJOOTTIITTTTOJJK....",
    "...........KJOOTTTIIITTTTTOJJK...",
    "...........KJOTTIIIITTTTTTTOJJK..",
    "..........KJOTTIIIITTTTTTTTTOJK..",
    "..........KJOTTIITTTTTTTTTTTTOJK.",
    ".........KJOTTTTTTTTTTTTTTTTHTJK.",
    ".........KJOTTTTTTTTTTTTTTTTHTJJK",
    "........KJOTTTTTTTTTTTTTTTTTTTOJK",
    "....KKKKJJTTTTTTTTTTTTTTTTTTTTOJK",
    ".KKKJJJJOTTTTIIPPPTTTTTTTTTTTHHJK",
    "KJJJJJOOOTTTTIPPPPPTHHTTIIHHHIOK.",
    ".KJJOOOOTTTTIIIPPPIIIIHHHHIIITJK.",
    ".KJOOOOTTTTTIIIIIIIIIIIIIIIIIOJK.",
    "..KJOOTTTTTTIIIIIIIIIIIIIIIIOJK..",
    "...KJOOTTTTTIIIIIIIIIIIIIIIOJK...",
    "....KJOOTTTIIIIIIIIIIIIIIOJKK....",
    "....KJOOTTTIIIIIIIIIIOJJJJK......",
    ".....KJOOTTOOOOOOOOJJJJKKK.......",
    "......KJOOOOOOOKKKKKKKK..........",
    "......KJJOOKKKK..................",
    ".......KJKK......................",
    "........K........................"
  ] };

  const eye = { x: 42, y: 17, rows: [
    ".KKK.",
    "KKWWK",
    "KKWWK",
    "KKKKK",
    "KKKKK",
    "KHHHK",
    ".KKK."
  ] };

  const blink = { x: 42, y: 21, rows: [
    "KKKKK",
    "KKKKK"
  ] };

  const shell = { x: -2, y: 0, rows: [
    "..................KKKKKK.....................",
    "..............KKKKKKKKKKKKKK.................",
    "............KKKKKKKjjjjKKKKKKKK..............",
    "...........KKKKjjjjjjHHHjjjKKKKK.............",
    "..........KKKjjjjHHHHOOOJHjjjjKKK............",
    ".........KKKjjHHJOOOIIIOOOJHHjjKKK...........",
    "........KKKjjHHHOOIIIIIOOOHHJHHjKKK..........",
    ".......KKKjHJOHHIIIIIOOOOOHHOOJHjKKK.........",
    "......KKKjJJOOHHIIIOOOOOOOHHHOOJHjKKK........",
    ".....KKKjJOOOHHHOOOOOOOOOOOHHOOOJjjKKK.......",
    ".....KKjJOOOOHHOOOOOOOOOOOOHHOOOOHjjKK.......",
    "....KKKjOOOOOHHOOOOOOOOOOOHHHHHOOOHjKKK......",
    "....KKjJOOOOHHHOHHOOOOOOHHHJTJJHHOOHjKK......",
    "...KKKjOOOOHOOTOOOHHHOOHHJTTTTTJJHHHjKKK.....",
    "...KKHHOOHHOOTTTTOOOHHHHJTTTTTTTTJHJHjKK.....",
    "..KKKHHHHOOTTTTTTTTOOOHHJTTTTTTJJJHHHjKK.....",
    "..KKjJHHHOTTTTTTTTTTOOHHHTTTTJJJJJJHJjKKK....",
    ".KKKjOOHHHTTTTTTTOOOOOHHHJTTJJJJJJJHHHjKK....",
    ".KKjjOOHHHTTTTOOOOOOOOOHHJTJJJJJJJJJHHjKK....",
    ".KKjJJJJHOTTTTOOOOOOOOOHHJTJJJJJJJJJHHjKK....",
    ".KKjJJJJHOTTTOOOOOOOOOOHHHJJJJJJJJJJJHjKK....",
    ".KKjJJJJHOOTTOOOOOOOOOOHHHJJJJJJJJJJJHjKKK...",
    ".KKjJJJJHHOTOOOOOOOOOOHHJHHJJJJJJJJJHJHjKK...",
    "KKKjJJJJJHOOOOOOOOOOOHHJJJJHHJJJJJJHJJHjKK...",
    "KKjjJJJJJHOOOOOOOOOHHHJJJJJJHHHJJHHJJJHjKK...",
    "KKjJJJJJJHHHHHOOOOHHHJJJJJJJJJHHHHJJJHHjKK...",
    "KKjJJJJJJJJJHHHHHHHHJJJJJJJJJJJJHHHHTTTHKKK..",
    "KKTTTTJJJJJJJJJJHHHJJJJJJJJJJJHTTTTJTTTTHKKK.",
    "KKjTTTTTTTTTJJJJJHHJJJTTTJTTTTTTTTTJTTTTHjKK.",
    "KKjTTTTIIIIJIITTTTTTTTTTTJTTTTTTTTTTJTTTTHKKK",
    "KKKjTTTTTTTJTTIIIIIIIITTTJTTTTTTTTTTJTTHjjjKK",
    ".KKjHHHTTTTJTTTTTTTTTTTTTJTTTTTTTTTHHHHjjjKKK",
    ".KKjjjHHHHHJTTTTTTTTTTTTTJTTTTTHHHHHHjjjjKKK.",
    ".KKKKjjjjHHHHHHHHHHHHHHHHHHHHHHHHHHjjjjjKKK..",
    "..KKKKKKjjjjjHHHHHHHHHHHHHHHHHHjjjjjjjjKKK...",
    "....KKKKKKKKKjjjjHHHHHHjjjjjjjjjjjjKKKKKK....",
    ".......KKKKKKKKKKKKKKjjjjjjjKKKKKKKKKKKK.....",
    "............KKKKKKKKKKKKKKKKKKKKKKKK.........",
    "....................KKKKKKKKK................"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 15, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 68;
    const peek = pulse(t, 6, 23, 41, 60);
    const x = Math.round(3 * peek) - 1;
    const y = Math.round(-2 * peek);
    paint(feet);
    paint(face, x, y);
    paint(t >= 32 && t <= 34 ? blink : eye, x, y);
    paint(shell);
    return canvas;
  };
})();
return tortoise_16bit;
},
fairy: function(){
const fairy_16bit = (() => {
  // 妖精　12fps・60コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 76;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#271821", W: "#fffcf5", P: "#ff837f", H: "#783725",
    J: "#a84e29", O: "#cf722e", T: "#ef9945", G: "#ffbd32",
    Y: "#fff38b", V: "#144832", N: "#1a7c42", U: "#45b547",
    L: "#aced55", b: "#2453aa", c: "#198fe5", d: "#66daffdf",
    n: "#c3faffbd", s: "#e9905e", t: "#ffdbaf"
  };

  const farWings = { x: -16, y: -27, rows: [
    ".....KK.............",
    "....KbbKKK..........",
    "...KbbdbbbK.........",
    "..KbdddddbbK........",
    ".KbddnnnnddbK.......",
    ".KbddnnnndddbK......",
    "..KdddddddddbK......",
    "..KbddnddddddbK.....",
    "..KbdddndddddbK.....",
    "..KbddddndddddK.....",
    "...KddddndddddbK....",
    "...KbddddndddddK....",
    "...KbdddddnddddK....",
    "....KbdddddddddbK...",
    ".....KbddddddddbK...",
    ".....KbbdddddddbbK..",
    "......KbddddddddbK..",
    ".......KbdddddddbK..",
    "........KbddddddbbK.",
    ".........KddddddbbK.",
    "..........KdddddbbK.",
    "..........KbddddbbbK",
    "...........KdddddbbK",
    "............KddddbbK",
    ".............KdddbbK",
    "..............KddbK.",
    "..............KdbbK.",
    "..............KddK..",
    ".............KddbbK.",
    "..........KKKdbbKK..",
    ".......KKKbdddbbK...",
    ".....KKbbbdddbbK....",
    "....KbbbddddbbK.....",
    "....KbbddddbbbK.....",
    "...KbbdddddbbK......",
    "...KbdddddbbbK......",
    "..KbbddddbbbK.......",
    "..KbdddddbbK........",
    ".KbdddddbbbK........",
    ".KbbbbbbbbK.........",
    "KbbbbbbbbbK.........",
    ".KKKKbbbbK..........",
    ".....KKKK..........."
  ] };

  const wings = { x: -28, y: -21, rows: [
    ".....KKK.......................",
    "....KbbbKKKK...................",
    "..KKbbcccbbbKK.................",
    ".KbbcddnnccccbKK...............",
    "KbccdnnnnnnddccbKK.............",
    "KbcdnnWWWWWnndccbbK............",
    "KbddnnWWWWWnnnddcbbK...........",
    "KbcdnnnnnnnnnnnddccbK..........",
    "KbbdnnnnnnnnnnnnndccbK.........",
    "KbbcdnnnnnnnnnnnnndccK.........",
    ".KbbdddnnnnnnnnnnnnccbK........",
    "..KbcddddnnnnnnnnnnnccbK.......",
    "...KbddddddnnnnnnnnndcbbK......",
    "...KbcdddddddnnnnnnnnccbK......",
    "....KbccdnnddddnnnnnndccbK.....",
    ".....KbbccdnnddddnnnnnccbK.....",
    "......KbbbccdnnddddnnndccbK....",
    ".......KKbbbccdddddddnndccK....",
    ".........KKbbbcccdddddddccbK...",
    "...........KKbbbccccccdddccK...",
    ".............KKbbbbccccccccK...",
    "............KKKbbbbbbbbbbcccKK.",
    ".........KKKbbbbcccccdddddcbbbK",
    ".......KKbbbbcddddnnnnnddcbbbK.",
    "......KbbbcddnnnnnnnnnddcbbbK..",
    "......KbcddnnnnnnnnnddccbbbK...",
    ".....KbbdnnnnnnnnnnddcccbbK....",
    ".....KbcnWWWnnnnndddcccbbK.....",
    "....KbbdnWWWnnnndddcccbbK......",
    "....KbddnnnnnndddccccbbK.......",
    ".....KbdddddddddccccbbK........",
    ".....KbbcddddcccccbbbK.........",
    "......KbccccccccbbbKK..........",
    "......KbbccccbbbbKK............",
    ".......KKKbbbbKKK..............",
    "..........KKKK................."
  ] };

  const feet = { x: -11, y: 8, rows: [
    "..................KKKKKKKKK.",
    "..........KKKKKKKKKKKKKKKKKK",
    ".........KKKKKKKKKKJJJJJJJKK",
    "........KKKsssJJJJJtttJJJJKK",
    ".......KKKssssssssJttttttJKK",
    ".......KKJsssssssJJttttttJKK",
    ".KKKKKKKKsssssssJJJtttttJKKK",
    "KKKKKKKKJssssssKKJJtttttJKK.",
    "KKJLLNNssssssJKKKKKttttJJKK.",
    "KKKLLNNsssssKKKKKKttttJJKKK.",
    ".KKNNNNsssJKKKKKKKttttJJKK..",
    ".KKNNNNsJKKKK.KKKJtttJJKKK..",
    ".KKKKJJKKKKK.KKKNNtttJJKK...",
    "..KKKKKKKK...KKUUNNNNJKKK...",
    "....KKKK.....KKUUUUNNNJKK...",
    ".............KKKUUUUNNNKK...",
    "..............KKUUUUUNKKK...",
    "..............KKKKKNKKKK....",
    "...............KKKKKKKK.....",
    "..................KKK......."
  ] };

  const tunic = { x: -10, y: -6, rows: [
    ".............KKKKK.................",
    "...........KKKKKKKKKKKKK...........",
    "..........KKKKJJJKKKKKKKKKK........",
    ".........KKKNNNNNVVVVVVKKKKK.......",
    ".........KKNNNNNNNNNNNNJJJKK.......",
    "........KKKUUULLLLLLUUNtJJKKKKKKK..",
    "........KKNUULLLLLLLUUNJtJJKKKKKKK.",
    ".......KKKUULLLLLLLLUUNJJttJJJttKKK",
    "......KKKNUULLLLLLLUUNVJJttttttttKK",
    "......KKNUULLLUULGYYVVVJJJtttttttKK",
    ".....KKKNULLLVVVVGYYUNVJJJJtttJJJKK",
    "....KKKNULLLLUUUUGGGUUVVJJJJJJJKKKK",
    "...KKKNNULLLUUUUUUUUUUUVKJJJKKKKKK.",
    "..KKKVNULLLLNUUUUUUUNUUUVKKKKKKK...",
    ".KKKVNNLLLLVUUUUNUUUNVNUUVKKK......",
    "KKKVVNUUNVVVUUUNNNUUNVVVNNVKK......",
    "KKVVNNVVVVVUUNNNVNUUNVVVVVVKKK.....",
    "KKKKKKVVVVVUNNVVVVNUNVVKKVVVKK.....",
    ".KKKKKKKKVVNVVVVVVVVNVKKKKKKKK.....",
    ".....KKKKKVVVVKKKVVVVVKKKKKKK......",
    "........KKVVKKKKKKKVVKKK...........",
    "........KKKKKKK.KKKKKKK............",
    ".........KKKK.....KKKK............."
  ] };

  const arm = { x: -8, y: -2, rows: [
    ".........KK...",
    "........KtOK..",
    ".......KtttOK.",
    ".......KtttOK.",
    "......KtttttOK",
    "..KKKKKttttOOK",
    ".KOOOtttttOOK.",
    ".KtttttttOOK..",
    "KOOttttOOOK...",
    ".KOttOOOKK....",
    "..KOOKKK......",
    "...KK........."
  ] };

  const head = { x: -7, y: -29, rows: [
    ".......KKKKKKK...................",
    "....KKKKKKKKKKKKK................",
    "...KKKKKOOOOOKKKKK...............",
    "..KKKTGGGGGTTTOOKKKK.............",
    ".KKKTGGGGGGGTTTOOKKKKKKK.........",
    ".KKTGGYYYYGGGTGGGGGKKKKKK........",
    "KKKTTGYYYYJGGGGGGGGGGGJKKKK......",
    "KKTTTTGGGGGGGGGGGGGGGGHHKKKKK....",
    "KKJTTTTJGYYGGYYYYYYYYYGGOHKKKK...",
    "KKJTTTJYYGGYYYWWWWYYGGGGGGHHKKK..",
    "KKKJTJYYGYYYYYWWWWGGGGGGGGGGHKK..",
    ".KKJJYYGYYYYYYYYGGGGGGGOGGGGGKKK.",
    ".KKKYYYYGGGYYYGGGOGGGOOHOOGGGOKK.",
    ".KKKYYYOOGGGGGGGOOGOOOHtHHOOGGKK.",
    ".KKJYYYHHHHGGGOOHHOOOHttHHHOOOKKK",
    "KKKJGYYYYHHHGOOHHHHHtttttHHHHOHKK",
    "KKJJGGYYYJsHOOOHHtttttttttttHHHKK",
    "KKKssJJJYsstOOHHtttttttttttttJKKK",
    ".KKJssssJsstOHHHtttttttttttttsKK.",
    ".KKKJssssssHHHHttttttttttttttsKK.",
    "..KKJJsssssHHttttttttttttttttsKK.",
    "..KKKJJsssssstPPPttttttttttPPJKK.",
    "...KKJJJJsssstPPPttttHHHttttJKKK.",
    "...KKKJJJJJssstttttttttttttJKKK..",
    "....KKKJJJJJJssstttttttttsKKKK...",
    ".....KKKKJJJJJJssssssJJJJKKKK....",
    "......KKKKJJJJJJJJJJJJJKKKK......",
    "........KKKKKKJJJJJKKKKKKK.......",
    ".........KKKKKKKKKKKKKKK.........",
    ".............KKKKKKK............."
  ] };

  const eyes = { x: 9, y: -13, rows: [
    ".KK......KK.",
    "KWWK....KWWK",
    "KWWK....KWWK",
    "KKKK....KKKK",
    "KVVK....KVVK",
    ".KK......KK."
  ] };

  const closed = { x: 9, y: -9, rows: [
    "KKKKK...KKKKK",
    "KKKKK...KKKKK"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 39, y + 39, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    function sample(x, y) {
      const i = Math.round(c * x + s * y + cx - part.x);
      const j = Math.round(c * y - s * x + cy - part.y);
      return i >= 0 && i < w && j >= 0 && j < h ? part.rows[j][i] : ".";
    }
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const color = sample(x, y);
        if (color === ".") continue;
        if (color === "K") {
          const across = (sample(x - 1, y) !== ".") + (sample(x + 1, y) !== ".");
          const along = (sample(x, y - 1) !== ".") + (sample(x, y + 1) !== ".");
          if (across + along < 2) continue;
        }
        dot(cx + x + dx, cy + y + dy, color);
      }
    }
  }

  function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
    if (sx <= 0 || sy <= 0) return;
    const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
    const x = cx + dx + Math.round((part.x - cx) * sx);
    const y = cy + dy + Math.round((part.y - cy) * sy);
    for (let j = 0; j < h; j++) {
      const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
      for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 60;
    const flap = Math.cos(t * Math.PI / 3);
    const a = t * Math.PI / 15;
    const y = Math.round(Math.sin(a) * 2 + .55 * flap);
    stretch(farWings, 1, 1, .98 - .13 * flap, 1.05, -2, y);
    stretch(wings, 0, 1, .82 + .18 * flap, .9 + .1 * flap, 0, y);
    tilt(feet, 6, 12, Math.sin(a - 1) * .16, 0, y);
    paint(tunic, 0, y);
    tilt(arm, 2, 1, .19 * Math.cos(a), 0, y);
    paint(head, 0, y);
    paint(t >= 28 && t < 31 ? closed : eyes, 0, y);
    return canvas;
  };
})();
return fairy_16bit;
},
cat: function(){
const cat_16bit = (() => {
  // 猫　12fps・64コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 73;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#535165", S: "#888c9e",
    A: "#b8bfcb", C: "#daeaff", W: "#fffefd", M: "#7e1933",
    P: "#ff8980", N: "#237942", p: "#ff90b5"
  };

  const tail = { x: -1, y: 1, rows: [
    "............KK.....",
    ".........KKKDDKK...",
    ".......KKDDDBBDDKK.",
    "......KDDDBDDBBBDDK",
    ".....KDDBBBDDSSBBDK",
    ".....KDBBSSDDDSSBDK",
    "....KDBBSSSSDDSSBDK",
    "...KDDBBSSSSDDBBBDK",
    "..KDDBBSSSBDDDDDDDK",
    "..KDBBSSSBDKKKKKKK.",
    ".KDBBBSSSBDK.......",
    ".KDDDSSSBDK........",
    ".KDDDDDSBDK........",
    ".KDBDDDDDK.........",
    ".KDBBSDDDK.........",
    "KDBBSSSBDK.........",
    "KDBBSSSBDDK........",
    "KDBBSSSSBDK........",
    "KDBBSSDDDDK........",
    "KDDDDDDDDDKK.......",
    ".KDDDDDSBDDDKK.....",
    ".KDDBBBSSBBDDDKK...",
    "..KDBBBBSBBBBDDDK..",
    "..KDDBBBSSBBBBBDDK.",
    "...KDBBBBSSBBBBBK..",
    "...KDDBBBBSBBBBDK..",
    "....KDBBBBBSBBBK...",
    "....KDDDBBBBBBDK...",
    ".....KKDDDDBBDK....",
    ".......KKDDDDDK....",
    ".........KKDDK.....",
    "...........KK......"
  ] };

  const tabby = { x: 5, y: -1, rows: [
    "................KK.........................K......",
    "...............KDDKK......................KDKK....",
    "...............KDSDDK...................KKDDSDK...",
    "...............KDSSDDKK................KDDDSSDK...",
    "...............KDSSSSDDK..............KDDDSSSDK...",
    "...............KDSSSSSDDK...........KKDDDSSpSDK...",
    "...............KDSpSSSSDDKK.KKKKKK.KDDDDSSppSDK...",
    "...............KDSppSSSSDDDKADDDDDKDDDDSSpppSDK...",
    "...............KDSpppSSSADAAADDDDDAAADSSSpppSDK...",
    "...............KDSpppDADDDDAADDDDAAADDADppppSDK...",
    "..............KDSSppSADDDDDAADDDDAAADDDDSpppSDK...",
    "..............KDSSpSAAADDDDDADDDDAAADDDAASppSDK...",
    "..............KDSSSAAAAADDDDADDDDAADDDAAAASpSDK...",
    "..............KDSSAAAAAAADDDDADDAAADDAAAAAASSDK...",
    "..............KDDSAAAAAAAAADDAADAAADAAAAAAASDDK...",
    "..............KDSSAAAAAAAAAAAAAAAAAAAAAAAAASSDK...",
    "..............KDSAAAAAAAAAAAAAAAAAAAAAAAAAAASDK...",
    "..............KDDDAAAAAAAAAAAAAAAAAAAAAAAAAASSK...",
    ".............KDDDDDDAAAAAAAAAAACCCCCAAAAAAAASSDK..",
    ".............KDSSDDDDDAAAAACCWWWCCCCCWWWAAASSSDK..",
    ".............KDSSSADDDAAACWWWWWWWWWWWWWWWWWSSSDK..",
    "..........KKKKDSSSAAAAAACWWWWWWWWWWWWWWWWWWWSSDK..",
    ".......KKKDDDDDDSSSAAAAPPPWWWWWWMMMMMWWWWPPPPDDK..",
    "......KDDDBBBBDDDDDDDPPPPPPPWWWWWMMMWWWWWPPPPDKKK.",
    ".....KDDDBDDSSDDDDDDDDDDDDWWWWWWWWDWWWWWWWWWWDDDDK",
    ".....KDDDDDDAADDDSDDDDCCWWWWWWWWDDWDDWWWWWDDDDKKK.",
    "....KDDBDDDDDADDDDSSSSCCDDWWWWWDWWWWWDWWWWWWCK....",
    "...KDDBSADDDDAADDDDSSDDDCWWWWWWWWWWWWWWWWWDDKK....",
    "...KDBSAADDDDAADDADDDSSCCCWWWWWWWWWWWWWWWWWCDDKK..",
    "..KDBSAAADDDDAADDAADDDSSCCCCCWWWCCCCCWWWCCCKKKDDK.",
    "..KDSAAAADDDAAADAAACDDDDSCCCCCCCCCCCCCCCCCK...KK..",
    ".KDDSSSSSSDDSSSSSSSSCDDDDDDCCCCCCCCCCCCCKK........",
    ".KDDSSSSSSDSSSSSSSSSCCCCDDDDDDDCCCCCDKKK..........",
    "KDDDSSSSSSDSSSSSSSSSSCCCCCCCDDDDDDDBDK............",
    "KDDBSSSSSSSSSSSSSSSSSCCCCCCCCCCBDDSBBDK...........",
    "KDBBBBSSSSSSSSSSSSBBBCCCCCCCCCBBDDSSBDK...........",
    "KDBBBBBBBSSSSBBBBBBBBBCCCCCCCCBBDSSSBDK...........",
    "KDDSSBBBBSSBBBBBBBBBBBCCCCCCCBBDDSSSBDK...........",
    "KDDSSSSSSSBBBBBBBDDDDDBSSCCCCBBDSSSSBDK...........",
    ".KDSSSSSBBBDDDDDDDDDDDBSSCCCBBBDSSSSBDK...........",
    ".KDBBBBBBKKKDDDDBDKKKDDBSCBBBBKKKSSSBDK...........",
    ".KDBBBBBBK.KSSSSBDK.KDDBSBBBBBK.KSSSBDK...........",
    ".KDBBBBBBK.KSSSSBDK.KDDBBBBBBDK.KSSSBDK...........",
    ".KDBBBBBDK.KSSSSBDK.KDDBBBBBBDK.KSSSBDK...........",
    ".KDCWWWWWK.KSSSSBDK.KDDDCWWWWCK.KSSSBDKK..........",
    ".KCWWWWWWK.KBCCCCCK..KDCWWWWWWK.KCCCCCCCK.........",
    "KCWWWWWWWK.KDCCCCCK..KCWWWWWWWK.KCCCCCCCK.........",
    "KCCWWWWWWK..KCCCCCK..KCCWWWWWWK.KCCCCCCCK.........",
    "KDCCWWBWWK...KKKKK...KDCCWWWBCKKKKKKKKKK..........",
    "KDDCCCBCCK...........KDDCCCCBCDDDK................",
    "KDDDDDDDDK...........KDDDDDDDDDDK.................",
    ".KKKKKKKK.............KKKKKKKKKK.................."
  ] };

  const eyes = { x: 30, y: 14, rows: [
    ".KKK..........KKK.",
    "KKWWK........KKWWK",
    "KKWWK........KKWWK",
    "KKKKK........KKKKK",
    "KKKKK........KKKKK",
    "KNNNK........KNNNK",
    ".KKK..........KKK."
  ] };

  const blink = { x: 29, y: 17, rows: [
    "KK...KKK.....KK..KKK",
    "KKKKKKKK.....KKKKKKK",
    ".KKKKK........KKKK.."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 12, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function bend(part, shift, dy = 0) {
    part.rows.forEach((row, j) => {
      const dx = Math.round(shift(j, part.y + j));
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 64;
    const a = t * Math.PI / 32;
    bend(tail, (j, y) => (29 - y) * .14 * Math.sin(2 * a - .07 * y));
    paint(tabby);
    paint(t >= 20 && t <= 22 || t === 50 || t === 51 ? blink : eyes);
    return canvas;
  };
})();
return cat_16bit;
},
dragon: function(){
const dragon_16bit = (() => {
  // ドラゴン　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 75;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", W: "#fffefd", H: "#733828", J: "#aa5128",
    T: "#ea9647", G: "#ffbf2f", Y: "#fff28a", I: "#ffdf9e",
    F: "#fff2ce", V: "#154336", N: "#248340", U: "#43bb49",
    L: "#96ed59"
  };

  const tail = { x: -3, y: 32, rows: [
    ".....KKKKKKK....................",
    "...KKKKKKKKKK...................",
    "..KKKKVVLLVKK.......KKK.........",
    ".KKKVVLLLLKKK......KKKKKK.......",
    ".KKVULLLLKKK......KKKVKKKK......",
    ".KKVULLVVKK.....KKKKVVVVKKKK....",
    "KKKVUUUNVKKK...KKKKVVNVVVKKKK...",
    "KKVVUUUNVVKKKKKKKVVVNNNVVVVKKK..",
    "KKVNUUUUNVVKKKKKVVVNNNNNNVVVKK..",
    "KKVNNUUUNVVVVKKVVNNNNNNNNNVVKKK.",
    "KKKNNUUUNNNVVVVVNNNNNNNNNNNVVKK.",
    ".KKVNNUUUUNNNVVNNNNNNNNNNNNVVKK.",
    ".KKKVNUUUUUUNNNNNUUUUNNNNNVVVKK.",
    "..KKVNNUUUUUUUUUUUUUNNNNNNVVVKKK",
    "..KKKVNNNUUUUUUUUUUUNNNNNVVVVVKK",
    "...KKVVVNNNUUUUUUUUNNNNNNVVVVVKK",
    "...KKKKVVVNNNNNNNNNNNNNNVVVVVVKK",
    "....KKKKKVVVNNNNNNNNNNNNVVVVKKKK",
    "......KKKKKVVVVVVVVVVVVVVKKKKKK.",
    "........KKKKKKKKKKKKKKKKKKKKK...",
    "..........KKKKKKKKKKKKKKKK......"
  ] };

  const rearWing = { x: 20, y: 2, rows: [
    ".............K............",
    "...........KKVK...........",
    ".........KKVVVK...........",
    ".......KKVVVNVK...........",
    "......KVVVNNNVK...........",
    ".....KVVVNNNNVK...........",
    "....KVVNNNNTNVK...........",
    "....KVNNNNTTNVVK..........",
    "...KVVNNNTTTNNVK..........",
    "..KVVNNNTTTTNNVK..........",
    "..KVVNNTTTTTNNVK..........",
    ".KVVNNNTTTTTTNVK..........",
    ".KVVNNNTTTTTTNVK..........",
    ".KVNNNNTTTTTTNVK..........",
    ".KVNNNTTTTTTTNNVK.........",
    ".KVNNNTTTTTTTNNNVK........",
    ".KVNNNTTTTTTTTNNNVK.......",
    "KVVNNNVTTTTTTTTNNNVK......",
    "KVVNNVVVTTTTTTTTNNNVK.....",
    "KVVNVVKVVNTTTTTTTNNNK.....",
    "KVVVKK.KVVNTTTNNVVNNNK....",
    "KVKK....KVVNNVVVVKVVNNK...",
    ".K.......KVVVVVKK.KVVVNK..",
    "..........KVVKK....KVVVVK.",
    "...........KK.......KVVVVK",
    ".....................KKKK."
  ] };

  const wing = { x: -4, y: 7, rows: [
    ".................KKKKKKK.......",
    "...............KKVVVVVVVK......",
    ".............KKVVVVUUUVK.......",
    "...........KKVVUUUUUUKK........",
    "..........KVVUUUUUUUVK.........",
    ".........KVVULLUUJUVVK.........",
    "........KVUULLLJYJUVVK.........",
    ".......KVUULLLJYYJUVVK.........",
    "......KVULLLLJYYYJUVK..........",
    ".....KVVLLLLYYYYJUVVK..........",
    "....KVVLLLJYYYYNNUVVK..........",
    "....KVULLJYYYYYNNNUVK..........",
    "...KVUUUUYYYYYYYNNUVVK.........",
    "...KVUUUYYYYYYYYNNNUVK.........",
    "..KVUUUJYYYYYIIYYNNNUVK........",
    "..KVUUJYYYYYYIIIYYNNUUVK.......",
    ".KVUUUYYYYJJJYIIIYNNNUVVK......",
    ".KVUUJJJJUUUJYYIIIYNNNUVK......",
    ".KVUUUVVVVVVJJYYIIIYNNJUVK.....",
    ".KUUUVVVVVVVUJYYYIIYNNNUUVK....",
    ".KUVVVKKKKKVUJYYYJUUJNNJUUUK...",
    "KVVVVK....KVUJYJUUVUUUUJJUUUK..",
    "KVVKK.....KVUJUUVVVVVUUUUUUUUK.",
    "KVK.......KVUUUVVVKKVVVUUUUUVVK",
    ".K........KVUVVVKK..KKVVVUUVVK.",
    "..........KVVVKK......KKVVVVVK.",
    "..........KVKK..........KKVVK..",
    "...........K..............KK..."
  ] };

  const body = { x: 9, y: 14, rows: [
    ".......................KKKKKKK................",
    "..................KKKKKKKKKKKKK...............",
    ".................KKKKKKKVVVVVKK...............",
    ".................KKVVVVVVVVVVKK...............",
    ".................KKVNNNNVVVVVKK...............",
    "................KKKVNNNNNNNNVKK...............",
    "................KKVVNNNNNUNNVKK...............",
    "................KKVVNNNNUUNNVKK...............",
    "................KKVNNNUUUUNNVKK...............",
    "................KKVNNUUUUUHHHKKK..............",
    "...............KKKVNUUHHHHGGHHKK..............",
    "...............KKVNUUUHGGGGGGHKKK.............",
    "..............KKKNNUUUHGGGGGGHHKKK............",
    "............KKKKKNUUUHHGGGGGGGHHKK............",
    "..........KKKKKVNNUUUHGYYYYYYYGHKKK...........",
    "........KKKKKVVNVVUUUHGYYYYYYYGHHKKK..........",
    ".......KKKKVVNNNNNVVVHGYYYYYYYYGHHKK..........",
    ".....KKKKVVVNNNVUUNNVHTTTTTTTTTGGHKKK.........",
    "....KKKKVVNNNNUVUUUUVGYYYYYYYYYYGHHKK.........",
    "...KKKVVUUUUUNUVUUUVVGYYYYYYYYYYGGHKK.........",
    "..KKKVUUUUUUUUUNNUVVNVYYYYYYYYYYYGHKK.........",
    "..KKUUUUUULLLLUUUNNNNVYYYYYYYYYYYGHKK.........",
    ".KKKUUULLLLLLLLUUNNUNNGTTTTTTTTTTTHKK.........",
    ".KKUUUULLLLUULLLUUNUNNVYYYYYYYYYYGHKK.........",
    ".KKUUUUUUUUUUULLLUNUUNVYYYYYYYYYYGHKKKK.......",
    "KKKUUUUUUUUUUUULLVNUUNVYYYYYYYYYGGHVKKKKK.....",
    "KKVUUUUUUUUUUUUUUVNUUNNVYYYYYYYYGNNNNNKKKK....",
    "KKVUUUUUUUUUUUUUUVNUUNNVTTTTTTTUUUUUUUNNKKK...",
    "KKVNUUUUUUVVVUUUUVNUUUNVGYYYYYUUUUUUUUUNNKK...",
    "KKKVUUUUUUUUUUVVUVVUUUNVGGYYYUUUUUUUUUUUNKKK..",
    ".KKVVNUUUUUUUUUVVVVNNNNVGGYYYUUUUUUUUUUUNVKK..",
    ".KKVVNNUUUUUUUUNNVVVNNNVHGGYGUUUUUUUUUUUNVKK..",
    ".KKKVNNUUUUUUUUIINVVNNNVHGGGGVUUUUUUIIUNNVKK..",
    "..KKKVNUUUUUUUIIIIIVVVVVHHGGGGVUUUIIIIIIIKKK..",
    "...KKVNUUUUUNIIIIIIIVVNNNHGGHHVVVIIIHIIIHIKKK.",
    "...KKVNNNNNNNIIIHIIHINNNNHHHVVKVVIIIHIIIHIIKKK",
    "...KKVVVVVVVVIIIHIIHIIVVVVVKKKKKIIIIHIIIHIIIKK",
    "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    "....KKKKKKKKKKKKKKKKKKKKKKKK...KKKKKKKKKKKKKK."
  ] };

  const head = { x: 17, y: -2, rows: [
    ".KKKKKK...............................",
    "KKKKKKKKK.KKKKK.......................",
    "KKHHHHKKKKKKKKKKKK....................",
    "KKHIFIHHKKKHHHKKKKK...................",
    "KKKIFFIIHKKHIIHHHKKK..................",
    ".KKHIFFFIIHHIIIIIHKKKK................",
    ".KKHIFFFFIIHHIIIIIHKKKK...............",
    ".KKKHFFFFFIIHIIIIIIHHKKK..............",
    "..KKHIFFFFFIHIIIIIIIHHKKK.............",
    "..KKKHIFFFFIIHVVVVVVIHHKK.............",
    "...KKKHFFFFFIHNNNNNNVVHKKKK...........",
    "....KKKIFFFFIIHUUUUNNNVVKKKK..........",
    "...KKKVHIFFFFIHLLLLLLLUNVVKKK.........",
    "...KKVVNHIIIHHHLLLLLLLLUNNVKK.........",
    "..KKKVNNUHHHHHLLLLLLLLLLUNNKKK........",
    ".KKKVVNNUULLLLLLLLLUUKKKKUNVKK........",
    ".KKVVNNUUUULLLLLUUUWKKKWWKUNKKKK......",
    "KKKVNNUUUUUUULLUUUWWKKKWWKWUVKKKKK....",
    "KKVVVNNUUUUUUUUUUWWWKKKKKKWWNVVKKKK...",
    "KKKKVVNNNUUUUUUUUWWWKKKKKKWWUNVVVKKK..",
    ".KKKKVVVNNUUUUUUUWWWKKKKKKWWLLLNVVKKK.",
    "..KKVVVVNUUUUUUUUUWWKHHHHKWLLLLLLNVKK.",
    "..KKVVVNNUUUUUUUUUUWWKKKKWLLLVVLLLVKKK",
    ".KKKVVNNUUUUUUUUUUUUUWWWLLLLLVVUUUNVKK",
    ".KKVVNNNVVNNUUUUUUUUUUUUUUUUUUUUUUNVKK",
    ".KKVVVKVVNNNUUUUUUUUUVVVUUUUUIVVVVVKKK",
    ".KKKKKKVVNNNNUUUNNNIIIIIVVVVVVIINVVKK.",
    "..KKKKVVNNNNNNNVVVNNIIIIIIIIIIIIVVKKK.",
    "....KKKVNNNVVVVVKKKVNNIIIIIIIIIVVKKK..",
    ".....KKKKVVVKKKKKKKKKVVVVVVVKKKKKKK...",
    "......KKKKKKKKKKK.KKKKKKKKKKKKKKKK....",
    "........KKKKK.......KKKKKKKKK........."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 13, y + 13, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  function bend(part, shift, dy = 0) {
    part.rows.forEach((row, j) => {
      const dx = Math.round(shift(j, part.y + j));
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const breath = Math.sin(t * Math.PI / 24);
    const y = Math.round(breath);
    const flap = Math.sin(t * Math.PI / 12);
    bend(tail, (j, row) => Math.max(0, 43 - row) * Math.sin(t * Math.PI / 24 - .7) * .10);
    tilt(rearWing, 34, 28, -.06 * flap, -21, -4);
    tilt(wing, 22, 29, .115 * flap, -1, -1);
    paint(body);
    paint(head, 0, y);
    return canvas;
  };
})();
return dragon_16bit;
},
thornsnail: function(){
const thornsnail_16bit = (() => {
  // とげ殻カタツムリ　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 83;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", W: "#fffefd", P: "#ff8980", H: "#733828",
    J: "#aa5128", F: "#fff2ce", V: "#154336", N: "#237942",
    U: "#4db349", L: "#adec55", f: "#49266a", m: "#981859",
    r: "#de4180", p: "#ff90b5", u: "#ffcedc"
  };

  const foot = { x: -1, y: 23, rows: [
    "........................................KKKKKK..........",
    "......................................KKUUUUUNKKK.......",
    "....................................KKUUUUUUUUUNNK......",
    "...................................KUULLLLLUUUUUUNK.....",
    "..................................KULLLLLLLLLUUUUUNK....",
    "..................................KULLLLLLLLLUUUUUNNK...",
    ".................................KULLLLLLLLLLLUUUUUNNK..",
    ".................................KUULLLLLLLLLUUUUUUNNK..",
    ".................................KUULLLLLLLLLUUUUUUNNK..",
    "................................KVUUUULLLLLUUUUUUUUNNVK.",
    "..............................KKKVUUUUUUUUUUUUUUUUUNNVK.",
    "..........................KKKKVVVVNUUPPPPUUUUUUUUPPPPVK.",
    "......................KKKKVVVVVVVVNUUPPPPUUUUUUUUPPPPVK.",
    ".................KKKKKVVVVVVVVVUUUVNUUUUUUUUUUUUUNNNVVK.",
    ".............KKKKVVVVVVVVVVUUUUUUUVVNNUUUUUHHHHHNNNVVVK.",
    ".........KKKKVVVVVVVVVVUUUUUUUUUUUUVVNNNUUUUUNNNNNVVVVVK",
    ".......KKVVVVVVVVVVUUUUUUUUUUUUUUUUUVVNNNNNNNNNNNVVUVVVK",
    ".....KKVVVVVVVUUUUUUUUUUUUUUUUUUUUUUUVVVVNNNNNVVVVUUVVK.",
    "...KKVVVVVUUUUUUUUUUUUUUUUUUUUUUUUUUUUVVVVVVVVVVVUUVVK..",
    ".KKVVVUUUUUUUUUUUULLLLLLLLLLUUUUUUUUULLLLVVVVVLLLVVVK...",
    "KVVUUUUUUULLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLVVVK....",
    ".KVVVULLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLUVVVVK.....",
    "..KKVVVVUUUVLLLLLLLLLLLLLLLLLLLLLLLLLLLVVVVVVVVVVK......",
    "....KVVVVVVVVVKKKVVVVVVVLLLLLLLLLVVVVVVVVVVVVVVVK.......",
    ".....KKVVVKKKK...KKKKVVVVVVVVVVVVVVVKKKKKKKKKKKK........",
    ".......KKK...........KKKKKKKKKKKKKKK...................."
  ] };

  const house = { x: -6, y: -1, rows: [
    ".....................KKK...........................",
    "....................KKKKK..........................",
    "....................KKJKKK.........................",
    "....................KKFJKK...........KKK...........",
    "...................KKKFJKKK.........KKKKK..........",
    "...................KKJFFJKK........KKKJKK..........",
    "...................KKJFFJKKK......KKKFJKK..........",
    "...................KKJFFJJKK....KKKKFFJKK..........",
    ".......KKKK........KKFFFJJKKKKKKKKKFFJKKK..........",
    "......KKKKKKKK....KKKFFFFJJKKKKKKJFFFJKK...........",
    "......KKJFKKKKKKKKKKJFFmmmmmmmKKJFFFFJKK...........",
    "......KKKJFJJKKKKKKKrrrrrrrrrmmmmFFFFJKK...........",
    ".......KKJFFJJJJJrrrrrrrrrrrrrrrmmmFJJKK...........",
    ".......KKKJFFFJrrrrrppppfffffrrrrrmmmKKK...........",
    "........KKJFFFrrrppppfuufrrrrrffrrrmmmKKK..........",
    "........KKKJFrrrpppfuuuurrrrrrrrrfrrmmmKKKKKKKKKKK.",
    ".........KKJrrrpppuuuuurrrrrrrrrrrfrrmrrKKKKKKKKKKK",
    ".........KKKrrpppuuuurrrrrrrrrrrrrrfrmrrmJJJFFFFJKK",
    ".........KKrrrppfuurrrrrrrrrrrrrrrrrfrrrmFFFFFFJKKK",
    "........KKKrrrpfffrrrrrrrrmmmmmrrrrrrrrrmmFFFJJKKK.",
    ".......KKKrrrrpffrrrrrrrmmmmmmmmmrrrrrrmmmfFJJKKK..",
    "...KKKKKKKrrrrfffrrrrrmmmmfffmmmmmmrrrrmmmmJJKKK...",
    ".KKKKKKKJJrrrrfffrrrrmmfffpppfffmmmmrrrmmmmJKKK....",
    "KKKKJJJJJJrrrrffrrrrrmffpppppppffmmmrrrmmmmKKK.....",
    "KKJFFFFFFfrrrfffrrrrmffpppppmmmpffmmrrrfmmmfKK.....",
    "KKKJJFFFFfrrrfffrrrrmffppppmmmmmffmmrrrfmmmfKK.....",
    ".KKKKJJFFfrrrfffrrrmmfppppmmmmmmmfmmrrrfmmmfKK.....",
    "..KKKKKJJfmrrfffrrrmffpppmmmmmmmmmfmmmrfmmmfKK.....",
    "....KKKKKfmrrffffrrmffpppmmmmmmmmmfmmmffmmmfKK.....",
    "......KKKKmmrrfffrrmfffppmmmmmmmmmfmmmfmmmmKKK.....",
    "........KKfmrrfffrrmmffpppmmmmmmmfmmmmfmmmfKK......",
    "........KKfmmrffffrrmfffpppmmmmmffmmmffmmmfKK......",
    "........KKffmmrffffrmfffffppmmmfffmmmfmmmffKK......",
    "........KKKfmmmfffffrmfffffffffffmmmffmmmfKKK......",
    ".........KKKfmmmfffffmmfffffffffmmmmfmmmfKKK.......",
    "..........KKffmmmfffffmmmmfffmmmmmmfmmmffKK........",
    "..........KKKffmmmffffffmmmmmmmmmffmmmffKKK........",
    "...........KKKffmmmfffffffmmmmmfffmmmffKKK.........",
    "............KKKfffmmmfffffffffffmmmfffKKK..........",
    ".............KKKffffmmmmfffffmmmmffffKKK...........",
    "..............KKKKfffffmmmmmmmfffffKKKK............",
    "...............KKKKKfffffffffffffKKKKK.............",
    ".................KKKKKKKfffffKKKKKKK...............",
    "...................KKKKKKKKKKKKKKK.................",
    ".......................KKKKKKK....................."
  ] };

  const pupil = { x: -6, y: -6, rows: [
    ".....KKK.....",
    "..KKKNNNKK...",
    ".KUUUUFFFNK..",
    ".KULLFFKKKNK.",
    "KUULFFKKWWKK.",
    "KUUFFKKKWWKKK",
    "KUUFFKKKKKKKK",
    "KVUFFKKKKKKKK",
    ".KUUFFKKKKKK.",
    ".KVVVFFKKKVK.",
    "..KVVVFFFVK..",
    "...KKVVVKK...",
    ".....KKK....."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 17, y + 18, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function span(x, y, width, color) {
    for (let i = 0; i < width; i++) dot(x + i, y, color);
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  function bend(part, shift, dy = 0) {
    part.rows.forEach((row, j) => {
      const dx = Math.round(shift(j, part.y + j));
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const phase = t * Math.PI / 24;
    const x = Math.round(1.5 * Math.sin(phase));
    bend(foot, (_, y) => x + 1.4 * Math.sin(phase * 2 - y / 4));
    tilt(house, 21, 33, 0.08 * Math.sin(phase * 2), -x, 0);
    for (const [i, u] of [38, 49].entries()) {
      const y = 18 + Math.round(4 * Math.cos(phase + i * 0.8));
      for (let j = y; j <= 29; j++) {
        span(u - 1 + x, j, 4, "V");
        span(u + x, j, 2, "U");
      }
      paint(pupil, u + x, y);
    }
    return canvas;
  };
})();
return thornsnail_16bit;
},
bat: function(){
const bat_16bit = (() => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 78;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", B: "#7154a4", W: "#fffefd", R: "#b84c8e",
    P: "#ff8dab", G: "#ffbf2f", Y: "#fff28a", O: "#ca7026",
    V: "#33224d", N: "#513978", Q: "#9682db", U: "#ab6fe3",
    L: "#dfaffd"
  };

  const farWing = { x: 42, y: 23, rows: [
    ".................KKKKKKKK....",
    "................KKKKKKKKKK...",
    "...............KKKNNNNNNKKK..",
    "..............KKKKBBBBBBKKKK.",
    ".............KKKVNBBQQQBVVKK.",
    "............KKKVNNBBBBBBVVKK.",
    "...........KKKNNUVVVLUUNNVKK.",
    "..........KKKNNNUVVVLLLUNNKKK",
    ".........KKKNNNUUVVVLLLLUNVKK",
    "........KKKNNUNLLVVVLLLLUNVKK",
    ".......KKKVNUNLLLVVVLLLLUNVKK",
    "......KKKVNUUNLLLVVVLLLLLNVKK",
    ".....KKKVNUUNLLLLVVVUULLLUNKK",
    "....KKKVNNUUNLLLLVVVUUUULUNKK",
    "...KKKVVNUUNLLLLLVVVUUUUUUNKK",
    "..KKKVVNNUUNLLLLVVVNNVVNUUNKK",
    ".KKKVVVNUUNULLLLVVNVVVVVVNNKK",
    "KKKVVVNNUUNUUULVVNVVVVVVVVVKK",
    "KKVVVVNUUNUUUUUVNVVVKKVVVVVKK",
    "KKVVVVNUUNNNNUUUNVKKKKKKVVVKK",
    "KKVVVNNNNNNNNUUNVKKKKKKKKVVKK",
    "KKKVVNNNNVVVVNUNKKK....KKKVKK",
    ".KKVVVVVVVVVVNNVKK......KKKKK",
    ".KKVVVVVVVKKVVNVKK.......KKK.",
    ".KKVVVVKKKKKKVVKKK...........",
    ".KKVVVVKKKKKKKVKK............",
    ".KKKVVKKK...KKKKK............",
    "..KKVVKK.....KKK.............",
    "..KKVKKK.....................",
    "..KKKKK......................",
    "...KKK......................."
  ] };

  const nearWing = { x: 7, y: 22, rows: [
    "....KKKKKKKK.................",
    "...KKKKKKKKKK................",
    "..KKKNNNNNNKKK...............",
    ".KKKKBBBBBBKKKK..............",
    ".KKVVBQQQBBNVKKK.............",
    ".KKVVBBBBBBNNVKKK............",
    ".KKVNNUULVVVUNNKKK...........",
    "KKKNNULLLVVVUNNNKKK..........",
    "KKVNULLLLVVVUUNNNKKK.........",
    "KKVNULLLLVVVLLNUNNKKK........",
    "KKVNULLLLVVVLLLNUNVKKK.......",
    "KKVNLLLLLVVVLLLNUUNVKKK......",
    "KKNULLLUUVVVLLLLNUUNVKKK.....",
    "KKNULUUUUVVVLLLLNUUNNVKKK....",
    "KKNUUUUUUVVVLLLLLNUUNVVKKK...",
    "KKNUUNVVNNVVVLLLLNUUNNVVKKK..",
    "KKNNVVVVVVNVVLLLLUNUUNVVVKKK.",
    "KKVVVVVVVVVNVVLUUUNUUNNVVVKKK",
    "KKVVVVVKKVVVNVUUUUUNUUNVVVVKK",
    "KKVVVKKKKKKVNUUUNNNNUUNVVVVKK",
    "KKVVKKKKKKKKVNUUNNNNNNNNVVVKK",
    "KKVKKK....KKKNUNVVVVNNNNVVKKK",
    "KKKKK......KKVNNVVVVVVVVVVKK.",
    ".KKK.......KKVNVVKKVVVVVVVKK.",
    "...........KKKVVKKKKKKVVVVKK.",
    "............KKVKKKKKKKVVVVKK.",
    "............KKKKK...KKKVVKKK.",
    ".............KKK.....KKVVKK..",
    ".....................KKKVKK..",
    "......................KKKKK..",
    ".......................KKK..."
  ] };

  const body = { x: 22, y: 34, rows: [
    "............KKKKKKKKK........",
    "..........KKKKKKKKKKKKK......",
    ".........KKKKVVVVVVVKKKK.....",
    "........KKKVVVVVVVVVVVKKK....",
    ".......KKKVVVVVVVVVVVVVKKK...",
    "......KKKVVVVNNNNNNVVVVVKKK..",
    ".....KKKVVVNNNNNNNNNNVVVVKKK.",
    ".....KKVVVNNNNNNNNNNNNVVVVKK.",
    "....KKKVVNNNNNNNNNNNNNNVVVKKK",
    "....KKVVNNNNNNNNNNNNNNNNVVVKK",
    "....KKVVNNNNNNNBBBBBBNNNVVVKK",
    "....KKVNNNNNNBBBBBBBBBBNNVVKK",
    "...KKKVNNNNNBBBBBBBBBBBBNVVKK",
    "..KKKKVNNNNNBBBBBBBBBBBBNVVKK",
    ".KKKVVVNNNNNBBBBBBBBBBBBNVVKK",
    "KKKVVVVNNNNBBBBBBBBBBBBBBVVKK",
    "KKVVVVVVNNNNBBUBBBBBBBUBVVKKK",
    "KKKVVVVVNNNNBBBUUBBBUUBBVVKK.",
    ".KKKKVVVVNNNBBBBUUUUUUBBVKKK.",
    "..KKKKKVVVNNNBBBUUUUUBBVKKK..",
    "....KKKVVVVNNNNBBUUBBVVVVKK..",
    "....KKKVVVVVVVVNNNNVVVBBBKK..",
    "....KKVVVVVVBBBVVVVVKVVVVKK..",
    "....KKKKKKKVVVVKKKKKKVVVVKK..",
    ".....KKKKKKVVVVKKKKKKKKKKKK..",
    ".........KKKKKKKK...KKKKKK...",
    "..........KKKKKK............."
  ] };

  const head = { x: 24, y: 17, rows: [
    "...KKK...........................",
    "..KKKKK..........................",
    "..KKNKKKK...................KKK..",
    ".KKKNNKKKK................KKKKKK.",
    ".KKNNBNNKKK.............KKKKKVKK.",
    ".KKBBBBNNKKK...........KKKKVVVKKK",
    ".KKBBBBBNNKKK.........KKKVVVVVNKK",
    ".KKBVBBBBNNKK.........KKVVVVNNNKK",
    ".KKBVVVBBBNKKKKK..KKKKKKVVVNNNNKK",
    "KKKBVRVVVBNNKKKKKKKKKKKVVVNNNRNKK",
    "KKNBVRRVVVBNNKBKKKKBKKVVVNNNRRNKK",
    "KKNBVPRRVVBBNNBBKKBBKVVVVNNRRRVKK",
    "KKNVRPPRVVVBNBBBNBBBBVVVNNNRRRVKK",
    "KKNVRPPPRVVBBBBBBBBBBBNNVNRRRNVKK",
    "KKNVRPPPRRVVNBBBBQQQQBBBBVVRRNVKK",
    "KKNVRRPPPRVVBBBQQQQBBBBBBBVVRNVKK",
    "KKNNVRPPRRRVBQQQQQBBBBBBBBBVVVVKK",
    "KKNNNRRRRRRVNQQQBBBBBBBBBKKKKVVKK",
    "KKKNNVRRRNVKKKKKBBBBBBBBKKKKKKKKK",
    "KKKNNNRRVNKKKKKKKBBBBBBBKWWYYKVKK",
    "KKNNNNNVNNKWYYYGKBBBBBBBKYYYGKVKK",
    "KKNNNNNNNNKWYYYGKBBBBBBBKYGGGKVKK",
    "KKKNNNNNNNKYYGGGKBBBBBBBKGGGOKVKK",
    ".KKVVNNNNNKGGGGOKBBBBBBBBKOOKVVKK",
    ".KKNVVVVNNNKOOOKBBBBBBBBBNKKVVVKK",
    ".KKKVVVVNNNNKKKBBBBBKKNNNNNNPPVKK",
    "..KKKVVVVPPPNNNNNNKKKKKKNNNVVVKKK",
    "...KKVVVVVVVNNNNNKKKKKKKKNVVVVKK.",
    "...KKKVVVVVVNNNNKKWWRRWWKKVVVKKK.",
    "....KKKVVVVVVNNNNKWWPPWWKVVVKKK..",
    ".....KKKVVVVVNNNNNWKRRKWVVVKKK...",
    "......KKKKVVVVVVVVVVVVVVVKKKK....",
    ".......KKKKKVVVVVVVVVVVKKKKK.....",
    ".........KKKKKKKKKKKKKKKKK.......",
    "...........KKKKKKKKKKKKK........."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x, y, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function flap(wing, side, sweep, dy) {
    const length = wing.rows[0].length;
    const span = length - Math.round(1.45 * sweep);
    for (let x = 0; x < span; x++) {
      const i = Math.floor((x + 0.5) * length / span);
      const u = (side < 0 ? span - x - 1 : x) / span;
      const drop = Math.round(sweep * u * 18 + 2 * u);
      const left = wing.x + (side < 0 ? length - span : 0);
      wing.rows.forEach((row, j) => dot(left + x, wing.y + j + drop + dy, row[i]));
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const angle = (frame % 12 + 1) * Math.PI / 6;
    const dy = Math.round(2 * Math.cos(angle + 0.7));
    const sweep = (1 - Math.cos(angle)) * 0.5;
    flap(farWing, 1, sweep, dy);
    paint(body, 0, dy);
    flap(nearWing, -1, sweep, dy);
    paint(head, 0, dy);
    return canvas;
  };
})();
return bat_16bit;
},
starspider: function(){
const starspider_16bit = (() => {
  // 星糸のクモ　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 76;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", A: "#acbfe0",
    W: "#fffefd", P: "#ff8980", J: "#aa5128", G: "#ffbf2f",
    Y: "#fff28a", Z: "#10959a", f: "#49266a", g: "#7241b1",
    h: "#9c6cfa", i: "#cbb7ff"
  };

  const star = { x: 4, y: 7, rows: [
    "............KKKKKKKKK.....................",
    ".........KKKKKKKKKKKKKKK..................",
    ".......KKKKKKgggggggKKKKKK................",
    "......KKKKggiiiiiiiggggKKKK...............",
    ".....KKKgiiihhJhhiiiiigggKKK..............",
    "....KKKghhhhhhGhhhhhiiigggKKK.............",
    "...KKKghhhhhhJYJhhhhhhiigggKKK............",
    "..KKKghhhhhhhGYGhhhhhhhgigggKKK...........",
    "..KKfhhhhhhhJYYGJhhhhhhhgiggfKK...........",
    ".KKKhhhhhhhhJYYGGhhhhhhhhgiggKKK..........",
    ".KKfhhhhhhhJJYYGGJhhhhhhhggggfKK..........",
    ".KKhJJJJJJJJWWWGGGJJJJJJJJggggKK..........",
    "KKKhhGYYYYYYWWWGGGGGGGGGGhggggKKKKK.......",
    "KKfhhhGYYYYYWWWGGGGGGGGGhhDDDDDKKKKKK.....",
    "KKfihhhGGYYYYYYGGGGGGGJfffffffffDDKKKK....",
    "KKfghhhhJGYYYYYGGGGGGfffffffffffffDDKKK...",
    "KKfgghhhhJGGYYYGGGGJfffffffffffffffDDKKK..",
    "KKfggghhhJGGGGYGGGGfffffffffffffffffDDKK..",
    "KKKfggghhGGGGGGGGGGffffffKKKKfffffKKKDKKK.",
    ".KKfggggJGGGGGGGGGffffffKKKWWKfffKKWWKDKK.",
    ".KKffgggJGGGGGJGGGffffffKKKWWKfffKKWWKDKKK",
    ".KKKfgggGGGGJJgJJKffffffKKKKKKfffKKKKKDKKK",
    "..KKffggGGJJgggggKffffffKKKKKKfffKKKKKDKKK",
    "..KKKffJJJgggggggKffffffKKKKKKfffKZZZKDKKK",
    "...KKKfJgggggggggKDfffffKZZZZKffffKKKDDKKK",
    "....KKKffggggggggKDffffffKKKKfffffffDDDKKK",
    ".....KKKKffgggggggKffffPPPPffffffffDDDKKKK",
    "......KKKKKfffggggKDfffPPPPfffffffDWWDKKK.",
    "........KKKKKKfffffKDfffffffWWWWDWWWWKKKK.",
    "..........KKKKKKKKKKKDDDfffDDWWWDWWWKKKK..",
    ".............KKKKKKKKKKDDDDDDWWDDDWWKKKK..",
    "..................KKKKKKKKDDDDWKKKWKKKK...",
    "...................KKKKKKKKKKKKKKKKKKK....",
    ".....................KKKKKKKKKKKKKKK......",
    "......................KKKKKKKKKKKKK.......",
    ".........................KKKKKKK.........."
  ] };

  const leg = { x: -15, y: -8, rows: [
    "......KKK..........",
    ".....KDBDK.........",
    ".....KggDDKK.......",
    "....KDgggDDDK......",
    "....KDBggggDDK.....",
    "...KDBDDggggDDKK...",
    "...KDBDDKKgggDDDK..",
    "..KDBDDK..KggggDDK.",
    "..KDBDDK...KggggDDK",
    ".KDBDDK.....KKggDDK",
    ".KDBDDK.......KDDDK",
    "KDDDDK.........KKK.",
    "KDDDDK.............",
    "KDDDK..............",
    ".KDDDK.............",
    "..KDDK.............",
    "..KDDK.............",
    "...KK.............."
  ] };

  const other = { x: -3, y: -8, rows: [
    "..........KKK......",
    ".........KDBDK.....",
    ".......KKDDDggK....",
    "......KDDDDgggK....",
    ".....KDDDggggBDK...",
    "...KKDDDggggDBDK...",
    "..KDDDDgggKKDDBDK..",
    ".KDDDggggK.KDDBDK..",
    "KDDDggggK...KDDBDK.",
    "KDDDggKK....KDDBDK.",
    "KDDDKK.......KDDBDK",
    ".KKK.........KDDDDK",
    "..............KDDDK",
    "..............KDDDK",
    "..............KDDK.",
    ".............KDDDK.",
    ".............KDDK..",
    "..............KK..."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 14, y + 10, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function shine(x, y, radius, color = "W") {
    for (let i = -radius; i <= radius; i++) {
      dot(x + i, y, color);
      dot(x, y + i, color);
    }
  }

  function span(x, y, width, color) {
    for (let i = 0; i < width; i++) dot(x + i, y, color);
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const a = t * Math.PI / 24;
    const y = Math.round((1 - Math.cos(a)) * 5);
    for (let j = -2; j <= 10 + y; j++) {
      span(18, j, 3, "B");
      dot(19, j, j % 4 === 0 ? "A" : "W");
    }
    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const angle = .60 - i * .41 + .19 * Math.sin(2 * a + i * 1.9);
        tilt(side === -1 ? leg : other, 0, 0, side === -1 ? angle : -angle, side === -1 ? 13 + i : 33 + i, 18 + 5 * i + y);
      }
    }
    paint(star, 0, y);
    if (t >= 17 && t <= 27) shine(15, 18 + y, 2);
    return canvas;
  };
})();
return starspider_16bit;
},
ghost: function(){
const ghost_16bit = (() => {
  // シーツのおばけ　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 74;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", B: "#59587b", A: "#acbfe0", C: "#daeaff",
    W: "#fffefd", M: "#7e1933", E: "#bf1c39", r: "#de4180",
    p: "#ff90b5"
  };

  const sheet = { x: -2, y: -1, rows: [
    "........................KKKKKK........................",
    ".....................KKKKKKKKKKK......................",
    "..................KKKKKKKBBCCKKKKK....................",
    "...............KKKKKKKBBWWWWWCCKKKKK..................",
    ".............KKKKKKBWWWWWWWWWWWWWKKKK.................",
    "............KKKKBBWWWWWWWWWWWWWWWWWKKKK...............",
    "...........KKKBBBWWWWWWWWWWWWWWWWWWWKKKK..............",
    "...........KKBBCWWWWWWWWWWWWWWWWWWWWWBKKK.............",
    "..........KKKBBWWWWWWWWWWWWWWWWWWWWWWWCKKK............",
    ".........KKKBBWWWWWWWWWWWWWWWWWWWWWWWWWCKK............",
    ".........KKBBWWWWWWWWWWWWWWWWWWWWWWWWWWWKKK...........",
    ".....KKKKKKBWWWWWWWWWWWWWWWWWWWWWWWWWWWWWKK...........",
    "...KKKKKKKBBWWWWWWWWWWWWWWWWWWWWWWWWWWWWWKKK..........",
    ".KKKKKAKKBBWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWKK..........",
    "KKKKWAAAKBBWWWWWWWWWWWWWWWWWWWWWWWWWKKKKWWKK..........",
    "KKAAWWWAABBWWWWWWWWWWKKKKKWWWWWWWWWKKKWWKWKKK..KKK....",
    "KKAAWWWWWAAWWWWWWWWWKKKKWWKWWWWWWWWKKKWWKWBKK.KKKKKK..",
    "KKAWWWWWWWAWWWWWWWWWKKKKWWKWWWWWWWWKKKKKKWWKKKKKCKKKK.",
    "KKKWWWWWWWWWAWWWWWWWKKKKKKKWWWWWWWWKKKKKKWWBKKKCCCCKKK",
    ".KKWWWWWWWWWWWWWWWWWKKKKKKKWWWWWWWWKKKKKKWWBKKCCCCCCKK",
    ".KKAWWWWWWWWWWWWWWWWKKKKKKKWWWWWWWWKKKKKKWWBKCCCCCCCKK",
    ".KKAAAWWWWWWWWWWWWWWKKKKKKKWWWWWWWWKBBBBKWWCCCCCCCCCKK",
    ".KKKAAAAWWWWWWWWWWWWKBBBBBKWWWWWWWWWKKKKWWCCCCCCCCCKKK",
    "..KKKAAAAAWWWWWWWWWWWKKKKKWWWWWWWWWWWWWWWCCCCCCCCCCKK.",
    "...KKKKAAAAAWWWWWWWWWWWWWWWWWWWWWWWWWWpppppCCCCCCCCKK.",
    "....KKKBAAAAAAWWpppppppWWWWWWWKKKKKWWWpppppCCCCCCCKKK.",
    ".....KKBBAAAAAWWpppppppWWWWWWKKKKKKKWWWWWCCCCCCCCKKK..",
    ".....KKBAAAAAAWWWWWWWWWWWWWWKKKKKKKKKWWWWCCCCCCCKKK...",
    ".....KKBAAACAWWWWWWWWWWWWWWKKKKKKKKKKKWWCCCCCCCKKK....",
    ".....KKBAAACCCWWWWWWWWWWWWWKMMMMMMMMMKWWWCCCCKKKK.....",
    ".....KKBAAACCCWWWWWWWWWWWWWWMMMMMMMMMWWWWCCCBKKK......",
    ".....KKBAACCCCWWWWWWWWWWWWWWMMMMMMMMMWWWWCCABKK.......",
    ".....KKBAACCCCWWWWWWWWWWWWWWWWKKKKKWWWWWWWCABKKK......",
    ".....KKBACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCABBKK......",
    "....KKKBACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCABBKKK.....",
    "....KKBBCCCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWABBBKK.....",
    "...KKKBACCCCCWWWWWWCWWWWWWWWWWWWWWWWWWWWWWWAABBKKK....",
    "...KKBBACCCCCWWWWCCCWWWWWCWWWWWWWWWCCWWWWWWCAABBKK....",
    "..KKKBACCCCCWWWWCCCWWWWCCCCWWWWWWWCCCCCWWWWWAABBKKK...",
    "..KKBBACCCCCWWWCCCCWWWCCCCCCWWWWWCCCCCCCCCWWCAABBKK...",
    ".KKKBACCCCCCWCCCCCCWCCCCCCCCCWWWCCCCCCCCCCCCCAAABKKK..",
    ".KKBBACCCCCCCCCCCCCCCCCCACCCCCWCCCCCCCAACCCCCCAAABKK..",
    "KKKBACCCCAACCCCCCCCCCCAAAAACCCCCCCCCAAAAAACCCCAAABKKK.",
    "KKBBACCAAAAACCCCCCCCAAAAAAAAACCCCCAAAABAAAAAACCAAABKK.",
    "KKBAAAAAAAAAACCCCCAAAAAAAAAAAAACAAAAABBBAAAAAAAAABBKK.",
    "KKKKBBAAAAAAAACCAAAAAAABAAAAAAAAAAAABBBBBAAAAAAABBKKK.",
    ".KKKKKBBBBAAAAAAAAAAABBBBBAAAAAAAABBBBBKBBBAAABBBKKK..",
    "...KKKKKBBBAAAAAAAABBBBBBBBBAAAAABBBBBKKKKBBABBBKKK...",
    ".....KKKKKBBAAAAABBBBBBBKBBBBBAABBBBBKKKKKKBBBBKKK....",
    ".......KKKKBBAABBBBBBBKKKKKBBBBBBBBBKKK..KKKKBKKK.....",
    ".........KKKBBBBBBBBKKKKKKKKBBBBBBBKKK....KKKKKK......",
    "..........KKKBBBBBKKKKK...KKKKBBBBKKK.......KKK.......",
    "...........KKKBBKKKKK......KKKKKBKKK..................",
    "............KKKKKKK..........KKKKKK...................",
    ".............KKKK..............KKK...................."
  ] };

  const tongue = { x: 26, y: 27, rows: [
    "....KKK....",
    "...KEEMK...",
    "..KrEErMK..",
    ".KrrEErrMK.",
    "KrrrEErrrMK",
    "KrrrEErrrMK",
    "KrrrrrrrrMK",
    "KrrpppprrMK",
    "KMrpppprMMK",
    ".KMppppMMK.",
    "..KMrrMMK..",
    "...KMMMK...",
    "....KKK...."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 13, y + 11, 1, 1);
  }

  function bend(part, shift, dy = 0) {
    part.rows.forEach((row, j) => {
      const dx = Math.round(shift(j, part.y + j));
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const phase = t * Math.PI / 24;
    const bob = Math.round(2 * Math.sin(phase));
    bend(sheet, (_, y) => Math.max(0, y - 28) * Math.sin(phase * 2 + y / 5) / 8, bob);
    const length = Math.round(12 * Math.max(0, Math.sin(phase)));
    tongue.rows.forEach((row, j) => {
      const y = tongue.y + j + length - 12;
      if (y < 28) return;
      for (let i = 0; i < row.length; i++) dot(tongue.x + i, y + bob, row[i]);
    });
    return canvas;
  };
})();
return ghost_16bit;
},
akaoni_club: function(){
const akaoni_club_16bit = (() => {
  const S = 76, OX = -1, OY = 3;
  const PAL = {
    K: "#251728", a: "#7a1626", b: "#ad2430", c: "#da3a34", d: "#f25c44", e: "#ff9070",
    y: "#ffd030", o: "#e08a1c", z: "#fff3a0", h: "#2c2340", i: "#4a3c66",
    g: "#343244", j: "#565470", k: "#9a98b8", W: "#fffaf0", s: "#b9c8e0", p: "#ff8a9a", t: "#c9a070"
  };
  function scene(f, T) {
    // 金棒の姿勢
    const A = [51, 45, 68, 31], M = [45, 41, 4, 19], B = [53, 36, -83, 23];
    let q = A, hit = 0;
    if (f === 22 || f === 37) q = M;
    else if (f >= 23 && f <= 36) { q = B; hit = f - 22; }
    const dy = hit >= 1 && hit <= 3 ? 1 : (f % 16 < 8 ? 0 : -1) * (q === A ? 1 : 0);
    const hx = q[0], hy = q[1] + dy;
    const ang = q[2] * Math.PI / 180;
    const tx = hx + Math.cos(ang) * q[3], ty = hy - Math.sin(ang) * q[3];
    const club = () => part(() => {
      const bx = hx - Math.cos(ang) * 6, by = hy + Math.sin(ang) * 6;
      seg(bx, by, hx, hy, 1.6, 1.6, "j");
      seg(hx, hy, tx, ty, 2.2, 5.4, "g");
      seg(hx - 1, hy - 1, tx - 2, ty - 1, 0.6, 1.6, "j");
      for (let k = 3; k <= 7; k++) {
        const u = k / 7, x = hx + (tx - hx) * u, y = hy + (ty - hy) * u;
        const nx = Math.sin(ang), ny = Math.cos(ang);
        const w = 1.6 + 2 * u, s = k % 2 ? 1 : -1;
        put(x + nx * w * s, y + ny * w * s, "k");
        put(x - nx * s, y - ny * s, "k");
        put(x - nx * s + 1, y - ny * s + 1, "h");
      }
      ell(bx, by, 2.4, 2.4, "gjk");
    });
    if (q === A) club();
    // 脚
    for (const [x, r] of [[22, "abcd"], [39, "abcc"]]) {
      part(() => {
        seg(x, 52, x, 61, 4.6, 3.8, r[2]);
        ell(x + (x < 30 ? -1 : 1), 62, 5.5, 3, r);
      });
      put(x - 3, 63, "W"); put(x, 64, "W"); put(x + 3, 63, "W");
    }
    // 胴
    part(() => { ell(30.5, 44 + dy, 14.5, 11.5, "abccde"); });
    line(24, 39 + dy, 29, 41 + dy, "a"); line(37, 39 + dy, 32, 41 + dy, "a");
    put(31, 46 + dy, "a");
    // 虎柄の腰布
    part(() => {
      poly([[17, 48 + dy], [45, 48 + dy], [47, 58], [41, 56], [36, 59], [31, 55], [26, 59], [20, 56], [14, 58]], "y");
      for (let x = 18; x < 48; x += 7) poly([[x, 48 + dy], [x + 3, 48 + dy], [x - 1, 58]], "h", "y");
      rect(16, 48 + dy, 30, 2, "o", "yh");
    });
    // 左腕（腰に手）
    part(() => {
      seg(19, 39 + dy, 11, 45 + dy, 4.4, 3.6, "c");
      seg(11, 45 + dy, 17, 50 + dy, 3.4, 3, "c");
      ell(17, 50 + dy, 3.8, 3.6, "bcde");
    });
    // 角と髪
    const yy = dy;
    part(() => {
      poly([[20, 16 + yy], [17, 4 + yy], [27, 13 + yy]], "y");
      poly([[34, 13 + yy], [44, 4 + yy], [41, 16 + yy]], "o");
      line(19, 7 + yy, 22, 13 + yy, "z");
      line(21, 12 + yy, 24, 10 + yy, "o"); line(38, 10 + yy, 40, 13 + yy, "y");
    });
    part(() => {
      for (const [x, y, r] of [[18, 20, 6], [23, 15, 6], [31, 14, 6.5], [39, 15, 6], [44, 21, 5.5], [15, 27, 4.5], [46, 28, 4]]) ell(x, y + yy, r, r, "hhi");
    });
    // 顔
    part(() => {
      ell(31, 27 + yy, 13.5, 12, "bccdde");
      ell(17, 29 + yy, 2.6, 3.4, "bcd");
      poly([[25, 15 + yy], [28, 20 + yy], [31, 16 + yy], [35, 21 + yy], [37, 15 + yy]], "h");
    });
    for (const x of [25, 38]) {
      rect(x - 2, 25 + yy, 5, 4, "W");
      rect(x - (x > 30 ? 1 : 0), 26 + yy, 2, 3, "K");
      put(x - (x > 30 ? 1 : 0), 26 + yy, "s");
    }
    seg(21, 21 + yy, 29, 24 + yy, 1.2, 1.2, "h"); seg(42, 21 + yy, 34, 24 + yy, 1.2, 1.2, "h");
    ell(31.5, 30 + yy, 3.4, 2.4, "bcde");
    put(30, 31 + yy, "a"); put(33, 31 + yy, "a");
    rect(24, 34 + yy, 15, 3, "a");
    rect(26, 34 + yy, 11, 1, "W");
    poly([[25, 37 + yy], [26.5, 32 + yy], [29, 37 + yy]], "W");
    poly([[34, 37 + yy], [36.5, 32 + yy], [38, 37 + yy]], "W");
    rect(20, 31 + yy, 3, 2, "p"); rect(41, 31 + yy, 3, 2, "p");
    // 金棒と持ち手
    if (q !== A) club();
    part(() => {
      const sx = 42, sy = 39 + dy;
      seg(sx, sy, (sx + hx) / 2 + 1, (sy + hy) / 2 + 4, 4.4, 3.6, "c");
      seg((sx + hx) / 2 + 1, (sy + hy) / 2 + 4, hx, hy, 3.4, 3, "c");
    });
    part(() => { ell(hx, hy, 3.8, 3.8, "bcde"); });
    line(hx - 1, hy, hx + 2, hy, "a");
    // 鼻息と着地の土煙
    if (hit >= 2 && hit <= 11) {
      const d = hit - 2, r = d < 6 ? 2 + d / 3 : 4 - (d - 5) / 2;
      for (const s of [-1, 1]) {
        const x = 31.5 + s * (6 + d), y = 33 + yy + d * 0.6;
        for (let a = 0; a < 10; a++) glint(x + Math.cos(a * 0.63) * r, y + Math.sin(a * 0.63) * r, "s");
        glint(x, y, "W"); glint(x - 1, y - 1, "W"); glint(x + 1, y, "W");
      }
    }
    if (hit >= 1 && hit <= 6) {
      for (let k = 0; k < 3; k++) {
        const x = tx + (k - 1) * (4 + hit), y = 65 - hit * (k === 1 ? 0 : 1);
        spark(Math.min(68, x), y, hit < 4 ? 1 : 0, "t");
      }
    }
  }

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(S, S);
  const main = new Array(S * S).fill("");
  const layer = new Array(S * S).fill("");
  const post = [];
  let g = main;

  const rgb = {};
  for (const k in PAL) {
    const n = parseInt(PAL[k].slice(1), 16);
    rgb[k] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function put(x, y, c, over) {
    x = Math.round(x) + OX; y = Math.round(y) + OY;
    if (x < 1 || y < 1 || x > S - 2 || y > S - 2) return;
    const i = y * S + x;
    if (over && (!g[i] || over.indexOf(g[i]) < 0)) return;
    g[i] = c;
  }
  function fill(x0, y0, x1, y1, test, c, over) {
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) {
      for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
        if (!test(x, y)) continue;
        const v = typeof c === "function" ? c(x, y) : c;
        if (v) put(x, y, v, over);
      }
    }
  }
  function rect(x, y, w, h, c, over) {
    x = Math.round(x); y = Math.round(y);
    fill(x, y, x + w - 1, y + h - 1, () => true, c, over);
  }
  // 左上光源の球面陰影（ramp は暗→明）
  function ell(cx, cy, rx, ry, ramp, over) {
    const n = ramp.length;
    fill(cx - rx, cy - ry, cx + rx, cy + ry,
      (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1,
      n === 1 ? ramp : (x, y) => {
        const a = (x - cx) / rx, b = (y - cy) / ry;
        const v = -0.45 * a - 0.55 * b + 0.7 * Math.sqrt(Math.max(0, 1 - a * a - b * b));
        const k = Math.floor((v + 0.12) * n);
        return ramp[k < 0 ? 0 : k >= n ? n - 1 : k];
      }, over);
  }
  // 円柱の陰影（左寄りが明るい）
  function cyl(x0, x1, ramp) {
    const n = ramp.length;
    return x => {
      const u = (x - x0) / (x1 - x0 || 1);
      const k = Math.floor((1 - Math.abs(u - 0.3) * 1.4) * n);
      return ramp[k < 0 ? 0 : k >= n ? n - 1 : k];
    };
  }
  function poly(p, c, over) {
    const xs = p.map(q => q[0]), ys = p.map(q => q[1]);
    fill(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), (x, y) => {
      const px = x + 0.01, py = y + 0.013;
      let inside = false;
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const xi = p[i][0], yi = p[i][1], xj = p[j][0], yj = p[j][1];
        if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    }, c, over);
  }
  function seg(x0, y0, x1, y1, r0, r1, c, over) {
    const R = Math.max(r0, r1), dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy || 1;
    fill(Math.min(x0, x1) - R, Math.min(y0, y1) - R, Math.max(x0, x1) + R, Math.max(y0, y1) + R, (x, y) => {
      let t = ((x - x0) * dx + (y - y0) * dy) / L;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const px = x0 + t * dx - x, py = y0 + t * dy - y, r = r0 + (r1 - r0) * t;
      return px * px + py * py <= r * r;
    }, c, over);
  }
  function line(x0, y0, x1, y1, c, over) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let i = 0; i <= n; i++) put(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c, over);
  }
  function bez(a, b, c, d, t) {
    const u = 1 - t;
    return [
      u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
      u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]
    ];
  }
  // 単独の輪郭を持つ部品
  function part(fn) {
    layer.fill("");
    g = layer;
    fn();
    g = main;
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x;
        if (layer[i]) main[i] = layer[i];
        else if ((x > 0 && layer[i - 1]) || (x < S - 1 && layer[i + 1]) || (y > 0 && layer[i - S]) || (y < S - 1 && layer[i + S])) main[i] = "K";
      }
    }
  }
  // 輪郭処理の後に重ねる画素（光・湯気・粒）
  function glint(x, y, c) {
    x = Math.round(x) + OX; y = Math.round(y) + OY;
    if (x < 1 || y < 1 || x > S - 2 || y > S - 2) return;
    post.push([x, y, c]);
  }
  function spark(x, y, r, c, c2) {
    glint(x, y, c);
    for (let k = 1; k <= r; k++) {
      const v = k === r && c2 ? c2 : c;
      glint(x - k, y, v); glint(x + k, y, v); glint(x, y - k, v); glint(x, y + k, v);
    }
  }

  function flush() {
    const d = img.data;
    d.fill(0);
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x;
        let c = main[i];
        if (!c && ((x > 0 && main[i - 1]) || (x < S - 1 && main[i + 1]) || (y > 0 && main[i - S]) || (y < S - 1 && main[i + S]))) c = "K";
        if (c) {
          const p = rgb[c], o = i * 4;
          d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
        }
      }
    }
    for (const q of post) {
      const o = (q[1] * S + q[0]) * 4, p = rgb[q[2]];
      d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  return function(frame = 0) {
    main.fill("");
    post.length = 0;
    g = main;
    const f = ((frame % 48) + 48) % 48;
    scene(f, f * Math.PI / 24);
    flush();
    return canvas;
  };
})();
return akaoni_club_16bit;
},
demonlord: function(){
const demonlord_16bit = (() => {
  // 魔王　12fps・48コマ
  const _S = 74;
  const _N = 48;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = _S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(_S, _S);
  const data = img.data;
  const _PAL = [[0,0,0],[26,15,34],[255,254,253],[38,32,51],[61,52,82],[95,84,122],[141,128,173],[125,20,43],[191,28,57],[240,62,82],[255,138,128],[217,154,30],[255,220,94],[143,48,230],[214,153,255],[217,200,232],[168,148,186]];
  const K=1,W=2,B=3,D=4,M=5,A=6,R=7,E=8,C=9,P=10,G=11,Y=12,U=13,L=14,F=15,f=16;
  const grid = new Uint8Array(_S * _S);
  const _L = new Uint8Array(_S * _S);
  const _T = new Uint8Array(_S * _S);

  function clr() { _L.fill(0); }
  function pset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    _L[iy * _S + ix] = c;
  }
  function gset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    grid[iy * _S + ix] = c;
  }
  function rect(x, y, w, h, c) {
    const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(_S, Math.round(x + w)), y1 = Math.min(_S, Math.round(y + h));
    for (let j = y0; j < y1; j++) {
      const r = j * _S;
      for (let i = x0; i < x1; i++) _L[r + i] = c;
    }
  }
  function rbox(x, y, w, h, rad, fn) {
    const x0 = Math.round(x), y0 = Math.round(y), x1 = x0 + Math.round(w) - 1, y1 = y0 + Math.round(h) - 1;
    const r = Math.min(rad, (x1 - x0) / 2, (y1 - y0) / 2);
    for (let j = y0; j <= y1; j++) {
      if (j < 0 || j >= _S) continue;
      for (let i = x0; i <= x1; i++) {
        if (i < 0 || i >= _S) continue;
        const dx = i < x0 + r ? x0 + r - i : (i > x1 - r ? i - (x1 - r) : 0);
        const dy = j < y0 + r ? y0 + r - j : (j > y1 - r ? j - (y1 - r) : 0);
        if (dx * dx + dy * dy <= r * r + 0.35) {
          const c = typeof fn === "function" ? fn((i - x0) / Math.max(1, x1 - x0), (j - y0) / Math.max(1, y1 - y0), i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function ell(cx, cy, rx, ry, fn) {
    const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(_S - 1, Math.ceil(cx + rx + 1));
    const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(_S - 1, Math.ceil(cy + ry + 1));
    for (let j = y0; j <= y1; j++) {
      const ny = (j - cy) / ry;
      for (let i = x0; i <= x1; i++) {
        const nx = (i - cx) / rx;
        const nd = nx * nx + ny * ny;
        if (nd <= 1.0) {
          const c = typeof fn === "function" ? fn(nx, ny, nd, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function cap(x1, y1, x2, y2, rad, fn) {
    const bx = x2 - x1, by = y2 - y1, l2 = bx * bx + by * by;
    const minX = Math.max(0, Math.floor(Math.min(x1, x2) - rad - 1));
    const maxX = Math.min(_S - 1, Math.ceil(Math.max(x1, x2) + rad + 1));
    const minY = Math.max(0, Math.floor(Math.min(y1, y2) - rad - 1));
    const maxY = Math.min(_S - 1, Math.ceil(Math.max(y1, y2) + rad + 1));
    for (let j = minY; j <= maxY; j++) {
      for (let i = minX; i <= maxX; i++) {
        const pu = l2 > 0 ? Math.max(0, Math.min(1, ((i - x1) * bx + (j - y1) * by) / l2)) : 0;
        const px = x1 + bx * pu, py = y1 + by * pu;
        const dx = i - px, dy = j - py, pd = Math.hypot(dx, dy);
        if (pd <= rad) {
          const c = typeof fn === "function" ? fn(pu, pd / Math.max(0.5, rad), dx, dy, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function poly(pts, fn) {
    let minX = _S, maxX = 0, minY = _S, maxY = 0;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    const x0 = Math.max(0, Math.floor(minX)), x1 = Math.min(_S - 1, Math.ceil(maxX));
    const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(_S - 1, Math.ceil(maxY));
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        let inside = false;
        for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
          const xa = pts[a][0], ya = pts[a][1], xb = pts[b][0], yb = pts[b][1];
          if ((ya > j) !== (yb > j) && i < (xb - xa) * (j - ya) / (yb - ya) + xa) inside = !inside;
        }
        if (inside) {
          const c = typeof fn === "function" ? fn((i - minX) / w, (j - minY) / h, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function line(x1, y1, x2, y2, c) {
    let ix1 = Math.round(x1), iy1 = Math.round(y1);
    const ix2 = Math.round(x2), iy2 = Math.round(y2);
    const dx = Math.abs(ix2 - ix1), dy = Math.abs(iy2 - iy1);
    const sx = ix1 < ix2 ? 1 : -1, sy = iy1 < iy2 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      pset(ix1, iy1, c);
      if (ix1 === ix2 && iy1 === iy2) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix1 += sx; }
      if (e2 < dx) { err += dx; iy1 += sy; }
    }
  }
  function stamp(x, y, rows, map, target) {
    const buf = target || _L;
    const ox = Math.round(x), oy = Math.round(y);
    for (let j = 0; j < rows.length; j++) {
      const py = oy + j;
      if (py < 0 || py >= _S) continue;
      const s = rows[j];
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === ".") continue;
        const c = map[ch];
        if (!c) continue;
        const px = ox + i;
        if (px < 0 || px >= _S) continue;
        buf[py * _S + px] = c;
      }
    }
  }
  function commit(outC = K) {
    if (outC) {
      _T.set(_L);
      for (let j = 1; j < _S - 1; j++) {
        const r = j * _S;
        for (let i = 1; i < _S - 1; i++) {
          const idx = r + i;
          if (_L[idx]) continue;
          if (_L[idx - 1] || _L[idx + 1] || _L[idx - _S] || _L[idx + _S]) _T[idx] = outC;
        }
      }
      for (let i = 0; i < _S * _S; i++) if (_T[i]) grid[i] = _T[i];
    } else {
      for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    }
    _L.fill(0);
  }
  function commitRaw() {
    for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    _L.fill(0);
  }
  function commitWave(fn, outC = K) {
    _T.fill(0);
    for (let j = 0; j < _S; j++) {
      for (let i = 0; i < _S; i++) {
        const c = _L[j * _S + i];
        if (!c) continue;
        const off = fn(i, j);
        const nx = i + Math.round(off[0]), ny = j + Math.round(off[1]);
        if (nx >= 0 && ny >= 0 && nx < _S && ny < _S) _T[ny * _S + nx] = c;
      }
    }
    _L.set(_T);
    commit(outC);
  }
  function chibiEyes(cx, cy, blink, iris, irisHi, pupil = K, blush = 0, mouth = 0, angry = 0, happy = 0) {
    const ix = Math.round(cx), iy = Math.round(cy);
    if (blush) {
      for (const [bx, by] of [[ix - 9, iy + 5], [ix - 8, iy + 5], [ix - 7, iy + 5], [ix + 6, iy + 5], [ix + 7, iy + 5]]) {
        gset(bx, by, blush);
      }
    }
    if (blink) {
      for (const ex of [ix - 6, ix - 5, ix - 4, ix - 3, ix + 3, ix + 4, ix + 5]) gset(ex, iy + 2, K);
      gset(ix - 7, iy + 1, K); gset(ix + 6, iy + 1, K);
    } else if (happy) {
      gset(ix - 7, iy + 2, K); gset(ix - 6, iy + 1, K); gset(ix - 5, iy, K); gset(ix - 4, iy + 1, K); gset(ix - 3, iy + 2, K);
      gset(ix + 2, iy + 2, K); gset(ix + 3, iy + 1, K); gset(ix + 4, iy, K); gset(ix + 5, iy + 1, K); gset(ix + 6, iy + 2, K);
    } else {
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 3; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && (dx === 1 || dx === 2)) c = irisHi;
          if (dy === 1 && (dx === 1 || dx === 2)) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix - 6 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix - 7, iy - 1, K);
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 2; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && dx === 1) c = irisHi;
          if (dy === 1 && dx === 1) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix + 3 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix + 6, iy - 1, K);
      if (angry) {
        gset(ix - 7, iy - 3, K); gset(ix - 6, iy - 3, K); gset(ix - 5, iy - 2, K); gset(ix - 4, iy - 2, K); gset(ix - 3, iy - 1, K);
        gset(ix + 2, iy - 1, K); gset(ix + 3, iy - 2, K); gset(ix + 4, iy - 2, K); gset(ix + 5, iy - 3, K);
      }
    }
    if (mouth === 1) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 5, K);
    } else if (mouth === 2) {
      gset(ix - 1, iy + 5, K); gset(ix, iy + 5, K); gset(ix + 1, iy + 5, K);
      gset(ix - 1, iy + 6, blush || K); gset(ix, iy + 6, blush || K); gset(ix + 1, iy + 6, K);
      gset(ix, iy + 7, K);
    } else if (mouth === 3) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 6, K);
    }
  }
  function sparkle(cx, cy, r, c1, c2) {
    const ix = Math.round(cx), iy = Math.round(cy);
    for (let d0 = -r; d0 <= r; d0++) {
      gset(ix + d0, iy, Math.abs(d0) <= 1 ? c1 : c2);
      gset(ix, iy + d0, Math.abs(d0) <= 1 ? c1 : c2);
    }
    if (r >= 2) {
      gset(ix - 1, iy - 1, c2); gset(ix + 1, iy - 1, c2);
      gset(ix - 1, iy + 1, c2); gset(ix + 1, iy + 1, c2);
    }
  }
  function flush() {
    for (let i = 0; i < _S * _S; i++) {
      const c = grid[i];
      const o = i * 4;
      if (!c) {
        data[o] = data[o + 1] = data[o + 2] = data[o + 3] = 0;
      } else {
        const rgb = _PAL[c];
        data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  return function(frame = 0) {
    const t = ((frame % _N) + _N) % _N;
    const ph = t * Math.PI * 2 / _N;
    grid.fill(0);
    _L.fill(0);

    const breath = Math.round(Math.sin(ph) * 1.1);
    const cx = 38, hy = 27 + breath;

    // 1. Billowing crimson overlord cape (behind body, wide & dramatic!)
    poly([
      [cx - 10, 34], [cx + 8, 34], [cx + 15, 62],
      [cx + 6, 65], [cx - 8, 63], [cx - 24, 61], [cx - 26, 48]
    ], (vx, vy) => {
      if (vy < 0.18) return R;
      if (vx > 0.72) return R;
      if (vy > 0.85 && vx < 0.5) return R;
      return vx < 0.35 && vy > 0.25 && vy < 0.7 ? C : E;
    });
    commitWave((x, y) => {
      const f = Math.max(0, (y - 34) / 30);
      return [Math.sin(ph - f * 2.4) * f * 2.8 - f * 1.2, Math.sin(ph * 2 - x * 0.12) * f * 0.8];
    });

    // 2. Heavy armored legs & greaves (grounded y=64)
    rbox(cx + 1, 50, 9, 13, 2, (vx, vy) => vx < 0.35 ? D : B);
    rbox(cx + 2, 59, 10, 5, 1, (vx, vy) => vy < 0.35 ? M : B);
    commit();
    rbox(cx - 10, 50, 9, 14, 2, (vx, vy) => vx < 0.35 ? M : (vx > 0.7 ? B : D));
    rbox(cx - 11, 60, 11, 5, 1, (vx, vy) => vy < 0.35 ? A : B);
    commit();

    // 3. Far gauntleted arm
    cap(cx + 10, 37 + breath, cx + 15, 48 + breath, 3.2, (pu, pd, dx) => dx < 0 ? D : B);
    ell(cx + 15, 49 + breath, 3.3, 3.0, D);
    commit();

    // 4. Jet-black chestplate, gold trim & belt
    poly([
      [cx - 12, 33 + breath], [cx + 11, 33 + breath],
      [cx + 10, 50], [cx - 10, 50]
    ], (vx, vy) => {
      if (vy < 0.18) return M;
      if (vy > 0.8) return B;
      return vx < 0.35 ? M : D;
    });
    // Crimson tabard flap + gold border
    rect(cx - 3, 45, 7, 9, E);
    rect(cx - 10, 45, 20, 3, G);
    rect(cx - 2, 44, 5, 5, Y);
    pset(cx, 46, U);
    // Gold X harness & glowing chest gem
    line(cx - 9, 36 + breath, cx + 9, 44 + breath, G);
    line(cx + 9, 36 + breath, cx - 9, 44 + breath, G);
    ell(cx + 1, 39 + breath, 2.2, 2.2, (nx, ny) => ny < 0 ? L : U);
    commit();

    // 5. Jagged overlord shoulder pauldrons
    poly([[cx + 6, 33 + breath], [cx + 17, 29 + breath], [cx + 15, 39 + breath], [cx + 7, 39 + breath]],
      (vx, vy) => vy < 0.3 ? A : (vy > 0.7 ? B : D));
    line(cx + 7, 34 + breath, cx + 16, 31 + breath, G);
    commit();
    poly([[cx - 6, 33 + breath], [cx - 18, 28 + breath], [cx - 17, 39 + breath], [cx - 7, 39 + breath]],
      (vx, vy) => vy < 0.3 ? A : (vy > 0.7 ? B : D));
    line(cx - 17, 30 + breath, cx - 7, 34 + breath, G);
    commit();

    // 6. Near gauntleted arm
    cap(cx - 11, 38 + breath, cx - 14, 49 + breath, 3.4, (pu, pd, dx) => dx < -0.5 ? M : D);
    ell(cx - 14, 50 + breath, 3.6, 3.2, (nx, ny) => ny < 0 ? M : B);
    commit();

    // 7. Huge sweeping curved black twin horns (classic Demon Lord!)
    poly([
      [cx - 8, hy - 6], [cx - 19, hy - 9], [cx - 24, hy - 18], [cx - 20, hy - 24],
      [cx - 17, hy - 18], [cx - 15, hy - 14], [cx - 10, hy - 11], [cx - 5, hy - 10]
    ], (vx, vy) => vy < 0.35 && vx < 0.55 ? A : (vy > 0.72 ? B : D));
    commit();
    poly([
      [cx + 5, hy - 7], [cx + 17, hy - 10], [cx + 22, hy - 18], [cx + 19, hy - 24],
      [cx + 15, hy - 18], [cx + 13, hy - 14], [cx + 8, hy - 11], [cx + 3, hy - 10]
    ], (vx, vy) => vy < 0.35 ? A : (vy > 0.72 ? B : D));
    commit();

    // 8. Chibi fierce head + glowing purple eyes
    ell(cx, hy, 11.4, 10.0, (nx, ny) => ny < -0.3 ? F : (nx > 0.65 || ny > 0.65 ? f : F));
    commit();
    // Dark spiky crown hair + small gold circlet (high enough for fierce purple eyes!)
    ell(cx - 1, hy - 7.0, 12.0, 5.2, (nx, ny) => ny < -0.3 ? M : (ny < 0.1 ? D : B));
    poly([[cx - 12, hy - 5], [cx - 9, hy + 1], [cx - 6, hy - 5]], D);
    poly([[cx - 6, hy - 7], [cx - 3, hy - 3], [cx + 1, hy - 7]], M);
    poly([[cx + 1, hy - 7], [cx + 5, hy - 3], [cx + 9, hy - 6]], D);
    rect(cx - 9, hy - 8, 18, 2, G);
    pset(cx + 1, hy - 8, Y); pset(cx + 1, hy - 9, Y);
    commit();
    // Glowing fierce purple eyes
    for (const [ex, ew] of [[cx - 4, 4], [cx + 4, 3]]) {
      for (let dy = 0; dy < 5; dy++) for (let dx = 0; dx < ew; dx++) {
        gset(ex + dx, hy + dy - 1, dy === 0 ? K : (dy >= 3 ? (dx === 1 ? L : U) : K));
      }
      gset(ex + 1, hy, W);
    }
    // Angry slanted brows & confident smirk
    gset(cx - 5, hy - 2, K); gset(cx - 4, hy - 2, K); gset(cx - 3, hy - 1, K);
    gset(cx + 3, hy - 1, K); gset(cx + 4, hy - 2, K); gset(cx + 5, hy - 2, K);
    gset(cx, hy + 5, K); gset(cx + 1, hy + 5, K); gset(cx + 2, hy + 4, K);

    // 9. Purple floating embers around shoulders!
    const embers = [
      [cx - 18, 25, 0], [cx + 19, 24, 16], [cx - 22, 39, 30], [cx + 22, 38, 8]
    ];
    for (const [ex, ey, off] of embers) {
      const p = ((t + off) % 24) / 24;
      const py = ey - Math.round(p * 7);
      const px = ex + Math.round(Math.sin(p * Math.PI * 2) * 1.5);
      if (p < 0.8) {
        gset(px, py, p < 0.35 ? L : U);
        if (p < 0.45) gset(px, py + 1, U);
      }
    }
  
    return flush();
  };
})();
return demonlord_16bit;
},
knight: function(){
const knight_16bit = (() => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 72;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", S: "#8893b6",
    A: "#acbfe0", C: "#daeaff", W: "#fffefd", R: "#f43c49",
    E: "#bf1c39", M: "#7e1933", P: "#ff8980", G: "#ffbf2f",
    Y: "#fff28a", O: "#ca7026", H: "#733828"
  };

  const cape = { x: 7, y: 38, rows: [
    "..................KKKKK......",
    "..............KKKKKKKKKK.....",
    "..........KKKKKKKKKMMMKKK....",
    "........KKKKKKKMMMEEMMMKKK...",
    ".......KKKKMMMERRREMMMMMKKK..",
    ".....KKKKMMRRRRRREMMMMMMMKK..",
    "....KKKKRRPPRRREEMMMMMMMMKKK.",
    "...KKKRPPPRRRREEEMMMMMMMMMKKK",
    "..KKKRRRRRRREEEEMMMMMMMMMMMKK",
    "..KKMRRRRRREEEEMMMMMMMMMMMKKK",
    "..KKRRRRRREEEEMMMMMMMMMMMMKK.",
    ".KKKRREEEEEEEEEMMMMMMMMMMKKK.",
    ".KKREEEEEEEEEEEMMMMMMMMMKKK..",
    ".KKEEEMMMMMEEEEEMMMMMMMMKK...",
    "KKKEEMMMMMMMMEEEMMMMMMMKKK...",
    "KKEEMMMMKMMMMMMEEMMMMMMKK....",
    "KKEMMMKKKKMMMMMMMMMMMMKKK....",
    "KKMMKKKKKKKKMMMMMMMMMKKK.....",
    "KKKKKKK..KKKKMMMMMMMMKK......",
    ".KKKK......KKKKKMMMMKKK......",
    "............KKKKKKKKKK.......",
    "...............KKKKKK........"
  ] };

  const armor = { x: 18, y: 36, rows: [
    "........KKKKKKKKKKKKKKK........",
    "......KKKKKKKKKKKKKKKKKKK......",
    ".....KKKKMMMMMMMMMMMMMKKKK.....",
    "....KKKMMMMMMMMMMMMMMMMMKKK....",
    "...KKKMEEHEEEEEEMMMMMMMMMKKK...",
    "..KKKEEHGGGHRRREEEEEEEEEEMKKK..",
    "..KKMMEGYYGGPPPRRRRRRRRRMMMKK..",
    "..KKDMHGYYGGHRRRRRRRRREEMMKKK..",
    ".KKKDWMGGGGGRRRRRRRREEEMMKKK...",
    ".KKDSWWHGGGHEEEEEEEEEMMMKKK....",
    "KKKDSAAADHMMMMMEEEEMMMMMKK.....",
    "KKDGGGGGGOOOSDAASSSCCCBBKK.....",
    "KKKDDDDDDDDDDDKKKKKKCCBBKKK....",
    ".KKDDDDDDDDKKKYYYGGKDDDDDKK....",
    ".KKKBCCABBBKHKGHHHGKHHHDDKK....",
    ".KKKKCCABBBKHKGHHHGKHHHDDKK....",
    ".KKKKAAABBBKDKGGGGGKDDDDDKKK...",
    ".KKKKKBBBKKKAKKKKKKKCCABBBKK...",
    "..KKKKKKKKKAAAAASSSCCCABBBKK...",
    "...KKKKKKBBBBBAASSSABBBBBDKK...",
    "....KKKDDDBBBBBBBBBBBBBDDDKK...",
    "....KKBBCCCAABBKKKBBBCCCAAKKKK.",
    "...KKKSSCCCAASBKKKBSSCCCAASKKKK",
    "...KKBSSSSSBBBBKKKBSSSSSBBBBBKK",
    "...KKBDDDDDDDDBKKKBDDDDDDDDBBKK",
    "...KKBBBBBBBBBBKKKBBBBBBBBBBBKK",
    "...KKKKKKKKKKKKKKKKKKKKKKKKKKKK",
    "....KKKKKKKKKKKKKKKKKKKKKKKKKK."
  ] };

  const plume = { x: 7, y: 8, rows: [
    "..........KKKKKKKKKKKKK........",
    "........KKKKKKKKKKKKKKKKK......",
    "......KKKKKRRRRRRRRRRRKKKKK....",
    "....KKKKKRRRWWWPPPPPRRREKKKK...",
    "...KKKKRRRPPPPPPPPRRRRRRREKKK..",
    "...KKRRRPPPPPPRRRRRRRRRRRREKK..",
    "..KKKRRPPPRRRRRRRRRRRRRRRREKKK.",
    "..KKERRRRRRRRRREEEEEMMMRRRREKK.",
    ".KKKRRRRRRRRREEEEEMMMMMMMMREKKK",
    ".KKERRRRREREEEEEMMMMMMMMMMEEEKK",
    ".KKRRRREEEEEEEEKKKKKKEMMMMEEKKK",
    "KKKRREEEEEEEEEKKKKKKKKEEMMEKKK.",
    "KKEEEEKEEEKEEKKK....KKKKEKKKK..",
    "KKEEKKEEKKKEKKK......KKKKKKK...",
    "KKKKKKEKKKKKKK.........KKK.....",
    ".KKKKKKKK.KKK..................",
    ".....KKK......................."
  ] };

  const helm = { x: 17, y: 15, rows: [
    "...........KKKKKKKKK..............",
    "..........KKKKKKKKKKK.............",
    "..........KKGYYGGOOKKKK...........",
    ".......KKKKKGYYGGOOKKKKKKK........",
    "......KKKKKACCCCCCCAASKKKKK.......",
    "....KKKKACCCCCCCCCCCCSSSSKKK......",
    "...KKKKCCCCWWWWWWWCCCCSSSSKKK.....",
    "..KKKACCCWWWWWWWWCCCCCSSSSSKKK....",
    "..KKACCCWWWWWWWWCCCCCCCSSSSSKKK...",
    ".KKKCCCWWWWWWWCCCCCCCCCSSSSSSKKK..",
    ".KKACCWWWWWWCCCCCCCCCCCSSSSSSSKK..",
    "KKKACCWWWWWCCCCCCCCCCCCCSSSSSSKKK.",
    "KKAACWWDDDDDCCDDDDDDDDDDDDDDDDDKKK",
    "KKAACWDDGGODDDDSSSWWWWWWWWWAAAADKK",
    "KKAACDDYYGGODDSKKKKKKKKKKKKKKKKKKK",
    "KKSAADGYYGGGODKDDDDDDKKKKKKKKKKKKK",
    "KKSAADGGGHHGODKKKKKKKKKKKKKKKKKKKK",
    "KKBSADOGGHHOODKKKKKKKKKKKKKKKKKKKK",
    "KKKSADDOGGOODDAKKKKKKKKKKKKKKKADKK",
    ".KKBSADDOOODDSSAAAAAAACCCSSCCCAKKK",
    ".KKBBSSDDDDDSSSAABAABACBCSSCCCAKK.",
    ".KKKBBSSAAADSSSAABAABACBCSSCCCSKK.",
    "..KKKBBSSSSDSSSAABAABACBCSSCCSDKK.",
    "...KKKBBSSSDDSSSAAAAAACCCSSCSDKKK.",
    "....KKKBBBBSDDDSSSAAAACCCSSSDKKK..",
    ".....KKKKBBBBBDDDSSSSSSSSSSDKKK...",
    "......KKKKKKBBBBDDDDDDDDDDDKKK....",
    "........KKKKKKKKKKKKKKKKKKKKK.....",
    "...........KKKKKKKKKKKKKKKKK......"
  ] };

  const sword = { x: 39, y: 30, rows: [
    "....................KKKK.",
    ".................KKKKKKKK",
    "...............KKKKKKCCKK",
    "..............KKKKCCCCCKK",
    ".............KKKCWWCCSBKK",
    "............KKKCWWWCSSBKK",
    "...........KKKCWWWCSSSKKK",
    "..........KKKCWWWCSSSBKK.",
    ".........KKKBWWWCSSSSBKK.",
    "........KKKBWWWCSSASBKKK.",
    "......KKKKBCWWCSSASBKKK..",
    "......KKKKCWWWSSASBKKK...",
    "......KKKCWWWCSASBKKK....",
    ".....KKKCWWWCSASBKKK.....",
    "....KKKCWWWCSASBKKK......",
    "...KKKCWWWCSASSKKK.......",
    "..KKKBWWWCSASSKKK........",
    ".KKKBCWWCSASSKKK.........",
    ".KKBCCCCSASSKKK..........",
    ".KKCCCCSASSKKK...........",
    "KKKBCCSSSSKKK............",
    "KKBBBBCSSKKK.............",
    "KKBBBBBBKKK..............",
    "KKBBBKKKKK...............",
    "KKKKKKKKK................",
    ".KKKKK..................."
  ] };

  const grip = { x: 35, y: 42, rows: [
    ".....KKKKKK........",
    "....KKKKKKKK.......",
    "....KKYYYOKKKKKK...",
    "....KKYYYOOKKKKKK..",
    "....KKOGGGHHHHHKK..",
    "...KKKKOGHYYGHHKK..",
    "..KKKKKKKHYYGHHKK..",
    ".KKKKKAAAKKGGHOKKK.",
    ".KKKKAWWWAKKHGOOKKK",
    ".KKKAAWWWAAKGGGOOKK",
    ".KKKBAAAAABKOGGGOKK",
    "KKKKBBAASSBKKOGGOKK",
    "KKOKKBBBSSKKKKKKKKK",
    "KKOGKKBBBKKKKKKKKK.",
    "KKOOOOKKKKKKK......",
    "KKKOOOKKKKKK.......",
    ".KKKKKKKKK.........",
    "..KKKKK............"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x, y, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function flutter(part, phase, amplitude) {
    const width = part.rows[0].length;
    for (let i = 0; i < width; i++) {
      const flex = 1 - i / width;
      const dy = Math.round(amplitude * flex * Math.sin(phase - flex * 2.7));
      part.rows.forEach((row, j) => dot(part.x + i, part.y + j + dy, row[i]));
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const wind = frame % 24 * Math.PI / 12;
    flutter(cape, wind, 2.4);
    paint(armor);
    flutter(plume, wind + 1.65, 1.8);
    paint(helm);
    paint(sword, 2);
    paint(grip, 2);

    const t = frame % 48;
    if (t >= 10 && t <= 19) {
      const x = 52 + t - 10, y = 45 - (t - 10);
      const radius = [0,1,3,5,3,2,1,3,1,0][t - 10];
      if (radius >= 3) {
        for (const dx of [-1, 1]) {
          for (const dy of [-1, 1]) dot(x + dx, y + dy, "W");
        }
      }
      for (let i = -radius; i <= radius; i++) {
        dot(x + i, y, "W");
        dot(x, y + i, "W");
      }
    }
    return canvas;
  };
})();
return knight_16bit;
},
witch: function(){
const witch_16bit = (() => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 74;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", S: "#8893b6",
    A: "#acbfe0", C: "#daeaff", W: "#fffefd", R: "#f43c49",
    E: "#bf1c39", P: "#ff8980", G: "#ffbf2f", Y: "#fff28a",
    O: "#ca7026", H: "#733828", V: "#3b2366", N: "#5340a6",
    U: "#8460df", L: "#bc96ff", J: "#914831", F: "#ef9d76",
    I: "#ffdbad"
  };

  const boots = { x: 22, y: 52, rows: [
    ".KKKKKKKKKKKKKKKKKKKK...",
    "KKKKKKKKKKKKKKKKKKKKKK..",
    "KKDDDDDDKKKKKKDDDDDDKK..",
    "KKDDDDDDKKKKKKDDDDDDKK..",
    "KKDDDDDDKKKKKKDDDDDDKK..",
    "KKDDDDDDKKKKKKDDDDDDKK..",
    "KKDDDDDDKKKKKKDDDDDDKK..",
    "KKHHHHHHKKKKKKHHHHHHKKK.",
    "KKKKKKKKKKKKKKKKKKKKKKKK",
    "KKDJJOOOJDKKKKDJJOOOJDKK",
    "KKDJJJJJJDKKKKDJJJJJJDKK",
    "KKDDDDDDDDKKKKDDDDDDDDKK",
    "KKKKKKKKKKKKKKKKKKKKKKKK",
    ".KKKKKKKKKK..KKKKKKKKKK."
  ] };

  const skirt = { x: 14, y: 41, rows: [
    "............KKKKKKKKKKKKK.......",
    "...........KKKKKKKKKKKKKKK......",
    "..........KKKVVVVVVVVVVVKK......",
    "..........KKVVVVVVVVVVVVKKK.....",
    ".........KKKVNNNNNNNNNNVVKK.....",
    "........KKKVNNUNNNNNNNNVVKK.....",
    "........KKVVNNULUNNNNNNNVKKK....",
    ".......KKKVNNUULLUUVNNNNVVKK....",
    ".......KKVVNNULLLUUVVUNNVVKK....",
    "......KKKVNNUULLUUNVVNUUVVKKK...",
    ".....KKKVVNNULLLUUNVVVUUUVVKK...",
    ".....KKVVNNUULLUUNNVVVNUUUVKKK..",
    "....KKKVNNNULLUUUNVVVVNUUUVVKK..",
    "..KKKKVVNNUULLUUNNVVVVVNUUUVKKK.",
    ".KKKKVVNNUULLUUUNNVVVVVNUUUVVKK.",
    "KKKVVVVNUUUUUUUNNNGGVVVVNNNNVKKK",
    "KKVOOGGGGYYYUUUGGGNNVVVGGGGGGVKK",
    "KKKKVOOOOGGGGGGNNNVVVVVVVVVVVVKK",
    ".KKKKKKVVOOONNNVVVKKKKVVVVVKKKKK",
    "...KKKKKKKKVVVKKKKKKKKKKKKKKKKK.",
    "......KKKKKKKKKKKKK..KKKKKKK....",
    "..........KKKKK................."
  ] };

  const locks = { x: 10, y: 26, rows: [
    "........KKKKKKKKKK..............",
    ".......KKKKKKKKKKKKKKKKKKKK.....",
    ".......KKSSSSSSSSKKKKKKKKKKK....",
    ".......KKSSSSSSSSSSSSSSSSSKK....",
    "......KKKSAAASSSSSSSSSSSSSKKK...",
    "......KKSSAAAAAAAAASSSSSSSSKK...",
    "......KKSSCCCCCAAAAAAASSSSSKK...",
    "......KKSACCCCCAAAAAAASSSSSKKK..",
    ".....KKKSACCCCCAAAAAAASSSSSSKK..",
    ".....KKSSCCCCCAAAAAAASSSSSSSKK..",
    ".....KKSSWWCCCAAAAAAASSSSSSSKKK.",
    "....KKKSAWWCCCAAAAAAASSSSSSSSKK.",
    "....KKSSACCCCCAAAAAAASSSSSSSSKK.",
    "....KKSSCCCCCAAAAAAASSSSSSSSSKKK",
    "...KKKSSCCWCCAAAAAAASSSSSSSSSSKK",
    "...KKSSWWCCCCAAAAAAASSSSSSSSSSKK",
    "..KKKSCWWCCCAABAAAAASSSSSSSSSKKK",
    ".KKKSSCCCCAAABAAAAASSSSSSSSSSKK.",
    "KKKSSSAAAAAAABAAAAASSSSSSSSSKKK.",
    "KKSSSAAASSSSBAAAASSSSSSSSSSKKK..",
    "KKKKSAAAAASBAAASSSSSSSSSSSKKK...",
    ".KKKKKKKKKKKKSSSSSSSSSSSSSKK....",
    "....KKKKKKKKKSSSSSSSSSSSSKKK....",
    ".....KKKKKKKSSSSSSSSSSSSKKK.....",
    "...........KKKKKKKKKKKKKKK......",
    "...........KKKKKKKKKKKKKK......."
  ] };

  const coat = { x: 17, y: 37, rows: [
    ".........KKKKKKKK................",
    "........KKKKKKKKKKKKKKKK.........",
    ".......KKKVVVVVVKKKKKKKKK........",
    "......KKKVVVVVVVVVVVVVVKK........",
    ".....KKKDDDDDDDDDDDDDDVKKK.......",
    "....KKKVVDDDDDDDDDDDDDDDKKK......",
    "...KKKVUNNDLLLDDDDDDDDDDDKKKKK...",
    "...KKVUUUUDLLLNNNNNNNNDDVKKKKKKK.",
    "..KKKVLLLUUDDLNNNNNNNNNNNVVGGKKKK",
    ".KKKKULLLUUKNUNLLLLLLLNNNNNGGVVKK",
    "KKKKKUUUUUKKUUNNNNNNNNVNNNNGGVVKK",
    "KKKKGGUUUUKKKKKJJJJJKKVNNNNGGVVKK",
    "KKKKKKGGGKKKJJJJJJJJKKVVVNNGGVKKK",
    ".KKKKFIIIKKKKKKKKKKKKKVVVVVVVVKK.",
    ".KKKKFIIIKKKKKKKKKKKKKKKKKVVVVKK.",
    "..KKKFFFKKKKKKKKKKKKKKKKKKKKKKKK.",
    "..KKKKKKKKK..............KKKKKK..",
    "...KKKKKKK......................."
  ] };

  const face = { x: 17, y: 22, rows: [
    "................KKKKKKKKKKK.....",
    "......KKKKKKKKKKKKKKKKKKKKKK....",
    ".....KKKKKKKKKKKKSSSSSSSSSKKK...",
    "....KKKSSSSSSSSSSSSSSSSSSSSKK...",
    "...KKKSSSSSSSSSSAAAAAAAAASSKKK..",
    "..KKKSAAAAAAAAAAAAAAAAAAAASSKK..",
    ".KKKSAAAAAAAACCCAAAAAASAAAASKKK.",
    "KKKAAAACCCCCCCCAAAAASISSSAASSKK.",
    "KKAACCCWWCCCCAASAAASIIIISSSASKKK",
    "KKAACWWCCCCAAASSASSIIIIIKKKKSSKK",
    "KKKACCCCCASAKKKKKIIIIIIKKKKISSKK",
    ".KKACCCCAASIIKKKKKIIIIIKWWKIIKKK",
    ".KKSCCCCASIIIKWWKKIIIIIKWWKIIKK.",
    ".KKSACCAASIIIKWWKKIIIIIKVVKIIKK.",
    ".KKKSAAASSIIIKVVVKIIIIIIUUIIIKK.",
    ".KKFSSSASSIIIIUUUIIIIIIIIPPPIKK.",
    ".KKKFSSSSIIPPPPIIIIIIIIIIPPPKKK.",
    "..KKFFSSSIIPPPPIIIIHHHIIIIIKKK..",
    "..KKKFFFSFIIIIIIIIIIRRIIIIFKK...",
    "...KKKKKFFFIIIIIIIIIIIIIIKKKK...",
    "....KKKKKFFFFIIIIIIIIIIFKKKK....",
    ".......KKKKKFFFFFFFFFKKKKK......",
    "........KKKKKKKKKKKKKKKKK.......",
    "...........KKKKKKKKKKK.........."
  ] };

  const hat = { x: 8, y: 8, rows: [
    "................KKKKKKKK.................",
    "...........KKKKKKKKKKKKKKKK..............",
    "..........KKKKKKKVNUUNNKKKKK.............",
    ".........KKKVVNNNUUUUUUNNVKKK............",
    "........KKKVVNNUUUUUUUUUUNNKKK...........",
    ".......KKKVNNNNNNNNUUUUUUNNVKK...........",
    "......KKKVNNNNKKVNUULLLUUUNNKKK..........",
    "......KKVNNKKKKKVNULLLLUUUNNVKKK.........",
    "......KKKKKKKKKKNULLLLUUUUUNNVKKK........",
    ".......KKKKKKKKGKLLLLLUUUUUUNVVKKK.......",
    "...........KKKKYKLLLLUUUUUUUNNVVKKK......",
    "..........KKKKGYGKKKKUUUUUGGGGGGVKK......",
    "..........KYYYYGGGGGKGYYYYYGGGGGGKKKKK...",
    "......KKKKKKWYYGGGOKGGGGGGGGGGGGGJKKKKKK.",
    "...KKKKKKKKUKGGGGOKGGGGGGNNNNUUUUUNNNKKKK",
    ".KKKKKKVVVJGKGGGGOKNNNNUUUUUUNNNNNNNNNNKK",
    "KKKKVVVVVVJKGGKKKOGKNNNNNNNNNNNNNNNNNNNKK",
    "KKVVVVVVNNNKKKNNNKKKNNNNNNNVVVVVVVVVVVVKK",
    "KKVVNNNUUUUNNNNNNNNVVVVVVVVVVVVKKKKKKKKKK",
    "KKNNUUUNNNNNNVVVVVVVKKKKKKKKKKKKKKKKKKKK.",
    "KKKVNNNNNKKKKKKKKKKKKKKKKKKKKKKK.........",
    ".KKKKKKKKKKKKKKKKKKKK....................",
    "..KKKKKKKK..............................."
  ] };

  const wand = { x: 45, y: 24, rows: [
    "......KKK............",
    ".....KKKKK...........",
    "....KKKYKK...........",
    "...KKKYWKK...........",
    "..KKKYWGKK...........",
    "..KKYYWGKK...........",
    "..KKYWGGKK...........",
    "..KKYYGGKK...........",
    "..KKYYGGKKK..........",
    "..KKYYYGGKKK.....KKK.",
    "..KKYYYGGGKKKKKKKKKKK",
    "..KKOYYGGGGKKKKKKKOKK",
    "..KKKGYYGGGGGGGGGGKKK",
    "...KKOGYYYGGGGGGGOKK.",
    "...KKKOOGYYYGGGOOKKK.",
    "....KKKOOOOGOOOOKKK..",
    ".....KKKKGGGGOKKKK...",
    "......KKKGGGGKKKK....",
    ".......KKJJJJKK......",
    ".KKKKKKKKOJKKKK......",
    "KKKKKKKKKOJKKK.......",
    "KKKKKKKKKKJKK........",
    "KKKFIIIIFKJKK........",
    "KKKFIIIIFKKKK........",
    "KKKFIIIIFKKK.........",
    "KKKFFFFFFKKK.........",
    "KKKKKKKKKKKK.........",
    "KKKKKKKOJKKK.........",
    ".KKKKKKOJKK..........",
    "....KKKOJKK..........",
    "....KKOJJKK..........",
    "....KKOJKKK..........",
    "....KKOJKK...........",
    "...KKKOJKK...........",
    "..KKKGGJKK...........",
    "..KKGGGGKK...........",
    "..KKGGGGKK...........",
    "..KKKGGKKK...........",
    "...KKKKKK............",
    "....KKKK............."
  ] };

  const brooch = { x: 33, y: 44, rows: [
    ".KKK.",
    "KGGGK",
    "KYRRK",
    "KYEGK",
    ".KOK."
  ] };

  const star = { x: 56, y: 25, rows: [
    "...K...",
    "..KGK..",
    ".KKYKK.",
    "KGYWYGK",
    ".KKYKK.",
    "..KGK..",
    "...K..."
  ] };

  const flare = { x: 55, y: 23, rows: [
    ".....K.....",
    "....KGK....",
    "....KYK....",
    "....KYK....",
    ".KKKYWYKKK.",
    "KGYYWWWYYGK",
    ".KKKYWYKKK.",
    "....KYK....",
    "....KYK....",
    "....KGK....",
    ".....K....."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x, y, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const wave = (frame % 32) * Math.PI / 16;
    paint(boots);
    skirt.rows.forEach((row, j) => {
      const drift = Math.round(Math.sin(wave) * 1.35 * j / skirt.rows.length);
      for (let i = 0; i < row.length; i++) {
        const lift = Math.round(Math.sin(wave - (i + drift) * 0.12) * 1.6 * (1 - (i + drift) / row.length));
        dot(skirt.x + i + drift, skirt.y + j + lift - 1, row[i]);
      }
    });
    paint(locks);
    paint(coat);
    paint(face);
    paint(hat, -1);
    paint(brooch);
    paint(wand, 1);
    const t = frame % 32;
    if (t === 2 || t === 3) {
      paint(flare);
    } else {
      paint(star, 1);
      if (t === 1 || t === 4) {
        for (const d of [-1, 1]) {
          dot(star.x + 4 + d, star.y + 3, "W");
          dot(star.x + 4, star.y + 3 + d, "W");
        }
      }
    }
    return canvas;
  };
})();
return witch_16bit;
},
gardener: function(){
const gardener_16bit = (() => {
  // 花屋の庭師　12fps・40コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 73;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", B: "#59587b", A: "#acbfe0", C: "#daeaff",
    W: "#fffefd", M: "#7e1933", E: "#bf1c39", R: "#f43c49",
    P: "#ff8980", H: "#733828", J: "#aa5128", O: "#ca7026",
    T: "#ea9647", G: "#ffbf2f", Y: "#fff28a", I: "#ffdf9e",
    F: "#fff2ce", V: "#154336", L: "#adec55", Q: "#0b5263",
    a: "#202e63", b: "#2a56ae", c: "#258ee8", s: "#f39964",
    t: "#ffdab3"
  };

  const florist = { x: -3, y: -2, rows: [
    "....................KKKKKKKKK....................",
    "................KKKKKKKKKKKKKKKKK................",
    "..............KKKKKKKOOOOOOOKKKKKKK..............",
    "............KKKKKGGGGGGGGGGGOOOOKKKK.............",
    "...........KKKKGGYYYYYYYGGGGGGOOOOKKK............",
    "..........KKKGGYYYYYYYYYYYGGGGGGOOOKKK...........",
    ".........KKKGGYYYYYTTYYYYYYGGGGGGOOOKKK..........",
    "........KKKGGYYYYTTYYYYYYYYYGGGGGGOOOKKK.........",
    "........KKGRRRYTTYYYYYYYYYYYGGGGGGGOOOKKK........",
    ".......KKKPPPRRYYYYYYYYYYYYYGGGGGGGOOOOKKK.......",
    "......KKKPPPYPRRPPPPPPPRRRRRRRRRRRRRRRRRKK.......",
    "....KKKKMRPYYYRRMGGGGGGGGGGGGGGGRRRRRRRRKKKKK....",
    "..KKKKKKMRYYYYYRMYYYYYYYYYYYGGGGGGGGGGGGKKKKKKK..",
    ".KKKKYYYMMRYYYRMMYYYYYYYYYYYYYYYYYYYGGGGGGGGKKKK.",
    "KKKYYYYYYMMRYRMMYYYYYYYYYYYYOOYYYYYYYYGGGGGGGGKKK",
    "KKGGGYYYYYMMMMMYYYYYYYYYYYYYYYOOYYYYGGGGGGGGGGGKK",
    "KKJGGGGGGGGMMMYYYYYYYYYYYYYYGGGGGGGGGGGGGGGGGGJKK",
    "KKKJJGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGJJKKK",
    ".KKKKJJJJGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGJJJJKKKK.",
    "..KKKKKKKJJJJJJJJGGGGGGGGGGGGGGGJJJJJJJJJKKKKKK..",
    "....KKKKOOJJJJJOOJJJJJJJJJJJJJJJOOJJHHHHJKKKK....",
    "......KKOJJJJHJJJOOOOOOOOOOOOOOOJJJKKttHHJKK.....",
    ".....KKKOJJJHHHJJJJJJOOOOOOOJJJJJJKWWKttJJKK.....",
    ".....KKOOJJJHHHHHHJJJJJJJJJJJJJtttKWWKttJJKK.....",
    ".....KKOOOJJHHHHHHtttJJJJJJJttttttKKKKttJKKK.....",
    ".....KKOOOJJHHHHHHttttKKKKKtttttttKQQKtsJKK......",
    ".....KKHOOJJHHHHHHttttKQQQKttttttttKKttJJKK......",
    ".....KKHOOOJJHHHHstttttKKKtttttttttPPPPJHKK......",
    ".....KKHOOOOJJJHHsstPPPPPttttttttttPPPPJHKK......",
    ".....KKKJOOOOJJJJJssPPPPPttttHHHHttttJJHKKK......",
    "......KKHOOOOOJJJJJsstttttttttttttttJJJHKK.......",
    "......KKHJOOOOOOJJJJssstttttttttttsJJJHHKK.......",
    "......KKKHJJJJJJJJJJJJsssstttttssJJJHHHKKK.......",
    ".......KKHHJJJJJJJHHbWJJJsssssHHHHHHHHKKK........",
    ".......KKKHHHJJJHHHbbbbbbbbbbbbbHHHWWWKK.........",
    "........KKKHHHHHHHbbbccccccccbbbbWWWWWKK.........",
    ".........KKKWHHHWbGGGccccccccbGGGaWWWWKK.........",
    "..........KKWWWWWbGGGccccccccbGGGaWWWWKK.........",
    "..........KKWWWWWbGGGccccccccbGGGaWWWWKK.........",
    "..........KKKWWWWbbbbcccccccccccbaWWWaKK.........",
    "...........KKaWWWWacccccccccccccbaWWbaKK.........",
    "...........KKaccccacccccccccccccbaccbaKK.........",
    "...........KKaccccacccccccccccccbaccbaKK.........",
    "...........KKaccccacccccccccccccbaccbaKK.........",
    "...........KKaccccabcccccccccccbbaccbaKK.........",
    "...........KKacccccabbbbbbbbbbbbacccbaKK.........",
    "...........KKabcccccaaaaBBBBaaaacccbbaKK.........",
    "...........KKKabccccccccBBBBccccccbbaKKK.........",
    "..........KKKJOabcccccccBBBBcccccbbaJJKKK........",
    "..........KKHOOOabbbbbbbBBBBbbbbbbaOOJHKK........",
    "..........KKHOOOOaaaaaaaBBBBaaaaaaOOOJHKK........",
    "..........KKHOOOOOOOOOJHBBBBHOOOOOOOOJHKK........",
    "..........KKHOOOOOOOOOJHKKKKHOOOOOOOOJHKK........",
    "..........KKHJOOOOOOOJJHKKKKHJOOOOOOJJHKK........",
    "..........KKKHJJJJJJJJHKKKKKKHJJJJJJJHKKK........",
    "...........KKKHHHHHHHHKKK..KKKHHHHHHHKKK.........",
    "............KKKKKKKKKKKK....KKKKKKKKKKK..........",
    ".............KKKKKKKKKK......KKKKKKKKK..........."
  ] };

  const bouquet = { x: 14, y: 19, rows: [
    ".....................................K..",
    "....................................KVK.",
    "........................KKKKK......KVVK.",
    "......................KKGGGGGK....KVVVK.",
    ".....................KYFFFYYYGK..KVVVVK.",
    "....................KYFFFFFYYYGKKVVVVK..",
    "....................KFFFFFFFYYGGVLLVVK..",
    "................KKKKYYFFFFOYYYYGLLLVVK..",
    "..............KKEEEEYYYFFOOOYYYGOLVVVK..",
    ".........K...KRPPPRRYYYYOOOOOYYGOVVVVK..",
    "........KVK.KRPPPPPROYYYYOOOYYGGOVVVVK..",
    "........KVVKKPPPPPPPRYYYYYOYYYEEEEEVVK..",
    "........KVVVRRPPPPYRROYYYYYYRPPPRRREK...",
    "........KVVVRRRPPYYYRROOGGGRPPPPPRRREK..",
    "........KVVTRRRRYYYYYRROOOOPPPPPPPRREEK.",
    "........KVTIMRRRRYYYRREEMORRPPPPYRRRREK.",
    "........KTIIIRRRRRYRRYYYVVRRRPPYYYRRREMK",
    ".......KTIIIIMRRRRRRYYYYYVRRRRYYYYYRREMK",
    "......KTIIIIIIMMEEEYYYYYYYMRRRRYYYRREEMK",
    "....KKTTRRIIIIIMMMOYYYYYYFFFRRRRYRRREMK.",
    "..KKFFFttRRIIIIIIMOYYYYYFFFFFRRRRRREMMK.",
    ".KFFFFFFFtRIIIIIIIOOYYYFFFFFFFEEEEEMMK..",
    "KFFFFFFFFFtRIIIIIIIOOYsFFFFFFFsMMMMMK...",
    "KFFFFFFFFFtsIIIIIIIIOOsFFFFFFFsMMMKK....",
    "KFFFFFFFFFtsRIIIIIIIIOssFFFFFssKKK......",
    "KsFFFFFFFtssRIIIIITTTTTssFFFssK.........",
    ".KssFFFttssRRRITTTTTTTKKsssssK..........",
    "..KsssssssIIRRTTTTTKKK..KsssK...........",
    "...KKsssTTTTTTTKKKK......KKK............",
    ".....KKKKKTTKKK.........................",
    "..........KK............................"
  ] };

  const sleeve = { x: 4, y: 31, rows: [
    ".....KKKKKK.....",
    "....KCCCCCCK....",
    "...KCWWWWWCCK...",
    "..KCWWWWWWWCCK..",
    ".KCWWWWWWWWWCCK.",
    "KAWWWWWWWWWWWCAK",
    "KAWWWWWWWWWWWCAK",
    "KAWWWWWWccccWCAK",
    "KACWWWWWccccCCAK",
    ".KACWWWWccccCAK.",
    "..KACWWWccccAK..",
    "...KACCCccccK...",
    "....KAAAccccK...",
    ".....KKKKKKK...."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 10, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 40;
    const hug = Math.max(0, Math.sin(t * Math.PI / 20));
    const y = -Math.round(3 * hug);
    paint(florist);
    tilt(bouquet, 24, 41, -0.085 * Math.sin(t * Math.PI / 10), -Math.round(hug), y);
    paint(sleeve, 0, y);
    return canvas;
  };
})();
return gardener_16bit;
},
paladin: function(){
const paladin_16bit = (() => {
  // 聖騎士　12fps・48コマ
  const _S = 72;
  const _N = 48;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = _S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(_S, _S);
  const data = img.data;
  const _PAL = [[0,0,0],[37,23,40],[255,254,253],[232,239,249],[184,200,223],[126,147,181],[77,93,125],[217,152,30],[255,211,84],[255,244,168],[40,104,212],[94,160,255],[230,184,92],[184,130,46],[255,234,158],[255,218,179],[230,165,126],[255,138,128]];
  const K=1,W=2,A=3,B=4,C=5,D=6,G=7,Y=8,y=9,U=10,u=11,H=12,h=13,L=14,F=15,f=16,P=17;
  const grid = new Uint8Array(_S * _S);
  const _L = new Uint8Array(_S * _S);
  const _T = new Uint8Array(_S * _S);

  function clr() { _L.fill(0); }
  function pset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    _L[iy * _S + ix] = c;
  }
  function gset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    grid[iy * _S + ix] = c;
  }
  function rect(x, y, w, h, c) {
    const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(_S, Math.round(x + w)), y1 = Math.min(_S, Math.round(y + h));
    for (let j = y0; j < y1; j++) {
      const r = j * _S;
      for (let i = x0; i < x1; i++) _L[r + i] = c;
    }
  }
  function rbox(x, y, w, h, rad, fn) {
    const x0 = Math.round(x), y0 = Math.round(y), x1 = x0 + Math.round(w) - 1, y1 = y0 + Math.round(h) - 1;
    const r = Math.min(rad, (x1 - x0) / 2, (y1 - y0) / 2);
    for (let j = y0; j <= y1; j++) {
      if (j < 0 || j >= _S) continue;
      for (let i = x0; i <= x1; i++) {
        if (i < 0 || i >= _S) continue;
        const dx = i < x0 + r ? x0 + r - i : (i > x1 - r ? i - (x1 - r) : 0);
        const dy = j < y0 + r ? y0 + r - j : (j > y1 - r ? j - (y1 - r) : 0);
        if (dx * dx + dy * dy <= r * r + 0.35) {
          const c = typeof fn === "function" ? fn((i - x0) / Math.max(1, x1 - x0), (j - y0) / Math.max(1, y1 - y0), i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function ell(cx, cy, rx, ry, fn) {
    const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(_S - 1, Math.ceil(cx + rx + 1));
    const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(_S - 1, Math.ceil(cy + ry + 1));
    for (let j = y0; j <= y1; j++) {
      const ny = (j - cy) / ry;
      for (let i = x0; i <= x1; i++) {
        const nx = (i - cx) / rx;
        const nd = nx * nx + ny * ny;
        if (nd <= 1.0) {
          const c = typeof fn === "function" ? fn(nx, ny, nd, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function cap(x1, y1, x2, y2, rad, fn) {
    const bx = x2 - x1, by = y2 - y1, l2 = bx * bx + by * by;
    const minX = Math.max(0, Math.floor(Math.min(x1, x2) - rad - 1));
    const maxX = Math.min(_S - 1, Math.ceil(Math.max(x1, x2) + rad + 1));
    const minY = Math.max(0, Math.floor(Math.min(y1, y2) - rad - 1));
    const maxY = Math.min(_S - 1, Math.ceil(Math.max(y1, y2) + rad + 1));
    for (let j = minY; j <= maxY; j++) {
      for (let i = minX; i <= maxX; i++) {
        const pu = l2 > 0 ? Math.max(0, Math.min(1, ((i - x1) * bx + (j - y1) * by) / l2)) : 0;
        const px = x1 + bx * pu, py = y1 + by * pu;
        const dx = i - px, dy = j - py, pd = Math.hypot(dx, dy);
        if (pd <= rad) {
          const c = typeof fn === "function" ? fn(pu, pd / Math.max(0.5, rad), dx, dy, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function poly(pts, fn) {
    let minX = _S, maxX = 0, minY = _S, maxY = 0;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    const x0 = Math.max(0, Math.floor(minX)), x1 = Math.min(_S - 1, Math.ceil(maxX));
    const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(_S - 1, Math.ceil(maxY));
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        let inside = false;
        for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
          const xa = pts[a][0], ya = pts[a][1], xb = pts[b][0], yb = pts[b][1];
          if ((ya > j) !== (yb > j) && i < (xb - xa) * (j - ya) / (yb - ya) + xa) inside = !inside;
        }
        if (inside) {
          const c = typeof fn === "function" ? fn((i - minX) / w, (j - minY) / h, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function line(x1, y1, x2, y2, c) {
    let ix1 = Math.round(x1), iy1 = Math.round(y1);
    const ix2 = Math.round(x2), iy2 = Math.round(y2);
    const dx = Math.abs(ix2 - ix1), dy = Math.abs(iy2 - iy1);
    const sx = ix1 < ix2 ? 1 : -1, sy = iy1 < iy2 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      pset(ix1, iy1, c);
      if (ix1 === ix2 && iy1 === iy2) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix1 += sx; }
      if (e2 < dx) { err += dx; iy1 += sy; }
    }
  }
  function stamp(x, y, rows, map, target) {
    const buf = target || _L;
    const ox = Math.round(x), oy = Math.round(y);
    for (let j = 0; j < rows.length; j++) {
      const py = oy + j;
      if (py < 0 || py >= _S) continue;
      const s = rows[j];
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === ".") continue;
        const c = map[ch];
        if (!c) continue;
        const px = ox + i;
        if (px < 0 || px >= _S) continue;
        buf[py * _S + px] = c;
      }
    }
  }
  function commit(outC = K) {
    if (outC) {
      _T.set(_L);
      for (let j = 1; j < _S - 1; j++) {
        const r = j * _S;
        for (let i = 1; i < _S - 1; i++) {
          const idx = r + i;
          if (_L[idx]) continue;
          if (_L[idx - 1] || _L[idx + 1] || _L[idx - _S] || _L[idx + _S]) _T[idx] = outC;
        }
      }
      for (let i = 0; i < _S * _S; i++) if (_T[i]) grid[i] = _T[i];
    } else {
      for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    }
    _L.fill(0);
  }
  function commitRaw() {
    for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    _L.fill(0);
  }
  function commitWave(fn, outC = K) {
    _T.fill(0);
    for (let j = 0; j < _S; j++) {
      for (let i = 0; i < _S; i++) {
        const c = _L[j * _S + i];
        if (!c) continue;
        const off = fn(i, j);
        const nx = i + Math.round(off[0]), ny = j + Math.round(off[1]);
        if (nx >= 0 && ny >= 0 && nx < _S && ny < _S) _T[ny * _S + nx] = c;
      }
    }
    _L.set(_T);
    commit(outC);
  }
  function chibiEyes(cx, cy, blink, iris, irisHi, pupil = K, blush = 0, mouth = 0, angry = 0, happy = 0) {
    const ix = Math.round(cx), iy = Math.round(cy);
    if (blush) {
      for (const [bx, by] of [[ix - 9, iy + 5], [ix - 8, iy + 5], [ix - 7, iy + 5], [ix + 6, iy + 5], [ix + 7, iy + 5]]) {
        gset(bx, by, blush);
      }
    }
    if (blink) {
      for (const ex of [ix - 6, ix - 5, ix - 4, ix - 3, ix + 3, ix + 4, ix + 5]) gset(ex, iy + 2, K);
      gset(ix - 7, iy + 1, K); gset(ix + 6, iy + 1, K);
    } else if (happy) {
      gset(ix - 7, iy + 2, K); gset(ix - 6, iy + 1, K); gset(ix - 5, iy, K); gset(ix - 4, iy + 1, K); gset(ix - 3, iy + 2, K);
      gset(ix + 2, iy + 2, K); gset(ix + 3, iy + 1, K); gset(ix + 4, iy, K); gset(ix + 5, iy + 1, K); gset(ix + 6, iy + 2, K);
    } else {
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 3; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && (dx === 1 || dx === 2)) c = irisHi;
          if (dy === 1 && (dx === 1 || dx === 2)) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix - 6 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix - 7, iy - 1, K);
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 2; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && dx === 1) c = irisHi;
          if (dy === 1 && dx === 1) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix + 3 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix + 6, iy - 1, K);
      if (angry) {
        gset(ix - 7, iy - 3, K); gset(ix - 6, iy - 3, K); gset(ix - 5, iy - 2, K); gset(ix - 4, iy - 2, K); gset(ix - 3, iy - 1, K);
        gset(ix + 2, iy - 1, K); gset(ix + 3, iy - 2, K); gset(ix + 4, iy - 2, K); gset(ix + 5, iy - 3, K);
      }
    }
    if (mouth === 1) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 5, K);
    } else if (mouth === 2) {
      gset(ix - 1, iy + 5, K); gset(ix, iy + 5, K); gset(ix + 1, iy + 5, K);
      gset(ix - 1, iy + 6, blush || K); gset(ix, iy + 6, blush || K); gset(ix + 1, iy + 6, K);
      gset(ix, iy + 7, K);
    } else if (mouth === 3) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 6, K);
    }
  }
  function sparkle(cx, cy, r, c1, c2) {
    const ix = Math.round(cx), iy = Math.round(cy);
    for (let d0 = -r; d0 <= r; d0++) {
      gset(ix + d0, iy, Math.abs(d0) <= 1 ? c1 : c2);
      gset(ix, iy + d0, Math.abs(d0) <= 1 ? c1 : c2);
    }
    if (r >= 2) {
      gset(ix - 1, iy - 1, c2); gset(ix + 1, iy - 1, c2);
      gset(ix - 1, iy + 1, c2); gset(ix + 1, iy + 1, c2);
    }
  }
  function flush() {
    for (let i = 0; i < _S * _S; i++) {
      const c = grid[i];
      const o = i * 4;
      if (!c) {
        data[o] = data[o + 1] = data[o + 2] = data[o + 3] = 0;
      } else {
        const rgb = _PAL[c];
        data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  return function(frame = 0) {
    const t = ((frame % _N) + _N) % _N;
    const ph = t * Math.PI * 2 / _N;
    grid.fill(0);
    _L.fill(0);

    const breath = Math.round(Math.sin(ph) * 0.9);
    const blink = (t >= 20 && t <= 22);
    const cx = 37, hy = 27 + breath;

    // 1. White cape with gold cross emblem billowing to the left!
    poly([
      [cx - 8, 35 + breath], [cx + 7, 35 + breath],
      [cx + 6, 59], [cx - 21, 59], [cx - 22, 46]
    ], (vx, vy) => {
      if (vy > 0.88) return G;
      if (vx > 0.7) return B;
      return vx < 0.3 ? W : A;
    });
    // Crisp gold cross emblem painted onto billowing cape!
    rect(cx - 15, 42, 3, 12, Y);
    rect(cx - 18, 46, 9, 3, Y);
    rect(cx - 15, 42, 1, 12, G);
    commitWave((x, y) => {
      const f = Math.max(0, (y - 35) / 24);
      return [Math.sin(ph - f * 2.2) * f * 2.2 - f * 0.8, 0];
    });

    // 2. Armored silver-white boots & greaves (grounded y=62)
    rbox(cx + 1, 50, 8, 12, 2, (vx, vy) => vx < 0.4 ? B : C);
    rbox(cx + 1, 58, 10, 5, 1, (vx, vy) => vy < 0.4 ? A : C);
    commit();
    rbox(cx - 9, 50, 8, 12, 2, (vx, vy) => vx < 0.4 ? W : (vx > 0.7 ? C : B));
    rbox(cx - 10, 58, 11, 5, 1, (vx, vy) => vy < 0.4 ? W : (vy > 0.7 ? C : B));
    commit();

    // 3. Far gauntleted arm (empty, NO weapon!)
    cap(cx + 9, 38 + breath, cx + 12, 48 + breath, 2.8, B);
    ell(cx + 12, 49 + breath, 2.8, 2.6, C);
    commit();

    // 4. Silver-white chestplate with gold trim & cross
    poly([
      [cx - 10, 35 + breath], [cx + 9, 35 + breath],
      [cx + 8, 51], [cx - 8, 51]
    ], (vx, vy) => {
      if (vy < 0.2) return W;
      if (vy > 0.82) return C;
      return vx < 0.42 ? A : B;
    });
    // Gold cross on chest & belt
    rect(cx - 1, 38 + breath, 3, 9, Y);
    rect(cx - 4, 41 + breath, 9, 2, Y);
    rect(cx - 8, 48, 16, 3, G);
    rect(cx - 1, 47, 4, 4, y);
    commit();

    // 5. Rounded paladin shoulder pauldrons + blue tassel on shoulder!
    ell(cx + 8, 37 + breath, 4.5, 4.0, (nx, ny) => ny < -0.2 ? A : C);
    ell(cx - 9, 37 + breath, 5.0, 4.2, (nx, ny) => ny < -0.3 ? W : (ny > 0.4 ? C : B));
    pset(cx - 9, 36 + breath, Y);
    commit();
    // Blue tassel hanging from chest brooch!
    const tsw = Math.round(Math.sin(ph) * 1.2);
    cap(cx - 4, 40 + breath, cx - 5 + tsw, 47 + breath, 1.3, U);
    pset(cx - 5 + tsw, 48 + breath, u);
    pset(cx - 4 + tsw, 48 + breath, U);
    commit();

    // 6. Near armored arm
    cap(cx - 10, 39 + breath, cx - 12, 49 + breath, 3.0, (pu, pd, dx) => dx < -0.5 ? W : B);
    ell(cx - 12, 50 + breath, 3.0, 2.7, A);
    commit();

    // 7. Cute chibi head (NO helmet!) with short golden hair & blue ribbon-tassel accent!
    ell(cx, hy, 11.4, 9.8, (nx, ny) => ny < -0.4 ? W : (nx > 0.65 || ny > 0.65 ? f : F));
    ell(cx - 11, hy + 1, 2.2, 2.8, F);
    commit();
    chibiEyes(cx + 2, hy + 2, blink, U, u, K, P, 1);
    // Short neat blond hair
    ell(cx - 1, hy - 6.4, 12.2, 6.2, (nx, ny) => ny < -0.35 && nx < 0.25 ? L : (ny < 0.1 ? H : h));
    poly([[cx - 13, hy - 4], [cx - 11, hy + 3], [cx - 7, hy - 4]], h);
    poly([[cx - 7, hy - 6], [cx - 4, hy - 1], [cx - 1, hy - 6]], H);
    poly([[cx - 2, hy - 6], [cx + 2, hy - 1], [cx + 5, hy - 6]], L);
    poly([[cx + 5, hy - 6], [cx + 9, hy - 2], [cx + 12, hy - 5]], h);
    for (let i = -5; i <= 2; i++) pset(cx + i, hy - 8, L);
    // Blue tassel hair-ornament on left ear side!
    ell(cx - 10, hy - 5, 2.2, 2.0, u);
    cap(cx - 11, hy - 3, cx - 14 + tsw, hy + 4, 1.3, U);
    commit();
  
    return flush();
  };
})();
return paladin_16bit;
},
slime: function(){
const slime_16bit = (() => {
  // スライム　12fps・36コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 69;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", B: "#59587b", W: "#fffefd", X: "#48dadf",
    z: "#8affff", a: "#1e3574", b: "#1863bd", c: "#15b2ea",
    d: "#4ee3ff", n: "#92f7ff", p: "#ff99ad"
  };

  const gel = { x: -2, y: -2, rows: [
    "............................KKK.....................",
    "..........................KKKKKK....................",
    ".........................KKKKaKKK...................",
    ".........................KKaaaaKK...................",
    "........................KKKabaaKKK..................",
    "........................KKaabbaaKK..................",
    "........................KKabcbaaKKK.................",
    ".......................KKKabccbaaKK.................",
    ".......................KKaabccbaaKKK................",
    "......................KKKabcdccbaaKK................",
    ".....................KKKaabdddccaaKKK...............",
    "....................KKKaabcdnddcbaaKKK..............",
    "..................KKKKaabcdnnnddcbaaKKK.............",
    "................KKKKKaabbdnnnnddcbbaaKK.............",
    "...............KKKKaaabbcdnnnnnddcbbaKKK............",
    "..............KKKaaaabbcdnnnnnndddcbaaKKK...........",
    "............KKKKaaabbcddnnnnnndddddcbaaKKKK.........",
    "...........KKKKaaabbcdnnnnnnndddddddcbaaKKKK........",
    "..........KKKaaabbcdnnnnnnnddddddddddccaaaKKK.......",
    "........KKKKaabbbdnnnnnnnnddddddddddddccaaaKKK......",
    ".......KKKKaabbcdnnnnnnnddddddddddddddddcaaaKKK.....",
    "......KKKaabbbcnnnnnnddddddddddddddddddddcbaaKKK....",
    ".....KKKaabbcdnnndddddddddddddddddddddddddcbaaKK....",
    "....KKKaabbcnnnnddddddddddddddddddddddddKKKbbaKKK...",
    "....KKaabbcnnnnddddddddKKKdddddddddddddKKWWKbbaKKK..",
    "...KKKabcdnnnnndddddddKKWWKddddddddddddKKWWKcbaaKK..",
    "..KKKabcddnnnnddddddddKKWWKddddddddddddKKKKKdcbaKKK.",
    "..KKabbcdnnnnnddddddddKKKKKddddddddddddKKKKKdcbaaKK.",
    ".KKKabcdnnnnndddddddddKKKKKddddddddddddKKKKKddcbaKK.",
    ".KKabbcdddddddddddddddKKKKKddddddddddddKBBBKddcbaKKK",
    ".KKabcddddddddddddddddKBBBKdddddddddddddKKKdddcbbaKK",
    "KKKabcdddddddddddddddddKKKddddddddddddddddddpppbbaKK",
    "KKabcddddddddddddddpppdddddddKKdddddKKdddddpppppbaKK",
    "KKabccdddddddddddpppppppdddddKKKdddKKKddddddpppbbaKK",
    "KKabccdddddddddddddpppddddddddKKKKKKKdddddddcccbbaKK",
    "KKabbccdddcddddddddddddddddddddKKKKKdddddnnnccbbaaKK",
    "KKaabcccccccddddddddddddddddddddddddddddnnnnncbbaaKK",
    "KKaabcccccccddddddddddddddddddddddddddddcnnncbbbaaKK",
    "KKaabbccccccccddddddddddddddddddddddddddccccbbbbaaKK",
    "KKKabbbccccccccccdddddddddddddddddddccdddXccbbbaaKKK",
    ".KKaabbbbcccXXXXXcccccccccccccccccccXXXdXccbbbaaaKK.",
    ".KKKaabbbbcccXXXXXXXXXXXXXXXXXXXXXXXXXXXcbbbbaaaKKK.",
    "..KKKaaabbbbbccXXzzzzzXXXXXXXXXXXXXXXXbbbbbbaaaKKK..",
    "...KKKaaabbbbbbbbzzzzzzzzzzXXXXXXXXbbbbbbbaaaaKKK...",
    "....KKKKaaaabbbbbbbbbzzzzzzXXXXbbbbbbbbaaaaaKKKK....",
    ".....KKKKKaaaaaabbbbbbbbbbbbaaaaaaaaaaaaaaKKKKK.....",
    ".......KKKKKKKaaaaaaaaaaaaaaaaaaaaaaaaKKKKKKK.......",
    ".........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.........",
    ".............KKKKKKKKKKKKKKKKKKKKKKKKKK............."
  ] };

  const gloss = { x: 5, y: 14, rows: [
    "................WWW.",
    "...............WWWWW",
    "................WWW.",
    "....................",
    "....................",
    ".........WWWW.......",
    ".......WWWWWW.......",
    ".....WWWWWWWW.......",
    "....WWWWWWWW........",
    "....WWWWWWW.........",
    "...WWWWWW...........",
    "....WWWW............",
    "....................",
    "....................",
    ".WW.................",
    "WWWW................",
    ".WW................."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 15, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
    if (sx <= 0 || sy <= 0) return;
    const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
    const x = cx + dx + Math.round((part.x - cx) * sx);
    const y = cy + dy + Math.round((part.y - cy) * sy);
    for (let j = 0; j < h; j++) {
      const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
      for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 36;
    const squeeze = pulse(t, 2, 6, 7, 11);
    const stretchUp = pulse(t, 7, 11, 12, 17);
    const wobble = pulse(t, 13, 17, 18, 22) - .5 * pulse(t, 18, 22, 23, 27);
    const scale = 1 - .14 * squeeze + .10 * stretchUp - .05 * wobble;
    stretch(gel, 24, 45, 1 + (1 - scale) * .59, scale);
    const slip = Math.round(2 * pulse(t, 6, 10, 11, 14) - 2 * pulse(t, 11, 14, 15, 20));
    paint(gloss, Math.round((scale - 1) * 9), Math.round((1 - scale) * 22) + slip);
    return canvas;
  };
})();
return slime_16bit;
},
goblin: function(){
const goblin_16bit = (() => {
  // ゴブリン　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 74;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", W: "#fffefd", j: "#482333", H: "#733828",
    J: "#aa5128", O: "#ca7026", T: "#ea9647", G: "#ffbf2f",
    I: "#ffdf9e", F: "#fff2ce", V: "#1b482c", N: "#3a802e",
    U: "#74b636", L: "#b8e14f"
  };

  const farEar = { x: 32, y: 2, rows: [
    "..................KK.",
    "................KKVVK",
    ".............KKKVVVVK",
    "...........KKVVVVUUVK",
    "........KKKVVVVUUUUK.",
    ".....KKKVVVVVUUUUUVK.",
    "...KKVVVVVVUUUUUUUVK.",
    ".KKVVVVVVUUUUUUNUVVK.",
    "KVVVVVVUUUUUUNNUUVK..",
    "KVVVVUUUUUUUNNNUVVK..",
    "KVVUUUUUUUNNNNUVVK...",
    "KVVUUUUUNNNNNUVVK....",
    "KVVVUUUNNNNNUVVK.....",
    "KVVVUUUUNNNNVVK......",
    ".KVVVUUUUUNVVK.......",
    ".KVVVUUUUVVVK........",
    ".KVVVVUUVVVK.........",
    ".KVVVVUVVVK..........",
    ".KVVVVVVKK...........",
    ".KVVKKKK.............",
    "..KK................."
  ] };

  const feet = { x: 6, y: 32, rows: [
    "......KKKK...........................",
    ".....KKKKKKKK......KKKKKKK...........",
    "....KKKVVKKKKKKK..KKKKKKKKKKKKK......",
    "....KKVVVVVVKKKKKKKKVVVVVKKKKKKK.....",
    "...KKKVNNVVVVVVKKKKKVVVVVVVVVVKKK....",
    "..KKKVVNNNNNVVVVVKKKVVVNNNVVVVVKK....",
    "..KKVVVNNNNNNNVVKKKVVVVVNNNNNNVKKK...",
    ".KKKVVVNNNNNNVVKKKKVVVVVVVNNNNVVKK...",
    ".KKVVVVNNNNNNVVKKKKKKKVVVNNNNNVVKK...",
    ".KKKVVVNNNNNVVKKK.KKKKKVVNNNNVVKKK...",
    "..KKKVVNNNNVVKKK...KKKVVNNNNVVKKKK...",
    "..KKKKVNNNNVVKKK...KKVVNNNNVVKKKKKK..",
    ".KKKNNNNNNNNNNKKK..KKVNNNNNNNNNNNKKK.",
    "KKKNUUUUUUUUUNNKKKKKKNUUUUUUUUUUNNKKK",
    "KKVNUUUUUUUUUNNVKKKKVNUUUUUUUUUUNNVKK",
    "KKKVNNNNIINNIIVKKKKKKVNNNNNNIINNIIKKK",
    ".KKKVVVVIIVVIIKKK..KKKVVVVVVIIVVIIKK.",
    "..KKKKKKKKKKKKKK....KKKKKKKKKKKKKKKK.",
    "...KKKKKKKKKKKK......KKKKKKKKKKKKKK.."
  ] };

  const torso = { x: 0, y: 18, rows: [
    "............KKKKKKKKKKK..........................",
    "...........KKKKKKKKKKKKKKKKKKKKK.................",
    "..........KKKVVVVVVVVVKKKKKKKKKKK................",
    "..........KKVVVVVVVVVVVVVVVVVVVKK................",
    ".........KKKVVNNNNNNNNNNNNNNNVVKKKKKKKK..........",
    ".........KKVVVUUUUUVNNNNNNNNNNVVKKKKKKKK.........",
    "........KKKVVUUUUUUVNNNUUUNNNNNVVVVVVVKKK........",
    ".......KKKVVUUUUUUUVUUUUUUUUUUNNVNNNNVVKKK.......",
    "......KKKVLLUUUUUUUVUUUUUUUUUUUUVNNNNNVVKKK......",
    ".....KKKVLLLUUUUUUUVUUULLLLLLLLUVNNNNNNVVKKK.....",
    "....KKKVLLLUUUUUUUVVUUULLLLLLLLUVNNNNNNNVVKKK....",
    "...KKKVLLLUUUUUUUVVVUUUULLLLLLUUVVNNNNNNNVVKKK...",
    "..KKKVNNNUUUUUUUVVVUUUUULLLLLLUUNVVNNNNNNNNVKKK..",
    ".KKKUUUUUNNUUUUVVVUUUUHOOOHLLUUUNNVVNUUUUUUUNKKK.",
    "KKKUUUUUUUNVUVVVVTTTTHOGGOOHKKKKKVKVVULLLLLUNNKK.",
    "KKUUUUUUUUUNVVVVKKKKKHOHHHOHKKKKKjKKUULLLLLUUNKKK",
    "KKUUUUUUUUUNVVHHHHHJJHHOOOHHJJJHHHKKUULLLLLUUNVKK",
    "KKUUUUUUUUUNVHHHHHHJJJHHHHHJJJHHHHjKUUUUUUUUUNVKK",
    "KKUUUUUUUUUNVHHHHHHJJJJJJJJJJHHHHHHKVUUUUUUUNNVKK",
    "KKUUUUUUUUUNVHHHHHJJJJHHJJJJjjjHHHHjKUUUUUUUNVKKK",
    "KKKUUVUUUVNVHHHHHHJJHjjHHHJHjVVKjjjjKVVVNNNVVVKK.",
    ".KKVUVUUUVNVjjjHHHHHjVjjjHHjjVVKKKKKKKVVVVVVVKKK.",
    ".KKVVVNNNVVVKKKjjHjjKKKKjjjjKKKKKKKKKKKKVVVKKKK..",
    ".KKKVVVVVVVKKKKKKjjKKKKKKKjKKKKK.....KKKKKKKKK...",
    "..KKKKVVVKKKK.KKKKKKK..KKKKKK..........KKKKK.....",
    "...KKKKKKKKK....KKKK.....KKK.....................",
    ".....KKKKK......................................."
  ] };

  const face = { x: 9, y: -2, rows: [
    ".............KKK.....................",
    ".......KKK..KKKKK....................",
    "......KKKKK.KKNKKK..KKKKK............",
    "......KKNKKKKKNNKKKKKKKKKK...........",
    ".....KKKNNKKKNUNNKKKKNNNKK...........",
    ".....KKNUNKKKUUNNNNNUNNKKKKK.........",
    "....KKKNUUNKNUUUNNUUUNNVKKKKK........",
    "....KKNNUUUVUUUUUUUUNNUUNVVKKK.......",
    "...KKKNNUUUNUUUUUUUULLLLUNNVKKK......",
    "...KKNNNUUUUUUUUUULLLLLLLLNNVKKK.....",
    "..KKKNNNUUUUUUNNLLLLLLLLLLLLVVKKKK...",
    "..KKVNNNUUNNNNLLLLLLLLLLLLLLLVKKKKK..",
    ".KKKVNNNNNNNLLLLLLLLUUUUUUUUUUVVVKK..",
    ".KKVNNNNNNVVVLLLLLUUUUUUUUUUUVVVVKK..",
    ".KKVNNNNUUVVVVVLUUUUUUUUUUUVVVVVKKK..",
    ".KKVNNNUUUUUVVVVVUUUUUUUUUVVVVKNVKK..",
    "KKKVNNNUUUUUKKVVVVVUUUNUUUVVWWKNVKKK.",
    "KKVNNNUUUUUUKKKWVVVUUNLNUUKKKKKUVVKK.",
    "KKVNNNUUUUUUKKKKKKUUNNLLLNKKKKKUNVKKK",
    "KKKNNNUUUUUUKKKKKKUNNLLLLLNOOOKUNVVKK",
    ".KKVNNNUUUUUKOOOOKUNNNNNNNNNKKUNNVVKK",
    ".KKKNNNUNNNUUKKKKUUUNNNNNNNUUUUNNVVKK",
    "..KKNNNUUUUUUUUUUUUUNNNNNNUUUUKKKVKKK",
    "..KKKNNNUUUNNUUKFFKUUUUUUUUUKFFKKVKK.",
    "...KKNNNNNUUUUUKKFFFFKKUUUKFFFFNVKKK.",
    "...KKKNNNNNNUUUUUUFFFKKKKKKKFFNVVKK..",
    "....KKVVNNNNNNNNNNFFUUKKKKKNNFVVKKK..",
    "....KKKVVVNNNNNNNNNFNNNNNNNNVVKKKK...",
    ".....KKKKVVVNNNNNNNNNNNNNNVVVKKKK....",
    "......KKKKKVVVVVVVVVVVVVVVVKKKK......",
    "........KKKKKKKKKKKKKKKKKKKKKK.......",
    "..........KKKKKKKKKKKKKKKKKK........."
  ] };

  const ear = { x: -5, y: 1, rows: [
    ".KKK.....................",
    "KKKKKK...................",
    "KKVKKKKK.................",
    "KKVVVKKKKK...............",
    "KKVUVVVKKKKK.............",
    "KKKUUUVVVKKKKK...........",
    ".KKVULUUVVVKKKKK.........",
    ".KKVUULLUUVVVKKKKK.......",
    ".KKVUUNULLUUVVVKKKKKKK...",
    ".KKKUUUNNULLUUVVVKKKKKKK.",
    "..KKVUUNNONULUUUVVVVVKKKK",
    "..KKVUUUNNOONUUUUUUUV....",
    "..KKKVUUNNNOOONUUUUUU....",
    "...KKKVUUNNOOOOONUUUU....",
    "....KKKVUNNNOOOOONNUU....",
    ".....KKVVUNNNOOOONUUU....",
    ".....KKKVVUUNNNONUUUU....",
    "......KKKVVUUUNNUUUUU....",
    ".......KKKKVVUUUUUUUU....",
    "........KKKKKVVUUUUVV....",
    "..........KKKKKVVVVKK....",
    "............KKKKKKKKK....",
    "..............KKKKKK....."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 12, y + 13, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const lift = Math.round(Math.sin(t * Math.PI / 12));
    const twitch = pulse(t, 9, 12, 13, 17) + .55 * pulse(t, 17, 19, 20, 23);
    paint(feet);
    paint(torso, 0, lift);
    tilt(farEar, 36, 16, .22 * pulse(t, 29, 32, 34, 39), lift, lift);
    paint(face, lift, lift);
    tilt(ear, 15, 17, .25 * twitch, lift, lift);
    return canvas;
  };
})();
return goblin_16bit;
},
orc: function(){
const orc_16bit = (() => {
  // オーク　12fps・56コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 73;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", W: "#fffefd",
    j: "#482333", H: "#733828", J: "#aa5128", O: "#af6058",
    T: "#ea9647", G: "#ffbf2f", Y: "#fff28a", I: "#ffdf9e",
    F: "#fff2ce", V: "#223938", N: "#466355", U: "#799865",
    L: "#acca7b", s: "#de9977", t: "#ffdab3"
  };

  const waist = { x: 6, y: 30, rows: [
    "....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK......",
    "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....",
    "...KKDDDDDDDDDDDDDDDDDDDDDDDDDDDDDKK.....",
    "...KKDDDDDDDDDDDDDDDDDDDDDDDDDDDDDKK.....",
    "..KKKHHHHHHHHHHJJJJJJHHHHHHHHHHHHDKKK....",
    "..KKDHHHHHHHHHHJJJJJJJJJJJJJHHHHHDDKK....",
    "..KKDHHHHHHHHHHJJJJJJJJJJJJJHHHHHHDKK....",
    "..KKDHHHHHHHHHHHJJJJJJJJJJJHHHHHHHDKK....",
    "..KKHHHHHHHHHHHHJOOJJJJJJJJHHHHHHHDKK....",
    ".KKKHHHHHHHHHHHHJOOOJJJJJJHHHHHHHHDKKK...",
    ".KKDHHHHHHHHHHHHJJOOJJJJJJHHHHHHHHHDKK...",
    ".KKDDDDDHHHHHHHDDJOOOJJJJHHHHHHHHHHDKK...",
    ".KKDDDDDDDDDDDDDDJJOOJJJJDHHHHHDDDDDKK...",
    ".KKKVUUUUDDDDDDDKJJOOJJJVDDDDDDUUNVKKK...",
    "..KKVNNNNNNNNNVKKKKKJJJJVUNNNNNNNNNNKKK..",
    ".KKKNUUUUUUUUNNKKKKKKKKKVNUUUUUUUUUNNKKK.",
    "KKKNUUUUUUUUUUNNKKKKKKKKNUUUUUUUUUUUNNKKK",
    "KKVNUUUUUUUUUUNNVKK..KKVNUUUUUUUUUUUNNVKK",
    "KKKVNUUUIIIUUIIVKKK..KKKVNUUUUIIIUUIIVKKK",
    ".KKKVNNNIIINNIIKKK....KKKVNNNNIIINNIIKKK.",
    "..KKKVVVIIIVVIIKK......KKKVVVVIIIVVIIKK..",
    "...KKKKKKKKKKKKKK.......KKKKKKKKKKKKKKK..",
    "....KKKKKKKKKKKK.........KKKKKKKKKKKKK..."
  ] };

  const muscle = { x: -3, y: 13, rows: [
    "...........KKKKKKK...KKKKKK...............................",
    "........KKKKKKKKKKKKKKKKKKKKKKKKK.........................",
    ".......KKKKKNNNNNKKKKKVVVVKKKKKKKKKKKKKK.KKKKKKKK.........",
    "......KKKUUUUUUUUUNNVVVVVVVVVVVVKKKKKKKKKKKKKKKKKKK.......",
    ".....KKKUUUUUUUUUUUNNVVNNNNNVVVVVVVVVVVKKKUUUUUNKKKK......",
    "....KKKUVLLLLLLUUUUUNNNNNNNNNNNNNNNNNVVVUULLLUUUUNKKK.....",
    "...KKKVLLVLLLLLLUUUUUNNNNNNNNNNNNNNNNNNULLLLLLLUUUNKKK....",
    "...KKUUVLLVVLLLLUUUUUUNNNNNNNNNNNNNNNNUULLLLLLLUUUUNKKK...",
    "...KKULLVLLLVLLLLUUUUUNNUUUUUUUUUUNNNNULLLLLLLLLUUUNNKK...",
    "..KKKUULLVVLLVLLUUUUUUNNUUUUUUUUUUUUUUUULLLLLLLUUUUNNKK...",
    "..KKVUULLLLVLLLLUUUUUUNNVUUUUUUUUUUUUUUULLLLLLLUUUVVNKKK..",
    "..KKVUUULLLLVLLUUUUUUUNNVUUUUUUUUUUUUVUUUULLLUUVVVVVNVKK..",
    "..KKVUUUUUUUUUUUUUUUUUNNVUUUUUUUUUUUUVUUUUUVVVVVVNNVVVKK..",
    "..KKVVVVVVVVUUUUUUUUUUNNVLLLUUUUUUUUUVUUUVVVVVVNNNNVVVKK..",
    "..KKVNUUUUUUUUUVVVVUUNNNVLLLLLLUUUUUUUNUUVVVNNNNNNNNVKKK..",
    "..KKVNUUUUUUUUNNNNVUNNNVLLLLLLLLLUUUUUVNUVNNNNNNNNNNVKKK..",
    ".KKKNNUUUUUUUUNNNNVNNNNVLLLLLLLLUUUUUUVVNVNNNNUUUUNNVVKK..",
    ".KKVNNUUULLLUNNNNNVNNNVVUUULLLLUUUUUUUUVVNVNNNUUUUNNNVKK..",
    "KKKNNNULLLLLUUNNNNVNNVVUVVVVUUUUUVVVUUUUVVVNNNUUUUUNNVKK..",
    "KKVNNNULLLUUUUNLLNNNVVNNUUUUVVVVVUUUVVVVUVVNNNUNNNNNNVKKK.",
    "KKVNNUUUUUUUUUNLLLLLNNNNNUUUUUUUUUUUUUUUUUVVNUUUUUUUNNVKK.",
    "KKVNNUUUUUUUUUNNLLLLNNNNNNNNNNNNNUUUUUUUUNVVUUUUUUUUUNVKK.",
    "KKVNNUUUUUUUUNNNLLLLNNNNNNNNNNNNNNNNNNNNNNVVUUUUUUUUUNNKK.",
    "KKVNNUUUUUUUUNNNNNNNNVVVVVVVVVVVVVVVVVVVVVVUUUUUUUUUUUNKKK",
    "KKVNNUUUUUUUUNNNNNNNNKKKKKKKKKKKKKKKKKKKKKVUUUUUUUUUUUNVKK",
    "KKVNNNNVNNNUVUNNNNNNNKKKKKKKKKKKKKKKKKKKKKKUUUUUUUUUUUNVKK",
    "KKVVNNNVNNNNVNNNNNNNKKK..................KKVUUUVUUUVUNNVKK",
    "KKKVVNNVNNNNVNNNNNVKKK...................KKVUUUVUUUVUNVKKK",
    ".KKKVVNVNNNNVNNNVVKKK....................KKVVUUVUUUVNVVKK.",
    "..KKKKVVNNNNVNNNVKKK.....................KKKKVVVNNNVVVKKK.",
    "...KKKKVVVVNNNNVVKK.......................KKKKVVVVVVVKKK..",
    ".....KKKKKKVVVVVKKK.........................KKKKVVVKKKK...",
    "......KKKKKKKKKKKK...........................KKKKKKKKK....",
    "..........KKKKKKK..............................KKKKK......"
  ] };

  const belt = { x: 13, y: 32, rows: [
    ".............KKKKKKK........",
    "..KKKKKKKKKKKHOOOOOHKKKKKK..",
    ".KjHHHHHHHHHHYYYYYYYHHHHHjK.",
    "KjOOOjjOOIOOHGHHHHHOHTOjjOjK",
    "KjJJJjjJIIIJHGHHHGGGHTTjjHjK",
    "KjHJJjjJJIJJHGHHHGGGHTJjjHjK",
    "KjjHHjjHHHHHHOHHHHHOHHHjjjjK",
    ".KjjjjjjjjjjHHOOOOOHHjjjjjK.",
    "..KKKKKKKKKKKHHHHHHHKKKKKK..",
    ".............KKKKKKK........"
  ] };

  const head = { x: 4, y: -2, rows: [
    "........................KKKK..................",
    "..................KKK.KKKKKKKKK...............",
    "................KKKKKKKKKDDKKKKK..............",
    "..............KKKKKDKKKDDDDDDDKKKK............",
    "............KKKKKDDDDDDDDDDDDDDKKKK...........",
    "..........KKKKKDDDBDDDDDDDDDDDDDDKKK.....KKKK.",
    ".........KKKKDDDBBDDDDUUUUUUDDDDDDKKKKKKKKKKKK",
    ".KKKK....KKDDDDBDDDDULLLLLLLLLUUUVVKKKKKKKVVKK",
    "KKKKKKKKKKKDDDDDDDUULLLLLLLLLLLLUNVVKKVVVVVVKK",
    "KKVVKKKKKKDDDDDDDUULLLLLLLLLLLLLLUNVVVVVVNNVKK",
    "KKKVVVVVKKDDDDVVVLLLLLLLUUUUUUUUUUUVVVVNNNNVKK",
    ".KKVNNVVVDDDDDVVVVVLLLLLUUUUUUUUUVVVVVNNNNVKKK",
    ".KKKVNNVVVDDDDDLVVVVVVLUUUUUUUUUVVVVKNNNNNVKK.",
    "..KKVNNNVVVVVDDUKKVVVVVVUUUUUUUUVVWWKNNNNVVKK.",
    "..KKKVNNVVVVVDUUKKKWWVVVUUUUUUUUKKKKKNNNNVVKK.",
    "...KKVVNNVVVVVUUKKKKKKUUUUUUUUUUKGGGKNNNVVKKK.",
    "...KKKVVNVVVVVUUKGGGGKUUUUUUUUUUUKKKUNVVKKKK..",
    "....KKKKVVVVVVUUUKKKKUUUUUUUUUUUUUUUUNVKKKK...",
    ".....KKKKVVNNUUUHWUUUUUUUUUUUUUUUUUUUNVFKK....",
    ".......KKKVNNNUUHIWUNUUUUUUUUUUUUUUUUNFFKK....",
    "........KKVVNNNUUHWWNNNUUUUUUUUUUNNNNHFFKK....",
    "........KKKVNNNUUHIWHUUUUUUUUUUUUUUUUFFHKK....",
    ".........KKVVNNNUNHWWIHUUUUUUUUUUUUUFFFHKK....",
    ".........KKKVNNNUUHIWWIIHUUUUUUUUUKHFFFHKK....",
    "..........KKVVNNNNHHWIIIHKKKKUUUKKHFFFHHKK....",
    "..........KKKVNNNNNHIIIHHKKKKKKKKKHHFHHVKK....",
    "...........KKVVNNNNHHIIHUUUUKKKKKUHHHUVKKK....",
    "...........KKKVNNNNNUHHHUUUUUUUUUUUUNVKKK.....",
    "............KKVVVNNNNNNULLLLLLLUUUNNVVKK......",
    "............KKKKVVVNNNNNNNNNNNNNNNNVVKKK......",
    ".............KKKKKVVVNNNNNNNNNNVVVVVKKK.......",
    "...............KKKKKVVVVVVVVVKKKKKKKKK........",
    ".................KKKKKKKKKKKKKKKKKKKK.........",
    "...................KKKKKKKKKKK................"
  ] };

  const snout = { x: 27, y: 13, rows: [
    "...KKKKKKKKK...",
    "..KHOtttttOHK..",
    ".KHOsssssssOHK.",
    "KHOsKsssssKsOHK",
    "KHOKKKsssKKKOHK",
    "KHHOKsssssKOHHK",
    ".KHHOOOOOOOHHK.",
    "..KHHHHHHHHHK..",
    "...KKKKKKKKK..."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 12, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 56;
    const sniff = pulse(t, 10, 13, 16, 21) + pulse(t, 20, 23, 25, 30);
    const up = Math.round(2 * sniff);
    paint(waist);
    paint(muscle, 0, -up);
    paint(belt);
    paint(head, 0, -Math.round(sniff));
    paint(snout, Math.round(sniff), -Math.round(sniff));
    return canvas;
  };
})();
return orc_16bit;
},
skeleton: function(){
const skeleton_16bit = (() => {
  // スケルトン　12fps・36コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 70;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#705864", W: "#fffefd",
    I: "#ffdf9e", F: "#fff4d6", y: "#998473", w: "#dfc6a3"
  };

  const bones = { x: 5, y: 19, rows: [
    "....KKKKKKKKKKKKKKKKKKKKKKKK.........",
    "...KKKKKKKKKKKKKKKKKKKKKKKKKK........",
    "..KKKKKKKKKKKKKKKKKKKKKKKKKKK........",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKKKKK.......",
    "KKKByyyyyyyyyyyyyyyyyyyyyyyBKKK......",
    "KKBFFFFFFFFFFFFFFFFFFFFFFFFFBKK......",
    "KKBywwwwwwwwwwwwwwwwwwwwwwyyBKK......",
    "KKBByyyyyyyyyyyyyyyyyyyyyyyBBKK......",
    "KKKBBBBBBBBBBBBBBBBBBBBBBBBBKKK......",
    ".KKKKFWWWFKKKBBFIIBBKKKKFFFFFKK......",
    "..KKKFFFFWWWWFFFIIBBFFFFFFFFFKK......",
    "...KKKKKKFFFFFFFIIBBFFFFFKKKKKK......",
    "...KKKKKKKKKKBBFIIBBKKKKKKKKKK.......",
    "...KKKFFFFKKKBBFIIBBKKKFFFFKK........",
    "..KKKKFFFFFFFFBFIIBBFFFFFFFKK........",
    ".KKKKKKKKFFFFFBFIIBBFFFFKKKKKK.......",
    ".KKBFFFFBBBBKBBFFFBBBBBBFFFBKK.......",
    ".KKKBFFFFFFFFBBFFBBBFFFFFFBKKK.......",
    "..KKBBFFFFFFFFFBBBFFFFFFFBBKK........",
    "..KKKBBFFFFFFFFFFFFFFFFFBBKKK........",
    "...KKBBBBFFFFFFFFFFFBBBBBFBKK........",
    "..KKKFBBBBBBBBBKKKBBBBBFFFFKKK.......",
    "..KKBFFFBBBBKKKKKKKKKBFFFFFBKK.......",
    "..KKBFFFFFBKKKKK.KKKKBFFFFFBKK.......",
    "..KKBBFFFBBKK......KKBBFFFBBKK.......",
    "..KKKBBBBBKKK......KKKBBBBBBKK.......",
    "..KKFFBBBBKKKKK.....KKFBBBBBKKKKKK...",
    "..KKFFFFBBKKKKKK....KKBFFFBBKKKKKKK..",
    ".KKKyyyyyyyyyyKKK...KKByyyyyyyyyyKKK.",
    "KKKyFFFFFFFFFFyKKK.KKKyFFFFFFFFFFyKKK",
    "KKBywwwwwywwyyyBKK.KKBywwwwwywwyyyBKK",
    "KKKByyyyyyyyyyBKKK.KKKByyyyyyyyyyBKKK",
    ".KKKBBBBByBByBKKK...KKKBBBBByBByBKKK.",
    "..KKKKKKKKKKKKKK.....KKKKKKKKKKKKKK..",
    "...KKKKKKKKKKKK.......KKKKKKKKKKKK..."
  ] };

  const skull = { x: 2, y: -2, rows: [
    "............KKKKKKKKKKKKKKK...........",
    "..........KKKKKKKKKKKKKKKKKKK.........",
    "........KKKKKBBBBBBBBBBBBBKKKKK.......",
    "......KKKKKBBBwwFFFFFFFFFFBBKKKKK.....",
    ".....KKKKBBBFFFFWWWWWWWWWFFFBBKKKK....",
    "....KKKBBBFFFWWWWWWWWWWWFFFFFwBBKKK...",
    "...KKKBBwFFWWWWWWWWWWWWFFFFFFFFwBKK...",
    "...KKBBwFFWWWWWWWWWWWWFFFFFFFFFFwKKK..",
    "..KKKBwFFyWWWWWWWWFFFFFFFFFFFFFFFBKKK.",
    ".KKKBwFFFWyyWFFFFFFFFFFFFFFFFFFFFwBKK.",
    ".KKBwFFFWWWWyFBBBFFFFFFFFFFFFFFFFFBKKK",
    ".KKBwFFWWWWWyBBKKKBFFFFFFFFFFBKKKFwBKK",
    ".KKBwFWWWWWyKKKKKKKKKFFFFFFFBKKKKKFBKK",
    "KKKBwFFFFFByKKKKKKKKKKFFFFFBKKKKKKKBKK",
    "KKBwFFFFFFBKKKKKKKKKKKFFFFFBKKKKKKKBKK",
    "KKBwFFFFFBKKKKKKKKKKKKKFFFBKKKKKKKKKKK",
    "KKBwFFFFFBKKKKKDDDKKKKKFFFBKKKKDKKKKKK",
    "KKBwwFFFFBKKKKDDDDDKKKKFFFBKKKDDDKKKKK",
    "KKKBwwFFFFBKKDDDDDDDKKFFKFFBKDDDDDKBKK",
    ".KKKBwwwFFBKKKDDDDDKKKFFKKFBKKDDDKKBKK",
    "..KKBBwwwFFBKKKDDDKKKFFKKKFFBKKDKKBKKK",
    "..KKKBBBwwwwBBBKKKBFFFFKKKKFFBKKKBBKK.",
    "...KKKBBBwwwwwBBBFFFFFKKFKKFFwwBBBKKK.",
    "....KKKKBBBBBBBwwwFKFFFFKFFFKwBBKKKK..",
    ".....KKKKKKKKKKBBwwKwwwwKwwwKBBKKKK...",
    ".......KKKKKKKKKBBBKBBBBKBBBKBKKK.....",
    "..............KKKKKKKKKKKKKKKKKK......",
    "...............KKKKKKKKKKKKKKKK......."
  ] };

  const jaw = { x: 13, y: 18, rows: [
    ".KK....................",
    "KKKKKKK................",
    "KKBKKKKKKKKKKKKKKKKK...",
    "KKBFKKKKKKKKKKKKKKKKK..",
    ".KKBFFKKKKKKKKKKKKKKKK.",
    ".KKBBFFFKFFFFKFFFKFFFK.",
    ".KKBBFFFKFFFFKFFFKFFBKK",
    "..KKBBFFFFFFFFFFFFFBBKK",
    "...KKBBFFFFFFBBBBBBBKK.",
    "....KKBBBBBBBKKKKKKKK..",
    "......KKKKKKKKKKKKK...."
  ] };

  const arm = { x: -1, y: 20, rows: [
    "......KKKKK.....",
    ".....KKKKKKK....",
    "....KKKFFFKKK...",
    "...KKKFFFFFKKK..",
    "...KKBFFFFFBKK..",
    "...KKBFFFFFBKK..",
    "...KKBBFFBBBKK..",
    "...KKKBFFBBKKK..",
    "...KKBFFFBKKK...",
    "..KKKBFFBBKK....",
    ".KKKFFFFBBKK....",
    "KKKFFFFFBKKK....",
    "KKBFFFFFBKK.....",
    "KKBFFFFFBKK.....",
    "KKBBFFFBBKK.....",
    "KKKBBFFBKKK.....",
    ".KKKBFFFBKKKK...",
    "..KKBBFFFBKKKK..",
    "..KKBBBwwwwwKKK.",
    "..KKKBwFFFwwwKKK",
    "...KKBFFFFFwwBKK",
    "...KKBwFFFwwwBKK",
    "...KKBBwywwyBBKK",
    "...KKKBByBByBKKK",
    "....KKKKyBByKKK.",
    ".....KKKKKKKKK..",
    ".......KKKKKK..."
  ] };

  const far = { x: 30, y: 22, rows: [
    ".KKKKKK.......",
    "KKKKKKKK......",
    "KKBFFBKKK.....",
    "KKBFFFBKK.....",
    "KKBBFFBKKK....",
    "KKBBFFFBKKK...",
    "KKKBBFFFBKKK..",
    ".KKBBBFFFBKK..",
    ".KKKBBBFFFKKK.",
    "..KKKBFFFFFKKK",
    "...KKBFFFFFBKK",
    "...KKBFFFFFBKK",
    "...KKBBBFFBBKK",
    "...KKKBFFFBKKK",
    "...KKKBFFBBKK.",
    "..KKKBFFFBBKK.",
    ".KKKwwwwwBKKK.",
    "KKKwFFFwwwKKK.",
    "KKBFFFFFwwBKK.",
    "KKBwFFFwwwBKK.",
    "KKBBwwywwyBKK.",
    "KKKBBByBByKKK.",
    ".KKKKByBKyKK..",
    "..KKKKKKKKKK..",
    "....KKKKKKK..."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 14, y + 9, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 36;
    const swing = Math.sin(t * Math.PI / 18);
    const open = [0, 1, 2, 2, 1, 0][t % 6];
    tilt(far, 34, 25, swing * .13);
    paint(bones);
    tilt(arm, 7, 25, -.18 * swing);
    paint(skull);
    paint(jaw, 0, t < 18 ? open : 0);
    return canvas;
  };
})();
return skeleton_16bit;
},
mummy: function(){
const mummy_16bit = (() => {
  // ミイラ　12fps・60コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#271821", D: "#403047", B: "#565576", W: "#fffcf5",
    H: "#765059", G: "#ffbd32", Y: "#fff38b", I: "#efd2a0",
    F: "#fff1c8", k: "#685061", y: "#9d7c78", w: "#dec699"
  };

  const feet = { x: -16, y: 8, rows: [
    "....KKKKKKKKKKKKKKKKKKKKKKK.....",
    "...KKKKKKKKKKKKKKKKKKKKKKKKK....",
    "...KKDDDDDDDDDDDDDDDDDDDDDKK....",
    "..KKKDyyyyyDDDDDDDDDDBBBBBKK....",
    "..KKDDwwyyyyyyyyBBBBBBBBBBKK....",
    "..KKDywwwwwwyyyDDBBBBBBBBDKK....",
    ".KKKDwwwwwwwwwyDDByyyBBBBKKK....",
    ".KKDDFFFwwwwwwDDDDyyyyyBBKKKK...",
    ".KKDwwwwFFFFwyDDDDBByyyyyDKKKKK.",
    "KKKDHHHwwwwwwDDDDDDBBByyyBDDKKKK",
    "KKDyyyyHHHHwyDDDDDDBBBBwwwwwBDKK",
    "KKDyyyyyyyyyDDDKKDDDBBBwwwwwBBKK",
    "KKDyyFFFFFFFyyDDKKDDBBBBBBBBBBKK",
    "KKDyyFFFFFFFyyyDKKKDDDDDDDDDDDKK",
    "KKDyyyyyyyyyyyyDKKKKKKKKKKKKKKKK",
    "KKDDDDDDDDDDDDDDKKKKKKKKKKKKKKK.",
    "KKKKKKKKKKKKKKKKKK..............",
    ".KKKKKKKKKKKKKKKK..............."
  ] };

  const backArm = { x: 1, y: -4, rows: [
    "........KKKKKKKKKKKK..",
    "......KKKKKKKKKKKKKKK.",
    "...KKKKKKDDDDDDDDDDKK.",
    ".KKKKKKDDDwwwwBwwwwKKK",
    "KKKKDDDwwwBwwwBwwwwDKK",
    "KKDDDwwwwwBwwwBwwwDDKK",
    "KKKDDDwwwwwBwwBwwwDKKK",
    ".KKDDDDwwwwBwDBDDDDKK.",
    ".KKKDDDDDDDDDDDDDDKKK.",
    "..KKDDDDDDDKKKKKKKKK..",
    "..KKKKKKKKKKKKKKKKK...",
    "...KKKKKKKKK.........."
  ] };

  const rag = { x: -24, y: 2, rows: [
    "...............K...",
    "..............KkK..",
    ".............KwkK..",
    ".............KwkkK.",
    "............KwwkkK.",
    ".K..........KwwkkkK",
    "KkKK.......KwwwkkkK",
    "KwkkKK..KKKkwwkkkK.",
    "KwFwkkKKkkwwwwkkkK.",
    "KkwFFwkkwwwwwwkkK..",
    "KkwwwFFwwwwwwwkkK..",
    "KkkwwwwwwwwwwkkK...",
    ".KkkkwwwwwwkkKK....",
    "..KKkkkwwkkKK......",
    "....KKkkkKK........",
    "......KKK.........."
  ] };

  const chest = { x: -15, y: -6, rows: [
    ".....KKKKKKKKKKKKKKKK...",
    "....KKKKKKKKKKKKKKKKKK..",
    "....KKkkkkkkkkkkkkkkKK..",
    "...KKKkyyykkkkkkkkkkKKK.",
    "...KKkkwwyyyyyyykkkkkKK.",
    "...KKkywwwwwyyyyyyyykKK.",
    "...KKkwwwwwwwwwyyyyykKK.",
    "..KKKkwwwwwwwwwwwyyyyKKK",
    "..KKkyFFwwwwwwwwwyyyykKK",
    "..KKkyFFFFwwwwwwwwyyykKK",
    ".KKKkFFFFFFFkwwwwwyyykKK",
    ".KKkkFFFFFFFkFFwwwyykKKK",
    ".KKkyDDFFFFkFFFFFwyykKK.",
    ".KKkyFFFDDDkFFFFFFFkKKK.",
    "KKKkwFFFFFFkDDFFwwwkKK..",
    "KKkywwwFFFkFFFDDDDwyKKK.",
    "KKkyHHwwwwkFFFwwwyDDkKK.",
    "KKKKkyHHHHwwwyyyyyyyyKK.",
    ".KKKKKkkkyHHHyyyyyyyyKKK",
    "...KKKKKkkkkkkkkkkkkkkKK",
    ".....KKKKKKKKKKkkkkkkkKK",
    ".......KKKKKKKKKKKKKKKKK",
    "..............KKKKKKKKK."
  ] };

  const frontArm = { x: -11, y: -2, rows: [
    "....KKK...................KK..",
    "..KKkkkKKKKKKKK........KKKkkK.",
    ".KkkwFFFFFkkkkkKKKKKKKKkkwwkK.",
    "KkwWWWFHFFFFFkFFFFkkkkyFFwwwwK",
    "KkkWWWFHFFFFFkFFFHFFFFyFwwwwkK",
    ".KkkwwFHFFFFkFFFFHFFFFywwwwwK.",
    ".KkkkwHwwwwwkwwwwwHwwwywwwwK..",
    ".KkkkkHwwwwkwwwwwwHwwwkkkkK...",
    "..KKKkkkkkkkkkkkkkkkkKKKKK....",
    ".....KKKKKKKKKKKKKKKK........."
  ] };

  const head = { x: -16, y: -24, rows: [
    ".......KKKKKKKKKKKKKKKKKK.......",
    "......KKKKKKKKKKKKKKKKKKKK......",
    ".....KKKFFFFFFFFFFFFFFFkKKK.....",
    "....KKKFFFFFFFFFFFFFFFFFFKKKK...",
    "...KKKFFWWWWFFFFFFFFFFFFFFKKKK..",
    "..KKKHHFWWWWWWWWFFFFFFFFFFFFKKK.",
    ".KKKFFFHHHHWWWWWFFFFFFFFFwwwwKK.",
    "KKKwwwwwFFFHHHHFFwwwwwwwwwwwwKKK",
    "KKwwwwwwwwwwwwwHHwwwwwwwwwwwwwKK",
    "KKwyyywwwwwwwwwwwwwwwwwwwwwwwwKK",
    "KKwwwwyyyywwwwwwwwwwwwwwFFFKDkKK",
    "KKwwwwwwwwyyywwwFFFFFKKKKKKKKDKK",
    "KKwwwwwHwwwwwFFFKKKKKKKKKKKKKKKK",
    "KKwwwwwwHwFFFKKKKKKKKKKKKKKKKKKK",
    "KKyFFyyyHDDDKKKKKKKKKKKKKKKIIDKK",
    "KKyyFWWWWyyyDKKKKKKKKKKKIIIIIkKK",
    "KKkyyWWWWFFFyyyyyKKKKFIIIIIIIkKK",
    "KKKkyyFFFFFFFFFFFyyIIIIIIIIIIKKK",
    ".KKKkyyFFFFFIIIIIIIIIIIIIHHFKKK.",
    "..KKKkIIIIIIIIIwwwwwwHHHHkkKKK..",
    "...KKKkIwwwwwwwIIHHHHIIykkKKK...",
    "....KKKkyIIIIIIHHIIIIyykkKKK....",
    ".....KKKkkkkkkkkkkkkkkkkKKK.....",
    "......KKKKKKKKKKKKKKKKKKKK......",
    ".......KKKKKKKKKKKKKKKKKK......."
  ] };

  const eyes = { x: -2, y: -13, rows: [
    "...........GG.",
    ".GGG......GYYG",
    "GYYYG.....GYYG",
    "GYYYG......GG.",
    "GYYYG.........",
    ".GGG.........."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 32, y + 31, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    function sample(x, y) {
      const i = Math.round(c * x + s * y + cx - part.x);
      const j = Math.round(c * y - s * x + cy - part.y);
      return i >= 0 && i < w && j >= 0 && j < h ? part.rows[j][i] : ".";
    }
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const color = sample(x, y);
        if (color === ".") continue;
        if (color === "K") {
          const across = (sample(x - 1, y) !== ".") + (sample(x + 1, y) !== ".");
          const along = (sample(x, y - 1) !== ".") + (sample(x, y + 1) !== ".");
          if (across + along < 2) continue;
        }
        dot(cx + x + dx, cy + y + dy, color);
      }
    }
  }

  function bend(part, shift, dy = 0) {
    part.rows.forEach((row, j) => {
      const dx = Math.round(shift(j, part.y + j));
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 60;
    const lean = pulse(t, 3, 21, 30, 51);
    const shift = (_, y) => Math.max(0, 12 - y) * lean * .22;
    paint(feet);
    bend(rag, (_, y) => Math.sin(t * Math.PI / 15 - y * .19) * Math.max(0, y - 4) * .23 + 2 * lean);
    paint(backArm, Math.round(3 * lean), Math.round(2 * lean));
    bend(chest, shift);
    const x = Math.round(4 * lean), y = Math.round(2 * lean);
    paint(head, x, y);
    paint(eyes, x, y);
    tilt(frontArm, -6, 3, -.13 * lean, Math.round(2 * lean), 1);
    return canvas;
  };
})();
return mummy_16bit;
},
snake: function(){
const snake_16bit = (() => {
  // ヘビ　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 71;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", W: "#fffefd", M: "#7e1933", E: "#bf1c39",
    R: "#f43c49", H: "#733828", O: "#ca7026", T: "#ea9647",
    Y: "#effa91", I: "#ffdf9e", F: "#fff2ce", V: "#16482e",
    N: "#23893c", U: "#6ac13d", L: "#bde84c", p: "#ff90b5"
  };

  const coils = { x: -2, y: 16, rows: [
    "..KKK..............................................",
    ".KKKKK.............................................",
    ".KKVKKK............................................",
    ".KKVVKKK...........................................",
    ".KKVVVKKK..........................................",
    ".KKVNVVKK..........KKKKKKK.........................",
    "KKKVNNVKKKKK...KKKKKKKKKKKKKKKK....................",
    "KKVVNNNVKKKKKKKKKKKKVVVVVKKKKKKKKK.................",
    "KKVNNNNVVVVKKKKKVVVVVVVVVVVVVVKKKKK................",
    "KKVNNNNNVVVVVVVNNNNNUUUUNNVVVVVVVKKK...............",
    "KKVNNNNNNNNNNNNNNNULLLLLLLLUUNNNVVKKK..............",
    "KKVVNUUUUNNNNNNUULLLLLLLLLLLUUUUNVVKKK.............",
    "KKKVNNUUUUUUUUUULLLLLLLLLLLLLUUUUNVVKKK............",
    ".KKVVNUUUUUUUULLLLVVVVVVVVLLLLUUUUNVVKKKK..........",
    ".KKKVNNUUUUUUVVVVNNNNNNNNNVVVVVVVVUNVVKKKKKK.......",
    "..KKVVNNUUVVNNNNNNNNNNNNNNNNNNNNNVVVNVVVKKKKKK.....",
    "..KKKVNNUVVNNNNNNNNNNNNNNNNNNNNNNNVVVVVVVVVKKKK....",
    "...KKVVNNVNNNNNNNNNNNNNNNNNNNNNNNNNNVVVVVNVVVKKK...",
    "...KKVVNVNNNNNNNNNNNNNNNNNNNNVVVVVVNNVVVVVVNVVKK...",
    "..KKKVNNNNNNNNNNNNNNNNVVVVUUUUUUUUUUVVVVVVVVNVKKK..",
    "..KKVVNVVVVVVVVVVVVUUUUUUUUUULLLLLUUUUUUUUUVVVVKKK.",
    "..KKVNNNNVVVVVVUUUUUUUULLYYYLLLLLLLLLUUUUUUUVNVVKK.",
    "..KKVNNNNNNVUUUUUUULLYYYYYYYLLLLLLLLLLLUUUUUUVNVKKK",
    "..KKVNNNNNNNNUUULLYYYYYYYYLLLLLLLLLLLLUUUUUNUUNVVKK",
    "..KKVNNNNNNNNVUUULYYYYLLLUUUUUULLLLLNNNUUUNNNUUNVKK",
    "..KKVNNNNNNNNNUUUUULLLUUUUUUUUUUUUUNNNNNUUUNUUVVKKK",
    "..KKVNNNNNNNNNVUUUUUUUUUUUUUUUUUUUNNNNNNNUUUUVNVKK.",
    "..KKVVNNNNNNNIIVUUUUUUUUUUUUUUUUUUUNNNNNUUUUVNVVKK.",
    "..KKKVVNNNNNNNIIIVUUUUUUUUUUUUUUUUUUNNNUUVIINNVKKK.",
    "...KKKVVNNNNNNNNIIIVVVUUUUUUUUUUUUUUUVIIIIINNVVKK..",
    "....KKKKVVNNNNNNNIIIIIIIIIIIIIIIIIIIIIIIINNVVKKKK..",
    ".....KKKKVVVVVNNNNIIIIIIIIIIIIIIIIIIIIINVVVKKKKK...",
    ".......KKKKKVVVVVVNNIIIIIIIIIINNNNNNNVVVVKKKKK.....",
    "........KKKKKKKKKKVVVVVVVVVVVVVVVVVVVVVKKKKK.......",
    "...........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.........",
    ".................KKKKKKKKKKKKKKKKKKKKKKK..........."
  ] };

  const neck = { x: 3, y: 8, rows: [
    ".......................K.........",
    ".....................KKVK........",
    "...................KKVVVVK.......",
    ".................KKVVVNNVVK......",
    "...............KKVVVNNNNNVVKK....",
    "..............KVVNNNNNNUNNVVVK...",
    ".............KVNNNNNNUUUNNNNVVK..",
    ".............KVVNNNUUUUUNNNNNVVK.",
    "..............KVNUUUUUUUNNNNNNVVK",
    "..............KVVNUUUUUUUNNNTTTVK",
    "...............KVNUUUUUUTTTIIITVK",
    "...............KVVNUUTTIIIIIIITVK",
    "...............KVVNUUTTIIIIIIITVK",
    "................KVVNUTTTIIIIIITVK",
    "................KVVNUUTTIIIIIITK.",
    "................KVVNNUTTIIIIIIVK.",
    "................KVVNNNTOOOOOOOVK.",
    "................KVVNNNTTTIIIITVK.",
    ".................KVNNNUTTIIIITVK.",
    ".................KVVNUUTTIIIITVK.",
    "...........KKKKKKKVVUUUTIIIIITK..",
    ".........KKVVVVVVVVVUUTOOOIITVK..",
    "......KKKVVVNNNNNNNNUTTIIIOOOK...",
    "....KKVVNUUUUUUUUUUUUTTIIIITVK...",
    "...KVVNULLLLLLLLUUUUTTIIIIIVK....",
    "..KVVNULLLLLLLLUUUUTOOIIIITVK....",
    "..KNULLLLLLLLLUUUUTIIIOOOTVK.....",
    ".KNULLLLLLLUUUUUTTIIIIITTVK......",
    "KVNUUUUUUUUUUUUTTIIIITTVKK.......",
    "KVVUUUUUUUUUUUTTTTTTTVVK.........",
    ".KVUUUNNNNNNNVVVVVVVVKK..........",
    ".KVNNNNVVVVVVVVKKKKKK............",
    ".KVVNNVVVVKKKKK..................",
    "..KVNVVVVVK......................",
    "..KVVVVVVK.......................",
    "...KKVVVVK.......................",
    ".....KKVVK.......................",
    ".......KK........................"
  ] };

  const face = { x: 12, y: -2, rows: [
    ".............KKKKKKKK..................",
    "........KKKKKKKKKKKKKKKK...............",
    ".......KKKKKKKVVVVVVKKKKKKK............",
    ".....KKKKVVVVVVVNNNNNNVKKKKKK..........",
    "....KKKKVVNNNULLLLLUUUUNVVKKKKK........",
    "...KKKVVNNNULLYYYYLLLLLLUNVVKKKK.......",
    "..KKKVNNNUYYYYYYYYLLLLLLLLUNVVKKKK.....",
    "..KKVNNULLYYYYYLLLLLLLLLLLLLUVVKKKK....",
    ".KKKVNUULLLLLLLLLLLLLUUUULLLLUVVVKKK...",
    ".KKVNNULLLLUUULLKKKKKUUUUUUUUUUNVVKKK..",
    ".KKVNUULLLUUUUUKKKKWWKUUUUUUUUUUNVVKK..",
    "KKKVNULLUUUUUUUKKKKWWKUUUUUUUUUUUNVKKK.",
    "KKVNUULUUUUUUUUKKKKKKKUUUUUUUUUUUUNVKK.",
    "KKVNUUUUUUUUUUUKKKKKKKUUUUUUUUVVUUUVKKK",
    "KKVVNUUUUUUUUUUKKKKKKKUUUUUUUUVVUUUVVKK",
    "KKVVNNUUUUUUUUUKKKKKKKUUUUUUUUUUUUUNVKK",
    "KKKVVNUUUUpppUUKHHHHHKUUUUUUUUUUUUUNVKK",
    ".KKVVVNUpppppppUKKKKKUUUUUUUUUUUUUVVVKK",
    ".KKVVVVNUUpppIUUUUUUUUVVVUUUUUVVVVIIKKK",
    ".KKKVVVNNNUUUIIIIIUUUUUUUVVVVVIIIIIVKK.",
    "..KKKVVVNNNNNUIIFFFFIIIIIIIIFFFFFIIVKK.",
    "...KKKKVVVNNNNNIIFFFFFFFFFFFFFFFIIVKKK.",
    "....KKKKKVVVNNNNNIIFFFFFFFFFFFIINVKKK..",
    "......KKKKKVVVVNNNIIIIIIIIIIIINNKKKK...",
    "........KKKKKVVVVVVVVVVVVVVVVVVKKKK....",
    "..........KKKKKKKKKKKKKKKKKKKKKKK......",
    "............KKKKKKKKKKKKKKKKKKKK......."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 8, y + 11, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function bend(part, shift, dy = 0) {
    part.rows.forEach((row, j) => {
      const dx = Math.round(shift(j, part.y + j));
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function stroke(x, y, endX, endY, width, color) {
    const length = Math.max(Math.abs(endX - x), Math.abs(endY - y), 1);
    const offset = Math.floor(width / 2);
    for (let j = 0; j <= length; j++) {
      const u = Math.round(x + (endX - x) * j / length) - offset;
      const v = Math.round(y + (endY - y) * j / length) - offset;
      for (let a = 0; a < width; a++) {
        for (let b = 0; b < width; b++) dot(u + a, v + b, color);
      }
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const sway = Math.round(1.5 * Math.sin(t * Math.PI / 24));
    const taste = pulse(t, 6, 10, 12, 16) + pulse(t, 15, 18, 20, 24);
    paint(coils);
    bend(neck, (j,y) => sway * Math.max(0, 35 - y) / 20);
    paint(face, sway);
    if (taste > 0) {
      const x = 46 + sway + Math.round(6 * taste);
      stroke(46 + sway, 17, x, 18, 2, "M");
      stroke(46 + sway, 17, x, 18, 1, "R");
      if (taste > .55) {
        stroke(x, 18, x + 3, 16, 1, "E");
        stroke(x, 18, x + 3, 20, 1, "E");
      }
    }
    return canvas;
  };
})();
return snake_16bit;
},
zombie: function(){
const zombie_16bit = (() => {
  // ゾンビ　12fps・64コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 74;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", S: "#8893b6",
    W: "#fffefd", H: "#733828", J: "#aa5128", F: "#fff2ce",
    V: "#193b41", Q: "#24575b", Z: "#469687", X: "#77c9a8",
    f: "#49266a", g: "#7241b1", h: "#9c6cfa"
  };

  const legs = { x: 2, y: 29, rows: [
    "......KKKKKKKKKKKKKKKKKKKKK............",
    ".....KKKKKKKKKKKKKKKKKKKKKKK...........",
    ".....KKDDDDDDDDDDDDDDDDDDDKK...........",
    "....KKKDDDDDDDDDDDDDDDDDDDKK...........",
    "....KKDDDDDDDDDDDDDDDDDDDDKK...........",
    "....KKDDBBBBBBBBBBBBBBBDDDKK...........",
    "....KKDDBBBBBBBBBBBBBBBDDDKK...........",
    "...KKKDDBBBBBBBBBBBBBBBBDDKKK..........",
    "...KKDDDBBBBBBBBBBBBBBBBDDDKK..........",
    "...KKDDDBBBBBBBBBDDBBBBBBDDKK..........",
    "..KKKDDDBBBBBDDDDDDDBBBBBDDKK..........",
    "..KKDDVZZZVBDDDDDDDDBBBBBBDKK..........",
    "..KKDDVZZZVDKDDDDKDDDVZZZVDKK..........",
    "..KKKKVZZZVDKKKDKKDDDVZZZVDKK..........",
    "...KKKVZZZVKKKKKKKKDDVZZZZVKK..........",
    "...KKVZZZZVKKKKKKKKDDVZZZZVKKKKKKKKK...",
    "..KKKVZZZZVKKKKK.KKKKVVZZZVKKKKKKKKKK..",
    ".KKKDDDDDDDDDDKKK.KKKVVZDDDDDDDDDDDKKK.",
    "KKKDJJJJBBBBBJDKKK.KKKVDHHHHHHHHHHDDKKK",
    "KKKHHHHHHHHHHHDKKK..KKKHHHHHHHHHHHHDKKK",
    "KKKDHHHHHHHHHDDKKK..KKKDHHHHHHHHHHDDKKK",
    "KKKKDDDDDDDDDDKKKK..KKVKDDDDDDDDDDDKKKK",
    ".KKKKKKKKKKKKKKKK...KKKVKKKKKKKKKKKKKK.",
    "..KKKKKKKKKKKKKK.....KKVVVVVKKKKKKKKK..",
    "...KKKKKKKKKKKK......KKKKKKKKKKKKKKK...",
    "......................KKKKKKK.........."
  ] };

  const shirt = { x: 3, y: 18, rows: [
    "................KKKKKKKKKKK....",
    ".......KKKKKKKKKKKKKKKKKKKKK...",
    "......KKKKKKKKKKKfffffffffKKK..",
    "......KKffffDDDDDDDDDDDDDffKKK.",
    ".....KKKfgggDDDDDDDDDDDDffffKK.",
    ".....KKffggggDDDDDDDDDDDggffKKK",
    "....KKKfgghhhDDDDDDDDDDgggggfKK",
    "....KKffgghhhDDDDDDDDDDgggggfKK",
    "...KKKfgghhhhDDDDDDDDDgggggfKKK",
    "...KKffgghhhhhDDDDDDDDgggggfKK.",
    "..KKKffgghhhhhDDDhDDDgggggffKK.",
    "..KKffggghhhhhDhhhDDDgggggffKK.",
    "..KKffgghhhhhhhhhhhDggggggfKKK.",
    ".KKKffgghhhhhhhhhhhhhggggffKK..",
    ".KKffggggghhhhhhhhhhhhgggffKK..",
    ".KKffggggggghhhhhhggggggfffKK..",
    ".KKfggggggggggggggggggZZffKKK..",
    "KKKfgffgggggfgggggggfgZZgfKK...",
    "KKffffggggffffggggggfffggfKKK..",
    "KKffKKgggffKffffgggfKffffgfKK..",
    "KKKKKfgffKKKKKfffgffKKKffffKK..",
    ".KKKKfffKKKKKKKffffKKKKKKffKK..",
    "...KKfKKKK...KKKKfKKK.KKKKKKK..",
    "...KKKKKK.....KKKKKK....KKKK...",
    "....KKK.........KKK............"
  ] };

  const back = { x: 26, y: 21, rows: [
    "......KKKKK.........KKK....",
    ".KKKKKgggggKKKKKKKKKZZZK...",
    "KgggggggggZZZZZZZVVZZZZZK..",
    "KgggggggggZZZZZZZZZZZZZZZK.",
    "KgggggggggZZZZZZZVZZZZZZZVK",
    "KgggggggggVVVVVZZVZZZZZZZVK",
    ".KggggggggVVVVVVVVVZZZVVVVK",
    ".KggggggggKKKKKVVVVZZZVVVK.",
    ".KgggggKKK.....KKKKZZVVVVK.",
    ".KggKKK...........KZZVVVVK.",
    "..KK..............KZZKKVVK.",
    "...................KK.KVVK.",
    ".......................KK.."
  ] };

  const head = { x: 3, y: -2, rows: [
    "................KKKK......KKKK..........",
    "...............KKKKKKKK.KKKKKKK.........",
    ".............KKKKDDKKKKKKKKDDKKK........",
    ".....KKKKKKKKKKKDDDDDDKKKDDDDDKKK.......",
    "....KKKKKKKKKKVDDDBBDDDDDDDDBDDKKK......",
    "....KKDDDDKKVVDDDDBBBBDDDDDBBBDKKKKK....",
    "....KKDDDBBBDDDDDDDBBBBBDDBBBBBDDKKKKK..",
    "....KKKDDDBBBBBBBDDBBBBBBBBBBBBBDDDKKKK.",
    ".KKKKKKDDDDBBBSSSSSBBBBBBBBBBBBBBDDDDKK.",
    "KKKKKKKKDDDDBBBBBBBBDBBBBDDDDDDDDDDDDKK.",
    "KKDDDDDDBBBBBBBBBBDDDDBBDDDDDDDDDDDDDKK.",
    "KKKDDDBBBBBDDBBBDDVVVDBDDDDDDDDDDDDDDKK.",
    ".KKKDDDDDDDDBBDDVVFFFVVDDDDDXXDDDDDDDKK.",
    "..KKDDDDDDDDDDDVVFWFFFVVXXXXXXXDDDXZDKK.",
    "..KKKDDDDDDDDDQVFWWWFFFVQXXXXXXVVVXXVKK.",
    "...KKKDDDDDZDDVFWWWWWFFFVXXXXXVFFFVXVKKK",
    "...KKKZZDDZZDQVFFWWWFFFFVQXXXVFFFFFVVVKK",
    "...KKZZZQQQZZQVFFFWFFFFFVQXXVFFFFFFFVVKK",
    "...KKZZQQQQQZQQVFFFFFFFVQQXXVFFFFFFFVVKK",
    "...KKZZZQQQZZZQVVFFFFFVVQXXXVFFFFFFFVVKK",
    "...KKKZZZQZZZQQQVVFFFVVQQXXXXVFFFFFVVKKK",
    "....KKKZZZZZZZQQQQVVVQQQXXXXXXVFFFVZVKK.",
    ".....KKKZZZZZZQQQQQQQXXXXXXXXXXVVVZVKKK.",
    "......KKKKKVVZZZZQZZZXXKFFKXXXXXZZVVKK..",
    ".......KKKKKVVVZQZZZZZZKFFKKKKXZZZVKKK..",
    "..........KKKKVVVZZZZZZKKKKKKKKKZVVKK...",
    "...........KKKKKVVVZZZZZZKKKWWKKVVKKK...",
    ".............KKKKKKVVVVZZZZZWWKKVKKK....",
    "...............KKKKKKKKVVVVZZZVVKKK.....",
    "..................KKKKKKKKKVVVKKKK......",
    "......................KKKKKKKKKKK.......",
    "..........................KKKKK........."
  ] };

  const arm = { x: 6, y: 19, rows: [
    ".....KKK..................................",
    "....KKKKKK................................",
    "....KKfKKKKK..............................",
    "...KKKfgfKKKKK............................",
    "...KKfggggfKKKKKKK........................",
    "..KKKfhhggggfKKKKKKKK.....................",
    "..KKfghhhhggggfffKKKKKKKKKK...............",
    ".KKKggghhhhhggggVVVVKKKKKKKKKKKK..........",
    ".KKfggggghhhggggVXXXXVVVVVKKKKKKKKKK......",
    "KKKffggggggggggfVXXXXXXXXXXVVVVKKKKKKK....",
    "KKfffggggggggggfVZZZXXXXXXXXXXZVVVVKKKK...",
    "KKKffgggggggggfVZZZZZZZZZZXXXXZZZZZVVKKK..",
    ".KKKfffggggggffVZZZZZZZZZZZZZZZZZZZZZVKKK.",
    "..KKKffffggfKKfVVVVVVVVVVVVVVZZZZZZZZZVKK.",
    "...KKKKfffffKKKKKKKKKKKKKKKKVVZZZZZZZZVKKK",
    "....KKKKKffKKKKKKKKKKKKKKKKKVVZVZZVZZZZVKK",
    "......KKKKKKK.............KKVVVKZZKVZZZKKK",
    "........KKKK..............KKKVVKZZVKVZVKK.",
    "...........................KKVVKZZVKKVKKK.",
    "...........................KKKKKKVVKKKKK..",
    "............................KKKKKVVKKKK...",
    "...............................KKKKKK.....",
    "................................KKKK......"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 10, y + 12, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 64;
    const s = t * Math.PI / 32;
    paint(legs);
    tilt(back, 27, 26, .11 * Math.sin(s - 1.2), 0, 3);
    paint(shirt);
    tilt(head, 21, 22, .11 * Math.sin(s), Math.round(Math.sin(s)), Math.round(Math.cos(s)));
    tilt(arm, 13, 26, .13 * Math.sin(s + 1.5));
    return canvas;
  };
})();
return zombie_16bit;
},
lamp_djinn: function(){
const lamp_djinn_16bit = (() => {
  const S = 76, OX = 2, OY = 4;
  const PAL = {
    K: "#251728", m: "#8a4a14", n: "#c57c1c", o: "#f0ac2c", p: "#ffd95c", q: "#fff6b8",
    a: "#1f3f9c", b: "#2f6cd0", c: "#48a0ee", d: "#7cd0fc", e: "#c8f2ff",
    W: "#ffffff", h: "#2a1c4c", r: "#e0405c", s: "#ff9ab0"
  };
  function scene(f, T) {
    const b = Math.round(1.4 * Math.sin(T * 2));
    // 煙の尾
    part(() => {
      const p0 = [58, 49], p1 = [68, 32], p2 = [33, 50], p3 = [35, 36 + b];
      let prev = p0;
      for (let k = 1; k <= 18; k++) {
        const t = k / 18, p = bez(p0, p1, p2, p3, t);
        const w = Math.sin(t * 8 - T * 3) * 2.2 * Math.sin(t * Math.PI);
        const x = p[0] + w, y = p[1] + w * 0.4;
        seg(prev[0], prev[1], x, y, 0.8 + 6.4 * (t - 1 / 18), 0.8 + 6.4 * t, t < 0.35 ? "d" : "c");
        prev = [x, y];
      }
      for (let k = 4; k <= 16; k++) {
        const t = k / 18, p = bez(p0, p1, p2, p3, t);
        const w = Math.sin(t * 8 - T * 3) * 2.2 * Math.sin(t * Math.PI);
        put(p[0] + w - 2 * t, p[1] + w * 0.4 - 2 * t, "d", "c");
        put(p[0] + w + 3 * t, p[1] + w * 0.4 + 3 * t, "b", "cd");
      }
    });
    // 胴
    part(() => {
      poly([[22, 23 + b], [46, 23 + b], [42, 33 + b], [40, 39 + b], [30, 39 + b], [26, 33 + b]], "c");
      ell(29, 27 + b, 7, 6, "bccde");
      ell(39, 27 + b, 7, 6, "abccd");
    });
    rect(28, 37 + b, 13, 3, "o", "bcd"); rect(33, 37 + b, 3, 3, "r");
    // 腕組み
    part(() => {
      seg(22, 26 + b, 21, 33 + b, 3.8, 3.2, "c");
      seg(46, 26 + b, 47, 33 + b, 3.8, 3.2, "b");
    });
    part(() => {
      seg(46, 33 + b, 30, 30 + b, 3, 2.8, "c");
      ell(29, 30 + b, 3, 3, "cde");
      rect(39, 29 + b, 3, 7, "p", "abcde");
    });
    part(() => {
      seg(21, 33 + b, 37, 34 + b, 3.2, 2.8, "d");
      ell(39, 34 + b, 3, 3, "cde");
      rect(24, 29 + b, 3, 8, "p", "abcde");
    });
    // 頭
    part(() => {
      seg(34, 7 + b, 39, 4 + b, 2.4, 1.2, "h");
      ell(34, 8 + b, 3, 3, "h");
      rect(31, 9 + b, 6, 2, "p");
      poly([[25, 14 + b], [19, 11 + b], [26, 20 + b]], "c");
      poly([[43, 14 + b], [49, 11 + b], [42, 20 + b]], "b");
    });
    part(() => { ell(34, 16.5 + b, 9, 8, "bccdde"); });
    const wink = f >= 30 && f <= 35;
    line(28, 12 + b, 31, 13 + b, "h"); line(40, 12 + b, 37, 13 + b, "h");
    rect(29, 15 + b, 2, 3, "h"); put(29, 15 + b, "W");
    if (wink) { line(37, 17 + b, 38, 16 + b, "h"); line(38, 16 + b, 40, 17 + b, "h"); }
    else { rect(38, 15 + b, 2, 3, "h"); put(38, 15 + b, "W"); }
    poly([[30, 20 + b], [39, 20 + b], [37, 23 + b], [32, 23 + b]], "h");
    line(31, 20 + b, 38, 20 + b, "W"); line(33, 22 + b, 35, 22 + b, "r");
    put(27, 19 + b, "s"); put(28, 19 + b, "s"); put(40, 19 + b, "s"); put(41, 19 + b, "s");
    poly([[32, 23 + b], [37, 23 + b], [34.5, 26 + b]], "h");
    put(23, 20 + b, "p"); put(23, 21 + b, "q"); put(45, 20 + b, "p"); put(45, 21 + b, "o");
    // 取っ手
    part(() => {
      for (let a = 0; a <= 20; a++) {
        const t = Math.PI * 0.35 + a / 20 * Math.PI * 1.35;
        ell(17 + Math.cos(t) * 8, 56 + Math.sin(t) * 6, 2, 2, a < 7 ? "n" : "o");
      }
    });
    // ランプ
    part(() => {
      poly([[44, 53], [53, 51], [56, 47], [62, 47], [59, 52], [52, 60], [42, 61]], "o");
      line(46, 55, 54, 52, "q"); line(54, 52, 57, 48, "q");
      line(47, 59, 54, 55, "n");
      rect(56, 47, 7, 2, "p");
    });
    part(() => {
      poly([[26, 62], [42, 62], [46, 66], [22, 66]], "n");
      line(24, 65, 44, 65, "p");
    });
    part(() => {
      ell(34, 56, 17, 7.5, "mnoppq");
      rect(19, 56, 31, 1, "m", "mnop"); rect(19, 57, 31, 1, "p", "mnop");
    });
    put(34, 59, "r"); put(33, 60, "r"); put(35, 60, "r"); put(34, 61, "r"); put(34, 60, "s");
    part(() => {
      ell(34, 49, 9, 3, "nopq");
      ell(34, 45.5, 2.4, 2.4, "opq");
    });
    const k = f % 16;
    if (k < 8) spark(25 + (f % 48 < 24 ? 0 : 18), 53, k < 2 || k > 5 ? 1 : 2, "W", "q");
    spark(11 + 0, 18 + b, f % 24 < 12 ? 1 : 2, "p", "q");
    spark(58, 17 - b, f % 24 < 12 ? 2 : 1, "p", "q");
  }

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(S, S);
  const main = new Array(S * S).fill("");
  const layer = new Array(S * S).fill("");
  const post = [];
  let g = main;

  const rgb = {};
  for (const k in PAL) {
    const n = parseInt(PAL[k].slice(1), 16);
    rgb[k] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function put(x, y, c, over) {
    x = Math.round(x) + OX; y = Math.round(y) + OY;
    if (x < 1 || y < 1 || x > S - 2 || y > S - 2) return;
    const i = y * S + x;
    if (over && (!g[i] || over.indexOf(g[i]) < 0)) return;
    g[i] = c;
  }
  function fill(x0, y0, x1, y1, test, c, over) {
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) {
      for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
        if (!test(x, y)) continue;
        const v = typeof c === "function" ? c(x, y) : c;
        if (v) put(x, y, v, over);
      }
    }
  }
  function rect(x, y, w, h, c, over) {
    x = Math.round(x); y = Math.round(y);
    fill(x, y, x + w - 1, y + h - 1, () => true, c, over);
  }
  // 左上光源の球面陰影（ramp は暗→明）
  function ell(cx, cy, rx, ry, ramp, over) {
    const n = ramp.length;
    fill(cx - rx, cy - ry, cx + rx, cy + ry,
      (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1,
      n === 1 ? ramp : (x, y) => {
        const a = (x - cx) / rx, b = (y - cy) / ry;
        const v = -0.45 * a - 0.55 * b + 0.7 * Math.sqrt(Math.max(0, 1 - a * a - b * b));
        const k = Math.floor((v + 0.12) * n);
        return ramp[k < 0 ? 0 : k >= n ? n - 1 : k];
      }, over);
  }
  // 円柱の陰影（左寄りが明るい）
  function cyl(x0, x1, ramp) {
    const n = ramp.length;
    return x => {
      const u = (x - x0) / (x1 - x0 || 1);
      const k = Math.floor((1 - Math.abs(u - 0.3) * 1.4) * n);
      return ramp[k < 0 ? 0 : k >= n ? n - 1 : k];
    };
  }
  function poly(p, c, over) {
    const xs = p.map(q => q[0]), ys = p.map(q => q[1]);
    fill(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), (x, y) => {
      const px = x + 0.01, py = y + 0.013;
      let inside = false;
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const xi = p[i][0], yi = p[i][1], xj = p[j][0], yj = p[j][1];
        if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    }, c, over);
  }
  function seg(x0, y0, x1, y1, r0, r1, c, over) {
    const R = Math.max(r0, r1), dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy || 1;
    fill(Math.min(x0, x1) - R, Math.min(y0, y1) - R, Math.max(x0, x1) + R, Math.max(y0, y1) + R, (x, y) => {
      let t = ((x - x0) * dx + (y - y0) * dy) / L;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const px = x0 + t * dx - x, py = y0 + t * dy - y, r = r0 + (r1 - r0) * t;
      return px * px + py * py <= r * r;
    }, c, over);
  }
  function line(x0, y0, x1, y1, c, over) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let i = 0; i <= n; i++) put(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c, over);
  }
  function bez(a, b, c, d, t) {
    const u = 1 - t;
    return [
      u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
      u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]
    ];
  }
  // 単独の輪郭を持つ部品
  function part(fn) {
    layer.fill("");
    g = layer;
    fn();
    g = main;
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x;
        if (layer[i]) main[i] = layer[i];
        else if ((x > 0 && layer[i - 1]) || (x < S - 1 && layer[i + 1]) || (y > 0 && layer[i - S]) || (y < S - 1 && layer[i + S])) main[i] = "K";
      }
    }
  }
  // 輪郭処理の後に重ねる画素（光・湯気・粒）
  function glint(x, y, c) {
    x = Math.round(x) + OX; y = Math.round(y) + OY;
    if (x < 1 || y < 1 || x > S - 2 || y > S - 2) return;
    post.push([x, y, c]);
  }
  function spark(x, y, r, c, c2) {
    glint(x, y, c);
    for (let k = 1; k <= r; k++) {
      const v = k === r && c2 ? c2 : c;
      glint(x - k, y, v); glint(x + k, y, v); glint(x, y - k, v); glint(x, y + k, v);
    }
  }

  function flush() {
    const d = img.data;
    d.fill(0);
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x;
        let c = main[i];
        if (!c && ((x > 0 && main[i - 1]) || (x < S - 1 && main[i + 1]) || (y > 0 && main[i - S]) || (y < S - 1 && main[i + S]))) c = "K";
        if (c) {
          const p = rgb[c], o = i * 4;
          d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
        }
      }
    }
    for (const q of post) {
      const o = (q[1] * S + q[0]) * 4, p = rgb[q[2]];
      d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  return function(frame = 0) {
    main.fill("");
    post.length = 0;
    g = main;
    const f = ((frame % 48) + 48) % 48;
    scene(f, f * Math.PI / 24);
    flush();
    return canvas;
  };
})();
return lamp_djinn_16bit;
},
kappa_yokai: function(){
const kappa_yokai_16bit = (() => {
  const S = 72;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(S, S);
  const K = "#251728", W = "#ffffff";
  const base = new Array(S * S);
  let g = base, ox = 0, oy = 0;
  const post = [], mist = [], rgb = {};

  function px(x, y, c) {
    x = Math.round(x) + ox; y = Math.round(y) + oy;
    if (x >= 0 && y >= 0 && x < S && y < S) g[y * S + x] = c;
  }
  function tone(r, k) {
    return typeof r === "string" ? r : r[k < 0 ? 0 : k >= r.length ? r.length - 1 : k];
  }
  function area(x0, y0, x1, y1, fn) {
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) {
      for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
        const c = fn(x, y);
        if (c) px(x, y, c);
      }
    }
  }
  function ell(cx, cy, rx, ry, r, a) {
    const ca = Math.cos(a || 0), sa = Math.sin(a || 0), R = Math.max(rx, ry);
    area(cx - R, cy - R, cx + R, cy + R, (x, y) => {
      const u = ((x - cx) * ca + (y - cy) * sa) / rx, v = ((y - cy) * ca - (x - cx) * sa) / ry;
      const d = u * u + v * v;
      if (d > 1) return null;
      if (typeof r === "string") return r;
      const nx = u * ca - v * sa, ny = u * sa + v * ca;
      const l = -0.45 * nx - 0.55 * ny + 0.7 * Math.sqrt(1 - d);
      return tone(r, Math.floor((l + 0.45) / 1.45 * r.length));
    });
  }
  function poly(p, r) {
    let a = 999, b = 999, c = -999, d = -999;
    for (const q of p) { a = Math.min(a, q[0]); b = Math.min(b, q[1]); c = Math.max(c, q[0]); d = Math.max(d, q[1]); }
    area(a, b, c, d, (x, y) => {
      let inside = false;
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const xi = p[i][0], yi = p[i][1] - 0.01, xj = p[j][0], yj = p[j][1] - 0.01;
        if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) inside = !inside;
      }
      if (!inside) return null;
      if (typeof r === "string") return r;
      const t = (x - a) / (c - a || 1) * 0.45 + (y - b) / (d - b || 1) * 0.55;
      return tone(r, Math.floor((1 - t) * r.length));
    });
  }
  function cap(x0, y0, x1, y1, r0, r1, r) {
    const R = Math.max(r0, r1), dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy || 1;
    area(Math.min(x0, x1) - R, Math.min(y0, y1) - R, Math.max(x0, x1) + R, Math.max(y0, y1) + R, (x, y) => {
      const t = Math.max(0, Math.min(1, ((x - x0) * dx + (y - y0) * dy) / L));
      const ex = x - x0 - t * dx, ey = y - y0 - t * dy, w = r0 + (r1 - r0) * t;
      if (ex * ex + ey * ey > w * w) return null;
      if (typeof r === "string") return r;
      const l = (-0.55 * ex - 0.83 * ey) / (w || 1);
      return tone(r, Math.floor((l + 1) / 2 * r.length));
    });
  }
  function rect(x, y, w, h, c) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px(x + i, y + j, c);
  }
  function seg(x0, y0, x1, y1, c) {
    const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
    for (let i = 0; i <= n; i++) px(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c);
  }
  function path(p, c) {
    for (let i = 1; i < p.length; i++) seg(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], c);
  }
  function part(fn, line) {
    const prev = g, t = new Array(S * S), o = line === undefined ? K : line;
    g = t; fn(); g = prev;
    for (let i = 0; i < S * S; i++) {
      if (!t[i] && o && prev[i] && (t[i - 1] || t[i + 1] || t[i - S] || t[i + S])) prev[i] = o;
    }
    for (let i = 0; i < S * S; i++) if (t[i]) prev[i] = t[i];
  }
  function off(dx, dy, fn) {
    const a = ox, b = oy;
    ox += Math.round(dx); oy += Math.round(dy); fn(); ox = a; oy = b;
  }
  function glint(x, y, c) { post.push([Math.round(x) + ox, Math.round(y) + oy, c]); }
  function star(x, y, r, c) {
    if (r < 0) return;
    glint(x, y, W);
    for (let k = 1; k <= r; k++) {
      const col = k === r ? c || "#ffe66d" : W;
      glint(x - k, y, col); glint(x + k, y, col); glint(x, y - k, col); glint(x, y + k, col);
    }
  }
  function twinkle(f, at, x, y, c) {
    const t = (f - at + 48) % 48;
    if (t < 8) star(x, y, [0, 1, 2, 3, 3, 2, 1, 0][t], c);
  }
  function steam(x, y, h, f, seed) {
    for (let k = 0; k < h; k++) {
      if ((k - Math.floor(f / 2) + seed * 5 + 48) % 12 >= 8) continue;
      const sx = Math.round(x + Math.sin(k * 0.5 - f * Math.PI / 12 + seed) * 1.7) + ox;
      mist.push([sx, Math.round(y - k) + oy]);
      if (k < h - 4) mist.push([sx + 1, Math.round(y - k) + oy]);
    }
  }
  function eye(x, y, shut) {
    if (shut) { rect(x - 1, y + 2, 4, 1, K); return; }
    rect(x, y, 2, 4, K); rect(x - 1, y + 1, 4, 2, K);
    px(x, y + 1, W);
  }

  function flush() {
    const out = base.slice();
    for (let i = 0; i < S * S; i++) {
      if (!base[i] && (base[i - 1] || base[i + 1] || base[i - S] || base[i + S])) out[i] = K;
    }
    const inner = (x, y) => x > 0 && y > 0 && x < S - 1 && y < S - 1;
    for (const m of mist) {
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = m[0] + a, y = m[1] + b;
        if (inner(x, y) && !out[y * S + x]) out[y * S + x] = "#968db3";
      }
    }
    for (const m of mist) if (inner(m[0], m[1])) out[m[1] * S + m[0]] = "#f4f6ff";
    for (const q of post) if (inner(q[0], q[1])) out[q[1] * S + q[0]] = q[2];
    const d = img.data;
    for (let i = 0; i < S * S; i++) {
      const c = out[i], o = i * 4;
      if (!c) { d[o] = d[o + 1] = d[o + 2] = d[o + 3] = 0; continue; }
      let p = rgb[c];
      if (!p) { const n = parseInt(c.slice(1), 16); p = rgb[c] = [n >> 16 & 255, n >> 8 & 255, n & 255]; }
      d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }
  const SKIN = ["#c87c54", "#eca878", "#ffcca0", "#ffe0bc"];
  const SL = "#6c3020";
  function hand(x, y, r) { part(() => ell(x, y, r || 3.2, r || 3, SKIN), SL); }
  function face(x, y, rx, ry, f, mouth) {
    part(() => ell(x, y, rx, ry, SKIN.slice(1)), SL);
    const blink = f === 34 || f === 35;
    eye(x - 7, y - 2, blink); eye(x + 5, y - 2, blink);
    rect(x - 10, y + 3, 3, 2, "#ff8c84"); rect(x + 7, y + 3, 3, 2, "#ff8c84");
    if (mouth === "smile") { rect(x - 1, y + 5, 3, 1, SL); px(x - 2, y + 4, SL); px(x + 2, y + 4, SL); }
    else if (mouth === "open") { rect(x - 1, y + 4, 3, 3, "#8c2430"); rect(x - 1, y + 6, 3, 1, "#ff7c78"); }
    else rect(x - 1, y + 5, 3, 1, "#d42c48");
  }
  const GRN = ["#1c5c2c", "#2c8438", "#4cac44", "#7cd05c", "#b4ec84"];
  const SHELL = ["#3c2c10", "#645018", "#8c7424", "#b89c3c"];
  const BEAK = ["#c47c0c", "#f0b01c", "#ffd83c", "#fff090"];
  const CUKE = ["#0c4418", "#1c6c24", "#349430", "#68bc44"];
  function scene(f, ph) {
    const t = f % 24;
    const lift = t < 12 ? [0, 2, 4, 6, 7, 7, 7, 7, 6, 4, 2, 0][t] : 0;
    const chomp = t >= 5 && t < 9 ? (t % 2) * 2 : (t >= 12 && t < 20 ? (t % 4 < 2 ? 1 : 0) : 0);
    const bitten = f >= 7 && f < 40;
    part(() => {
      ell(36, 47, 22, 17, SHELL);
      ell(36, 47, 19, 14, ["#2c5424", "#447434", "#649444", "#8cb45c"]);
      for (const [x, y] of [[20, 43], [52, 43], [22, 54], [50, 54]]) { seg(x - 3, y, x + 3, y, "#2c4018"); seg(x, y - 3, x, y + 3, "#2c4018"); }
    }, "#1c1404");
    part(() => { cap(29, 56, 25, 64, 4.6, 3.6, GRN); cap(43, 56, 47, 64, 4.6, 3.6, GRN); }, "#0c2c14");
    for (const x of [23, 49]) {
      part(() => { ell(x, 66, 6.5, 2.6, BEAK.slice(0, 3)); }, "#6c3c04");
      for (const d of [-3, 1]) seg(x + d, 66, x + d, 68, "#c47c0c");
    }
    part(() => ell(36, 48, 13, 13, GRN), "#0c2c14");
    part(() => {
      ell(36, 50, 8.5, 9.5, ["#c4b444", "#e8dc68", "#fcf49c", "#fffcd0"]);
      for (const y of [47, 52, 56]) seg(30, y, 42, y, "#c4b444");
    }, "#4c6420");
    part(() => ell(36, 27, 17, 14.5, GRN), "#0c2c14");
    const blink = f === 22 || f === 23;
    for (const x of [28, 44]) {
      if (blink) path([[x - 4, 25], [x - 1, 23], [x + 1, 23], [x + 4, 25]], K);
      else { part(() => ell(x, 24, 4.6, 4.8, "#ffffff"), "#14481c"); ell(x + (x < 36 ? 1 : -1), 25, 2.6, 3, "#180c14"); rect(x + (x < 36 ? 0 : -2), 23, 2, 2, W); }
    }
    rect(21, 31, 4, 2, "#ff9c74"); rect(48, 31, 4, 2, "#ff9c74");
    part(() => {
      poly([[20, 19], [15, 25], [19, 24], [18, 29], [23, 21], [26, 18]], ["#142c34", "#24444c", "#3c6468"]);
      poly([[52, 19], [57, 25], [53, 24], [54, 29], [49, 21], [46, 18]], ["#142c34", "#24444c", "#3c6468"]);
      for (let k = 0; k < 9; k++) {
        const x = 20 + k * 4, y = 14 + Math.round(Math.abs(k - 4) * 1.1);
        poly([[x - 3, y], [x + 3, y], [x + (k - 4) * 0.5, y + 7]], ["#142c34", "#24444c", "#3c6468"]);
      }
    }, "#08181c");
    part(() => ell(36, 13, 13, 5.5, ["#8c94b4", "#c4cce4", "#eef2fc", "#ffffff"]), "#34304c");
    part(() => ell(36, 12.5, 10, 3.6, ["#1c74c4", "#40a4ec", "#8cd8ff"]), "#4c648c");
    const wv = Math.floor(f / 4) % 6;
    seg(29 + wv, 12, 33 + wv, 12, "#e8faff"); seg(42 - wv, 14, 44 - wv, 14, "#c4ecff");
    twinkle(f, 2, 29, 11); twinkle(f, 26, 44, 12);
    if (f % 16 < 8) glint(36, 9 - (f % 8 < 4 ? 1 : 0), "#8cd8ff");
    part(() => { poly([[29, 34], [33, 30], [39, 30], [43, 34], [39, 34], [33, 34]], BEAK); px(34, 32, "#8c5404"); px(38, 32, "#8c5404"); }, "#6c3c04");
    if (chomp) { rect(31, 35, 11, chomp + 1, "#8c2430"); }
    part(() => poly([[30, 35 + chomp], [42, 35 + chomp], [39, 38 + chomp], [33, 38 + chomp]], BEAK.slice(0, 3)), "#6c3c04");
    off(0, -lift, () => {
      const CU = ["#062c1c", "#0c4824", "#146428", "#2c8430"];
      for (const n of [-1, 1]) part(() => cap(36 + n * 13, 43 + lift / 2, 36 + n * 11, 51, 3.8, 3, GRN), "#0c2c14");
      part(() => {
        const ex = bitten ? 40 : 52, ey = bitten ? 43 : 37;
        cap(23, 52, ex, ey, 4.2, 4, CU);
        seg(24, 50, ex - 2, ey - 2, "#68bc44");
        for (let k = 0; k < 7; k++) {
          const x = 25 + k * 4, y = Math.round(52 - (x - 23) * 0.52) + (k % 2 ? 1 : -1);
          if (x < ex - 1) { px(x, y, "#d4f47c"); px(x, y + 1, "#062c1c"); }
        }
      }, "#f0ffc8");
      if (bitten) {
        part(() => { ell(41, 42, 2.8, 4, ["#a4d464", "#d4f49c", "#f8ffd8"], -0.5); px(41, 41, "#68bc44"); px(42, 43, "#68bc44"); }, "#062c1c");
        rect(43, 39, 2, 2, "#8cd05c");
      } else part(() => { ell(53, 36, 2.4, 2.4, ["#f0b01c", "#ffd83c", "#fff090"]); }, "#6c3c04");
      for (const [x, y] of [[27, 52], [37, 47]]) {
        part(() => ell(x, y, 3.6, 3.4, GRN), "#062c14");
        for (const d of [-1, 1]) seg(x + d, y - 2, x + d, y, "#1c5c2c");
      }
    });
    if (t >= 7 && t < 13) {
      const d = t - 7;
      for (const [vx, vy] of [[1.3, -0.8], [1.6, 0.5], [0.7, 1.2]]) rect(45 + Math.round(vx * d), 37 + Math.round(vy * d + d * d * 0.15), 2, 2, d % 2 ? "#d4f49c" : "#68bc44");
    }
  }
  return function(frame = 0) {
    const f = ((Math.floor(frame) % 48) + 48) % 48;
    base.fill(null); post.length = 0; mist.length = 0; g = base; ox = 0; oy = 0;
    scene(f, f * Math.PI / 24);
    flush();
    return canvas;
  };
})();
return kappa_yokai_16bit;
},
manta: function(){
const manta_16bit = (() => {
  // 空飛ぶエイ　12fps・40コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 76;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", C: "#daeaff", W: "#fffefd", Y: "#fff28a",
    a: "#202e63", b: "#2a56ae", c: "#258ee8", d: "#64ceff",
    n: "#bcf4ff"
  };

  const tail = { x: -1, y: 11, rows: [
    ".K.............................",
    "KaKK...........................",
    ".KaaK..........................",
    "..KaaKK........................",
    "...KaaaKKKK....................",
    "....KbbbaaaKKKKKKKK............",
    "....KbbbbbbbaaaaaaaKKKK........",
    ".....KabbbbbbbbbaaaaaaaK.......",
    "......KaaaabbbbbbbbbaaaaK......",
    ".......KaaaaaaabbbbbbbbaaK.....",
    "........KKaaaaaaaaabbbbaaaK....",
    "..........KKaaaaaaaaaaaaaaaK...",
    "............KKKaaaaaaaaaaaaaK..",
    "...............KKaaaaaaaaaaaaK.",
    ".................KKKKKKKaaaaaaK",
    "........................KKKKKK."
  ] };

  const wingBack = { x: 16, y: -2, rows: [
    "..............................KKKK.",
    "...........................KKKKKKKK",
    "........................KKKKKKKaaKK",
    ".....................KKKKKKKaaaaKKK",
    "..................KKKKKKKaaaabbaKK.",
    "................KKKKKKaaaaabbbaKKK.",
    "...............KKKKaaaaaabbbbbKKK..",
    "..............KKKaaaaabbbbccbaKK...",
    ".............KKKaaaabbbbccccbKKK...",
    ".............KKaaabbbbbccccbKKK....",
    "............KKKaabbbbccccbbbKK.....",
    "...........KKKaabbbcccccbbbKKK.....",
    "..........KKKaabbbccccbbbbbKK......",
    ".........KKKaabbccccbbbbbbaKK......",
    "........KKKaabbccccbbbbbbbaKK......",
    "........KKaabbbccbbbbbbbbaaKK......",
    ".......KKKabbbbbbbbbbbbbbaaKK......",
    "......KKKabbbbbbbbbbbbbbaaaKK......",
    ".....KKKabbbbbbbbbbbbbbbaaaKK......",
    "....KKKabbbbbbbbbbbbbbbaaaaKK......",
    "...KKKabbbbbbbbbbbbbaaaaaaaKK......",
    "...KKabbbbbbbbaaaaaaaaaaaaaKK......",
    "..KKKbbbaaaaaaaaaaaaaaaaaaaKK......",
    ".KKKaaaaaaaaaaaaaaaaaaaaaaaKK......",
    "KKKaaaaaaaaaaaaaaaaaaaaaaaaKK......",
    "KKaaaaaaaaaaaaaKKKKKKKKKKKKKK......",
    "KKKKKKKKKKKKKKKKKKKKKKKKKKKK.......",
    ".KKKKKKKKKKKKKKK..................."
  ] };

  const body = { x: 10, y: 5, rows: [
    ".............................KKK...............",
    "............................KKKKK..............",
    "...........................KKKdKKK.............",
    "...........................KKdWdKK........KKKK.",
    "..........................KKKWWdKKK....KKKKKKKK",
    ".........................KKKdWWddKKKKKKKKKKaaKK",
    "........................KKKdWWWddKKKKKKKaaaaaKK",
    ".................KKKKKKKKKdWWWddddKKaaaaabbaKKK",
    ".............KKKKKKKKKKKKKdWWWddddaaabbbbbbaKK.",
    "..........KKKKKKKKaaaaaaadWWWWdddddbbbbbbbaaKK.",
    ".......KKKKKKKaaaaabbbbbbbddWWdddddbbbbbbbaKKK.",
    "...KKKKKKKKaaaaabbbbbccccccdddddddbbbbbbbaaKK..",
    ".KKKKKKKaaaaabbbbbbcccccccccdddddbKKKbbbbaaKK..",
    "KKKKaaaaaabbbbbbYYYcccccccccdddddKWWdKbbaaKKK..",
    "KKaaaaabbbbbbbccYYYccccccccccdddKKWWdKKbaaKKK..",
    "KKKaabbbbbbbccccccccccccccccccdbKKdddKKbbaaKK..",
    ".KKKaaabbbbbbbbbbbbbWWbbbcccccbbKKKKKKKbbbbKKK.",
    "..KKKaaaaabbbbbbbbbbWWbbbbbbccbbbKKKKKbbbbbbKK.",
    "...KKKKaaCCCCCCCbbbbbbbbbbbbbbbbbbKKKbbbbbCCKKK",
    "....KKKKaaaCCCCCCCCCCCCCCbbbbbbbbbbbbbbCCCCaaKK",
    "......KKKaaaaCCCCCCCCCCCCCCCbbbbbbbbbCCCCCaaKKK",
    ".......KKKKaaaaaCCCCCCCCCCCCCCCbbbCCCCCCCaaKKK.",
    "........KKKKKKKaaaaCCCCCCCCCCCCCCCCCCCCCaaKKK..",
    "..........KKKKKKKKaaaCCCCCCCCCCCCCCCCCCaaKKK...",
    "..............KKKKKKKKaaCCCCCCCCaaaaaKKKKKK....",
    ".................KKKKKKKKKaaaaaKKKKKKKKKKK.....",
    ".....................KKKKKKKKKKKKKKKKK.........",
    ".........................KKKKKKK..............."
  ] };

  const fin = { x: 15, y: 19, rows: [
    "........KKKKKKKKKKK........",
    ".KKKKKKKKKKKKKKKKKKKKKK....",
    "KKKKKKKKKaaaaaaaaaKKKKKKKK.",
    "KKaaaaaaaaaaaaaaaaaaaaKKKKK",
    "KKaabbcccccccbbbbbbbbbaaaKK",
    "KKaaabbccccccccccccccbaaKKK",
    "KKaaabbcccccccccccccbaaaKK.",
    "KKaaaabbccWWWcccccbbbaaKKK.",
    "KKaaaabbbcWWWccccbbbaaaKK..",
    "KKaaaaabbcWWWccbbbbbaaKKK..",
    "KKaaaaabbbcccccbbbbaaaKK...",
    "KKaaaaaabbbcccccbbbaaKKK...",
    "KKaaaaaaddbbccccbbaaaKK....",
    "KKKaaaaaddbbccnnbbaaKKK....",
    ".KKKaaaaaabbbcnnbaaaKK.....",
    "..KKaaaaaabbbbcccaaaKK.....",
    "..KKKaaaaaabbbcccbaaKKK....",
    "...KKKaaaaabbbbccbaaaKK....",
    "....KKKaaaaabbbbcbaaaKK....",
    ".....KKaaaaabbbbccbaaKK....",
    ".....KKKaaaaabbbbcbaaKK....",
    "......KKKaaaaabbbbbaaKK....",
    ".......KKKaaaaaabbbaaKK....",
    "........KKKKaaaaabbbaKKK...",
    ".........KKKKKaaaaabaaKK...",
    "...........KKKKKaaaaaaKK...",
    ".............KKKKKaaaaKK...",
    "...............KKKKKaaKK...",
    ".................KKKKKKK...",
    "...................KKKK...."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 16, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  function bend(part, shift, dy = 0) {
    part.rows.forEach((row, j) => {
      const dx = Math.round(shift(j, part.y + j));
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 40;
    const phase = t * Math.PI / 20;
    const y = Math.round(2 * Math.sin(phase));
    bend(tail, (_, row) => Math.sin(phase + row / 5) * 2, y);
    tilt(wingBack, 32, 20, 0.29 * Math.sin(phase), 0, y);
    paint(body, 0, y);
    fin.rows.forEach((row, j) => {
      const lift = Math.round(5 * Math.sin(phase - j / 14) * j / fin.rows.length);
      const prev = Math.round(5 * Math.sin(phase - (j - 1) / 14) * (j - 1) / fin.rows.length);
      for (let i = 0; i < row.length; i++) {
        for (let k = Math.min(lift, prev); k <= lift; k++) dot(fin.x + i, fin.y + j + y + k, row[i]);
      }
    });
    return canvas;
  };
})();
return manta_16bit;
},
kyubi_fox: function(){
const kyubi_fox_16bit = (() => {
  const S = 76, OX = 1, OY = 0;
  const PAL = {
    K: "#251728", a: "#a9713c", b: "#dba85c", c: "#f3d794", d: "#fff0c4", e: "#fffbee",
    r: "#d8323a", s: "#8e1f34", y: "#ffd23c", p: "#ff9d9a",
    i: "#2b4fd0", j: "#3f9cff", k: "#8fe3ff", l: "#eaffff"
  };
  function scene(f, T) {
    // 九本の尾（外側から内側へ）
    const angs = [2, 178, 23, 157, 45, 135, 68, 112, 90];
    const bx = 36, by = 49;
    angs.forEach(deg => {
      const idx = Math.round(deg / 22);
      const a = (deg + 4.5 * Math.sin(T * 2 - idx * 0.75)) * Math.PI / 180;
      const len = 28.3 + 9.7 * Math.sin(deg * Math.PI / 180);
      const side = deg > 90 ? -1 : 1;
      const ex = bx + Math.cos(a) * len, ey = by - Math.sin(a) * len;
      const px = Math.sin(a) * side, py = Math.cos(a) * side;
      const p0 = [bx, by];
      const p1 = [bx + (ex - bx) * 0.35 + px * 5, by + (ey - by) * 0.35 + py * 5];
      const p2 = [bx + (ex - bx) * 0.75 + px * 3, by + (ey - by) * 0.75 + py * 3];
      part(() => {
        let q = p0;
        for (let k = 1; k <= 14; k++) {
          const t = k / 14, p = bez(p0, p1, p2, [ex, ey], t);
          const r0 = 1.6 + 2.9 * Math.sin(Math.PI * Math.min(1, (t - 1 / 14) * 0.84 + 0.06));
          const r1 = 0.8 + 3.6 * Math.sin(Math.PI * Math.min(1, t * 0.9 + 0.04));
          seg(q[0], q[1], p[0], p[1], r0, r1, t < 0.3 ? "b" : t < 0.78 ? "c" : "e");
          q = p;
        }
        for (let k = 3; k <= 12; k++) {
          const t = k / 14, p = bez(p0, p1, p2, [ex, ey], t);
          put(p[0] + 1, p[1] + 1, k < 8 ? "a" : "b", "bce");
          put(p[0] - 1, p[1] - 1, "d", "bc");
        }
      });
    });
    const br = f % 24 < 12 ? 0 : 1;
    // 胴と足
    part(() => {
      ell(36, 52, 11.5, 11, "abccd");
      ell(27, 58, 5.5, 6, "abccd");
      ell(45, 58, 5.5, 6, "abbcc");
    });
    part(() => {
      seg(32, 51, 31, 62, 2.6, 2.4, "d");
      ell(30.5, 62.5, 3.4, 2.4, "bcde");
    });
    part(() => {
      seg(40, 51, 41, 62, 2.6, 2.4, "c");
      ell(41.5, 62.5, 3.4, 2.4, "bcde");
    });
    part(() => {
      poly([[28, 43], [44, 43], [42, 50], [39, 48], [36, 55], [33, 48], [30, 50]], "e");
    });
    put(29, 63, "a"); put(31, 63, "a"); put(41, 63, "a"); put(43, 63, "a");
    // 頭
    const hy = 34 - br;
    part(() => {
      poly([[24, hy - 2], [23, hy - 18], [34, hy - 8]], "c");
      poly([[48, hy - 2], [49, hy - 18], [38, hy - 8]], "b");
      poly([[25, hy - 5], [25, hy - 14], [31, hy - 8]], "r");
      poly([[47, hy - 5], [47, hy - 14], [41, hy - 8]], "s");
    });
    part(() => {
      ell(36, hy, 12, 10, "bccdde");
      poly([[24, hy], [19, hy + 6], [28, hy + 7]], "c");
      poly([[48, hy], [53, hy + 6], [44, hy + 7]], "b");
      poly([[28, hy + 4], [44, hy + 4], [36, hy + 12]], "e");
      ell(36, hy + 5, 7, 4.5, "e");
      // 隈取り
      poly([[35, hy - 9], [38, hy - 9], [36.5, hy - 3]], "r");
      put(33, hy - 7, "r"); put(40, hy - 7, "r"); put(33, hy - 8, "r"); put(40, hy - 8, "r");
      line(26, hy + 3, 30, hy + 5, "r"); line(46, hy + 3, 42, hy + 5, "r");
      line(26, hy + 5, 28, hy + 6, "r"); line(46, hy + 5, 44, hy + 6, "r");
    });
    const blink = f === 30 || f === 31;
    for (const [ex, dir] of [[30, -1], [42, 1]]) {
      if (blink) {
        line(ex - 2, hy, ex + 2, hy, "K");
      } else {
        rect(ex - 2, hy - 1, 5, 3, "y");
        line(ex - 2, hy - 2, ex + 2, hy - 2, "K");
        rect(ex, hy - 1, 1, 3, "K");
        put(ex - 1, hy - 1, "e");
      }
      line(ex - 2 * dir, hy + 1, ex + 3 * dir, hy - 3, "r");
      line(ex + 3 * dir, hy - 3, ex + 5 * dir, hy - 5, "r");
    }
    rect(35, hy + 4, 3, 2, "K"); put(35, hy + 4, "s");
    line(36, hy + 6, 36, hy + 7, "a");
    put(34, hy + 8, "s"); put(35, hy + 8, "s"); put(37, hy + 8, "s"); put(38, hy + 8, "s");
    // 狐火
    [[10, 58, 0], [62, 58, Math.PI]].forEach(([x, y, ph]) => {
      const yy = y + Math.round(1.6 * Math.sin(T * 2 + ph));
      const w = Math.round(1.5 * Math.sin(T * 6 + ph));
      part(() => {
        ell(x, yy, 4.2, 4.2, "j");
        poly([[x - 4, yy - 1], [x + w, yy - 10], [x + 4, yy - 1]], "j");
        ell(x, yy + 1, 2.8, 2.8, "k");
        poly([[x - 2, yy], [x + w / 2, yy - 5], [x + 2, yy]], "k");
        ell(x, yy + 1.5, 1.4, 1.6, "l");
        put(x + 3, yy + 2, "i"); put(x + 2, yy + 3, "i"); put(x - 3, yy + 2, "i");
      });
    });
  }

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(S, S);
  const main = new Array(S * S).fill("");
  const layer = new Array(S * S).fill("");
  const post = [];
  let g = main;

  const rgb = {};
  for (const k in PAL) {
    const n = parseInt(PAL[k].slice(1), 16);
    rgb[k] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function put(x, y, c, over) {
    x = Math.round(x) + OX; y = Math.round(y) + OY;
    if (x < 1 || y < 1 || x > S - 2 || y > S - 2) return;
    const i = y * S + x;
    if (over && (!g[i] || over.indexOf(g[i]) < 0)) return;
    g[i] = c;
  }
  function fill(x0, y0, x1, y1, test, c, over) {
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) {
      for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
        if (!test(x, y)) continue;
        const v = typeof c === "function" ? c(x, y) : c;
        if (v) put(x, y, v, over);
      }
    }
  }
  function rect(x, y, w, h, c, over) {
    x = Math.round(x); y = Math.round(y);
    fill(x, y, x + w - 1, y + h - 1, () => true, c, over);
  }
  // 左上光源の球面陰影（ramp は暗→明）
  function ell(cx, cy, rx, ry, ramp, over) {
    const n = ramp.length;
    fill(cx - rx, cy - ry, cx + rx, cy + ry,
      (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1,
      n === 1 ? ramp : (x, y) => {
        const a = (x - cx) / rx, b = (y - cy) / ry;
        const v = -0.45 * a - 0.55 * b + 0.7 * Math.sqrt(Math.max(0, 1 - a * a - b * b));
        const k = Math.floor((v + 0.12) * n);
        return ramp[k < 0 ? 0 : k >= n ? n - 1 : k];
      }, over);
  }
  // 円柱の陰影（左寄りが明るい）
  function cyl(x0, x1, ramp) {
    const n = ramp.length;
    return x => {
      const u = (x - x0) / (x1 - x0 || 1);
      const k = Math.floor((1 - Math.abs(u - 0.3) * 1.4) * n);
      return ramp[k < 0 ? 0 : k >= n ? n - 1 : k];
    };
  }
  function poly(p, c, over) {
    const xs = p.map(q => q[0]), ys = p.map(q => q[1]);
    fill(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), (x, y) => {
      const px = x + 0.01, py = y + 0.013;
      let inside = false;
      for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
        const xi = p[i][0], yi = p[i][1], xj = p[j][0], yj = p[j][1];
        if ((yi > py) !== (yj > py) && px < (xj - xi) * (py - yi) / (yj - yi) + xi) inside = !inside;
      }
      return inside;
    }, c, over);
  }
  function seg(x0, y0, x1, y1, r0, r1, c, over) {
    const R = Math.max(r0, r1), dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy || 1;
    fill(Math.min(x0, x1) - R, Math.min(y0, y1) - R, Math.max(x0, x1) + R, Math.max(y0, y1) + R, (x, y) => {
      let t = ((x - x0) * dx + (y - y0) * dy) / L;
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const px = x0 + t * dx - x, py = y0 + t * dy - y, r = r0 + (r1 - r0) * t;
      return px * px + py * py <= r * r;
    }, c, over);
  }
  function line(x0, y0, x1, y1, c, over) {
    const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
    for (let i = 0; i <= n; i++) put(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c, over);
  }
  function bez(a, b, c, d, t) {
    const u = 1 - t;
    return [
      u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
      u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]
    ];
  }
  // 単独の輪郭を持つ部品
  function part(fn) {
    layer.fill("");
    g = layer;
    fn();
    g = main;
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x;
        if (layer[i]) main[i] = layer[i];
        else if ((x > 0 && layer[i - 1]) || (x < S - 1 && layer[i + 1]) || (y > 0 && layer[i - S]) || (y < S - 1 && layer[i + S])) main[i] = "K";
      }
    }
  }
  // 輪郭処理の後に重ねる画素（光・湯気・粒）
  function glint(x, y, c) {
    x = Math.round(x) + OX; y = Math.round(y) + OY;
    if (x < 1 || y < 1 || x > S - 2 || y > S - 2) return;
    post.push([x, y, c]);
  }
  function spark(x, y, r, c, c2) {
    glint(x, y, c);
    for (let k = 1; k <= r; k++) {
      const v = k === r && c2 ? c2 : c;
      glint(x - k, y, v); glint(x + k, y, v); glint(x, y - k, v); glint(x, y + k, v);
    }
  }

  function flush() {
    const d = img.data;
    d.fill(0);
    for (let y = 0; y < S; y++) {
      for (let x = 0; x < S; x++) {
        const i = y * S + x;
        let c = main[i];
        if (!c && ((x > 0 && main[i - 1]) || (x < S - 1 && main[i + 1]) || (y > 0 && main[i - S]) || (y < S - 1 && main[i + S]))) c = "K";
        if (c) {
          const p = rgb[c], o = i * 4;
          d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
        }
      }
    }
    for (const q of post) {
      const o = (q[1] * S + q[0]) * 4, p = rgb[q[2]];
      d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  }

  return function(frame = 0) {
    main.fill("");
    post.length = 0;
    g = main;
    const f = ((frame % 48) + 48) % 48;
    scene(f, f * Math.PI / 24);
    flush();
    return canvas;
  };
})();
return kyubi_fox_16bit;
},
assassin: function(){
const assassin_16bit = (() => {
  // 暗殺者　12fps・48コマ
  const _S = 72;
  const _N = 48;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = _S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(_S, _S);
  const data = img.data;
  const _PAL = [[0,0,0],[18,13,26],[255,254,253],[31,27,43],[51,45,69],[83,75,110],[127,118,161],[153,26,46],[217,43,63],[255,105,120],[242,204,176],[199,151,121]];
  const K=1,W=2,B=3,D=4,M=5,A=6,R=7,E=8,C=9,F=10,f=11;
  const grid = new Uint8Array(_S * _S);
  const _L = new Uint8Array(_S * _S);
  const _T = new Uint8Array(_S * _S);

  function clr() { _L.fill(0); }
  function pset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    _L[iy * _S + ix] = c;
  }
  function gset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    grid[iy * _S + ix] = c;
  }
  function rect(x, y, w, h, c) {
    const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(_S, Math.round(x + w)), y1 = Math.min(_S, Math.round(y + h));
    for (let j = y0; j < y1; j++) {
      const r = j * _S;
      for (let i = x0; i < x1; i++) _L[r + i] = c;
    }
  }
  function rbox(x, y, w, h, rad, fn) {
    const x0 = Math.round(x), y0 = Math.round(y), x1 = x0 + Math.round(w) - 1, y1 = y0 + Math.round(h) - 1;
    const r = Math.min(rad, (x1 - x0) / 2, (y1 - y0) / 2);
    for (let j = y0; j <= y1; j++) {
      if (j < 0 || j >= _S) continue;
      for (let i = x0; i <= x1; i++) {
        if (i < 0 || i >= _S) continue;
        const dx = i < x0 + r ? x0 + r - i : (i > x1 - r ? i - (x1 - r) : 0);
        const dy = j < y0 + r ? y0 + r - j : (j > y1 - r ? j - (y1 - r) : 0);
        if (dx * dx + dy * dy <= r * r + 0.35) {
          const c = typeof fn === "function" ? fn((i - x0) / Math.max(1, x1 - x0), (j - y0) / Math.max(1, y1 - y0), i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function ell(cx, cy, rx, ry, fn) {
    const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(_S - 1, Math.ceil(cx + rx + 1));
    const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(_S - 1, Math.ceil(cy + ry + 1));
    for (let j = y0; j <= y1; j++) {
      const ny = (j - cy) / ry;
      for (let i = x0; i <= x1; i++) {
        const nx = (i - cx) / rx;
        const nd = nx * nx + ny * ny;
        if (nd <= 1.0) {
          const c = typeof fn === "function" ? fn(nx, ny, nd, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function cap(x1, y1, x2, y2, rad, fn) {
    const bx = x2 - x1, by = y2 - y1, l2 = bx * bx + by * by;
    const minX = Math.max(0, Math.floor(Math.min(x1, x2) - rad - 1));
    const maxX = Math.min(_S - 1, Math.ceil(Math.max(x1, x2) + rad + 1));
    const minY = Math.max(0, Math.floor(Math.min(y1, y2) - rad - 1));
    const maxY = Math.min(_S - 1, Math.ceil(Math.max(y1, y2) + rad + 1));
    for (let j = minY; j <= maxY; j++) {
      for (let i = minX; i <= maxX; i++) {
        const pu = l2 > 0 ? Math.max(0, Math.min(1, ((i - x1) * bx + (j - y1) * by) / l2)) : 0;
        const px = x1 + bx * pu, py = y1 + by * pu;
        const dx = i - px, dy = j - py, pd = Math.hypot(dx, dy);
        if (pd <= rad) {
          const c = typeof fn === "function" ? fn(pu, pd / Math.max(0.5, rad), dx, dy, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function poly(pts, fn) {
    let minX = _S, maxX = 0, minY = _S, maxY = 0;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    const x0 = Math.max(0, Math.floor(minX)), x1 = Math.min(_S - 1, Math.ceil(maxX));
    const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(_S - 1, Math.ceil(maxY));
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        let inside = false;
        for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
          const xa = pts[a][0], ya = pts[a][1], xb = pts[b][0], yb = pts[b][1];
          if ((ya > j) !== (yb > j) && i < (xb - xa) * (j - ya) / (yb - ya) + xa) inside = !inside;
        }
        if (inside) {
          const c = typeof fn === "function" ? fn((i - minX) / w, (j - minY) / h, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function line(x1, y1, x2, y2, c) {
    let ix1 = Math.round(x1), iy1 = Math.round(y1);
    const ix2 = Math.round(x2), iy2 = Math.round(y2);
    const dx = Math.abs(ix2 - ix1), dy = Math.abs(iy2 - iy1);
    const sx = ix1 < ix2 ? 1 : -1, sy = iy1 < iy2 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      pset(ix1, iy1, c);
      if (ix1 === ix2 && iy1 === iy2) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix1 += sx; }
      if (e2 < dx) { err += dx; iy1 += sy; }
    }
  }
  function stamp(x, y, rows, map, target) {
    const buf = target || _L;
    const ox = Math.round(x), oy = Math.round(y);
    for (let j = 0; j < rows.length; j++) {
      const py = oy + j;
      if (py < 0 || py >= _S) continue;
      const s = rows[j];
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === ".") continue;
        const c = map[ch];
        if (!c) continue;
        const px = ox + i;
        if (px < 0 || px >= _S) continue;
        buf[py * _S + px] = c;
      }
    }
  }
  function commit(outC = K) {
    if (outC) {
      _T.set(_L);
      for (let j = 1; j < _S - 1; j++) {
        const r = j * _S;
        for (let i = 1; i < _S - 1; i++) {
          const idx = r + i;
          if (_L[idx]) continue;
          if (_L[idx - 1] || _L[idx + 1] || _L[idx - _S] || _L[idx + _S]) _T[idx] = outC;
        }
      }
      for (let i = 0; i < _S * _S; i++) if (_T[i]) grid[i] = _T[i];
    } else {
      for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    }
    _L.fill(0);
  }
  function commitRaw() {
    for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    _L.fill(0);
  }
  function commitWave(fn, outC = K) {
    _T.fill(0);
    for (let j = 0; j < _S; j++) {
      for (let i = 0; i < _S; i++) {
        const c = _L[j * _S + i];
        if (!c) continue;
        const off = fn(i, j);
        const nx = i + Math.round(off[0]), ny = j + Math.round(off[1]);
        if (nx >= 0 && ny >= 0 && nx < _S && ny < _S) _T[ny * _S + nx] = c;
      }
    }
    _L.set(_T);
    commit(outC);
  }
  function chibiEyes(cx, cy, blink, iris, irisHi, pupil = K, blush = 0, mouth = 0, angry = 0, happy = 0) {
    const ix = Math.round(cx), iy = Math.round(cy);
    if (blush) {
      for (const [bx, by] of [[ix - 9, iy + 5], [ix - 8, iy + 5], [ix - 7, iy + 5], [ix + 6, iy + 5], [ix + 7, iy + 5]]) {
        gset(bx, by, blush);
      }
    }
    if (blink) {
      for (const ex of [ix - 6, ix - 5, ix - 4, ix - 3, ix + 3, ix + 4, ix + 5]) gset(ex, iy + 2, K);
      gset(ix - 7, iy + 1, K); gset(ix + 6, iy + 1, K);
    } else if (happy) {
      gset(ix - 7, iy + 2, K); gset(ix - 6, iy + 1, K); gset(ix - 5, iy, K); gset(ix - 4, iy + 1, K); gset(ix - 3, iy + 2, K);
      gset(ix + 2, iy + 2, K); gset(ix + 3, iy + 1, K); gset(ix + 4, iy, K); gset(ix + 5, iy + 1, K); gset(ix + 6, iy + 2, K);
    } else {
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 3; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && (dx === 1 || dx === 2)) c = irisHi;
          if (dy === 1 && (dx === 1 || dx === 2)) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix - 6 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix - 7, iy - 1, K);
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 2; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && dx === 1) c = irisHi;
          if (dy === 1 && dx === 1) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix + 3 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix + 6, iy - 1, K);
      if (angry) {
        gset(ix - 7, iy - 3, K); gset(ix - 6, iy - 3, K); gset(ix - 5, iy - 2, K); gset(ix - 4, iy - 2, K); gset(ix - 3, iy - 1, K);
        gset(ix + 2, iy - 1, K); gset(ix + 3, iy - 2, K); gset(ix + 4, iy - 2, K); gset(ix + 5, iy - 3, K);
      }
    }
    if (mouth === 1) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 5, K);
    } else if (mouth === 2) {
      gset(ix - 1, iy + 5, K); gset(ix, iy + 5, K); gset(ix + 1, iy + 5, K);
      gset(ix - 1, iy + 6, blush || K); gset(ix, iy + 6, blush || K); gset(ix + 1, iy + 6, K);
      gset(ix, iy + 7, K);
    } else if (mouth === 3) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 6, K);
    }
  }
  function sparkle(cx, cy, r, c1, c2) {
    const ix = Math.round(cx), iy = Math.round(cy);
    for (let d0 = -r; d0 <= r; d0++) {
      gset(ix + d0, iy, Math.abs(d0) <= 1 ? c1 : c2);
      gset(ix, iy + d0, Math.abs(d0) <= 1 ? c1 : c2);
    }
    if (r >= 2) {
      gset(ix - 1, iy - 1, c2); gset(ix + 1, iy - 1, c2);
      gset(ix - 1, iy + 1, c2); gset(ix + 1, iy + 1, c2);
    }
  }
  function flush() {
    for (let i = 0; i < _S * _S; i++) {
      const c = grid[i];
      const o = i * 4;
      if (!c) {
        data[o] = data[o + 1] = data[o + 2] = data[o + 3] = 0;
      } else {
        const rgb = _PAL[c];
        data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  return function(frame = 0) {
    const t = ((frame % _N) + _N) % _N;
    const ph = t * Math.PI * 2 / _N;
    grid.fill(0);
    _L.fill(0);

    const dip = Math.round((0.5 - 0.5 * Math.cos(ph * 2)) * 2.4);
    const blink = t >= 30 && t <= 32;
    const cx = 37, hy = 29 + dip;

    // 1. Trailing red neck scarf tail swaying behind left!
    poly([
      [cx - 6, hy + 8], [cx - 31, hy + 11], [cx - 34, hy + 18], [cx - 12, hy + 15], [cx - 5, hy + 12]
    ], (vx, vy) => vy < 0.35 ? C : (vx < 0.4 ? R : E));
    commitWave((x, y) => {
      const f = Math.max(0, (cx - 6 - x) / 20);
      return [0, Math.sin(ph - f * 2.6) * f * 3.0];
    });

    // 2. Low crouched shinobi legs (grounded y=61!)
    // Back leg
    cap(cx + 4, 48 + Math.round(dip * 0.5), cx + 12, 54, 3.6, B);
    cap(cx + 12, 54, cx + 10, 60, 3.2, D);
    rbox(cx + 7, 58, 10, 4, 1, B);
    commit();
    // Front crouched leg
    cap(cx - 5, 48 + Math.round(dip * 0.5), cx - 12, 54, 3.9, D);
    cap(cx - 12, 54, cx - 9, 60, 3.5, B);
    rbox(cx - 12, 58, 11, 5, 1, (vx, vy) => vy < 0.35 ? M : B);
    // Red shin tie
    rect(cx - 12, 55, 7, 2, E);
    commit();

    // 3. Far bent arm (ready stance, NO weapons!)
    cap(cx + 8, 39 + dip, cx + 14, 44 + dip, 2.7, D);
    ell(cx + 14, 45 + dip, 2.8, 2.5, B);
    commit();

    // 4. Sleek black torso with vivid red waist sash!
    poly([
      [cx - 9, 36 + dip], [cx + 9, 36 + dip],
      [cx + 10, 51 + Math.round(dip * 0.5)], [cx - 10, 51 + Math.round(dip * 0.5)]
    ], (vx, vy) => vx < 0.35 ? M : (vx > 0.72 ? B : D));
    // Red diagonal sash & waist belt!
    rect(cx - 10, 46 + Math.round(dip * 0.5), 20, 4, E);
    line(cx - 10, 46 + Math.round(dip * 0.5), cx + 10, 46 + Math.round(dip * 0.5), C);
    line(cx - 7, 38 + dip, cx + 7, 45 + dip, R);
    commit();

    // 5. Near crouched arm
    cap(cx - 8, 39 + dip, cx - 13, 47 + dip, 3.0, (pu, pd, dx) => dx < -0.5 ? M : D);
    ell(cx - 12, 48 + dip, 3.0, 2.6, B);
    rect(cx - 14, 44 + dip, 6, 2, E);
    commit();

    // 6. Deep black pointed hood & shadowed face with sharp eyes + black cloth mask!
    poly([
      [cx - 14, hy + 8], [cx - 15, hy - 5], [cx - 6, hy - 14],
      [cx + 9, hy - 11], [cx + 13, hy - 2], [cx + 12, hy + 9], [cx, hy + 11]
    ], (vx, vy) => {
      if (vy < 0.25 && vx < 0.55) return M;
      if (vy < 0.45 && vx < 0.35) return A;
      return vx > 0.7 ? B : D;
    });
    // Dark recessed face opening
    ell(cx + 2, hy + 1, 8.6, 7.6, (nx, ny) => ny < -0.1 ? F : f);
    // Black cloth mask covering lower face/mouth!
    poly([[cx - 7, hy + 2], [cx + 11, hy + 2], [cx + 10, hy + 9], [cx - 5, hy + 9]],
      (vx, vy) => vy < 0.3 ? D : B);
    // Crisp hood front overhang edge
    line(cx - 7, hy - 4, cx + 9, hy - 4, B);
    commit();

    // Sharp intense eyes blinking!
    if (blink) {
      for (const ex of [cx - 3, cx - 2, cx - 1, cx + 4, cx + 5, cx + 6]) gset(ex, hy, K);
    } else {
      rect(cx - 3, hy - 1, 4, 3, K); gset(cx - 1, hy - 1, W); gset(cx - 2, hy + 1, C);
      rect(cx + 4, hy - 1, 3, 3, K); gset(cx + 5, hy - 1, W); gset(cx + 5, hy + 1, C);
      // Fierce angled brows
      line(cx - 4, hy - 3, cx, hy - 1, K);
      line(cx + 3, hy - 1, cx + 7, hy - 3, K);
    }
  
    return flush();
  };
})();
return assassin_16bit;
},
necromancer: function(){
const necromancer_16bit = (() => {
  // ネクロマンサー　12fps・48コマ
  const _S = 72;
  const _N = 48;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = _S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(_S, _S);
  const data = img.data;
  const _PAL = [[0,0,0],[20,12,31],[255,254,253],[34,24,51],[58,40,87],[98,66,143],[157,104,224],[232,228,218],[176,170,156],[201,212,235],[141,158,194],[66,245,158],[184,255,218]];
  const K=1,W=2,B=3,D=4,M=5,U=6,A=7,a=8,F=9,f=10,C=11,c=12;
  const grid = new Uint8Array(_S * _S);
  const _L = new Uint8Array(_S * _S);
  const _T = new Uint8Array(_S * _S);

  function clr() { _L.fill(0); }
  function pset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    _L[iy * _S + ix] = c;
  }
  function gset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    grid[iy * _S + ix] = c;
  }
  function rect(x, y, w, h, c) {
    const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(_S, Math.round(x + w)), y1 = Math.min(_S, Math.round(y + h));
    for (let j = y0; j < y1; j++) {
      const r = j * _S;
      for (let i = x0; i < x1; i++) _L[r + i] = c;
    }
  }
  function rbox(x, y, w, h, rad, fn) {
    const x0 = Math.round(x), y0 = Math.round(y), x1 = x0 + Math.round(w) - 1, y1 = y0 + Math.round(h) - 1;
    const r = Math.min(rad, (x1 - x0) / 2, (y1 - y0) / 2);
    for (let j = y0; j <= y1; j++) {
      if (j < 0 || j >= _S) continue;
      for (let i = x0; i <= x1; i++) {
        if (i < 0 || i >= _S) continue;
        const dx = i < x0 + r ? x0 + r - i : (i > x1 - r ? i - (x1 - r) : 0);
        const dy = j < y0 + r ? y0 + r - j : (j > y1 - r ? j - (y1 - r) : 0);
        if (dx * dx + dy * dy <= r * r + 0.35) {
          const c = typeof fn === "function" ? fn((i - x0) / Math.max(1, x1 - x0), (j - y0) / Math.max(1, y1 - y0), i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function ell(cx, cy, rx, ry, fn) {
    const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(_S - 1, Math.ceil(cx + rx + 1));
    const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(_S - 1, Math.ceil(cy + ry + 1));
    for (let j = y0; j <= y1; j++) {
      const ny = (j - cy) / ry;
      for (let i = x0; i <= x1; i++) {
        const nx = (i - cx) / rx;
        const nd = nx * nx + ny * ny;
        if (nd <= 1.0) {
          const c = typeof fn === "function" ? fn(nx, ny, nd, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function cap(x1, y1, x2, y2, rad, fn) {
    const bx = x2 - x1, by = y2 - y1, l2 = bx * bx + by * by;
    const minX = Math.max(0, Math.floor(Math.min(x1, x2) - rad - 1));
    const maxX = Math.min(_S - 1, Math.ceil(Math.max(x1, x2) + rad + 1));
    const minY = Math.max(0, Math.floor(Math.min(y1, y2) - rad - 1));
    const maxY = Math.min(_S - 1, Math.ceil(Math.max(y1, y2) + rad + 1));
    for (let j = minY; j <= maxY; j++) {
      for (let i = minX; i <= maxX; i++) {
        const pu = l2 > 0 ? Math.max(0, Math.min(1, ((i - x1) * bx + (j - y1) * by) / l2)) : 0;
        const px = x1 + bx * pu, py = y1 + by * pu;
        const dx = i - px, dy = j - py, pd = Math.hypot(dx, dy);
        if (pd <= rad) {
          const c = typeof fn === "function" ? fn(pu, pd / Math.max(0.5, rad), dx, dy, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function poly(pts, fn) {
    let minX = _S, maxX = 0, minY = _S, maxY = 0;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    const x0 = Math.max(0, Math.floor(minX)), x1 = Math.min(_S - 1, Math.ceil(maxX));
    const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(_S - 1, Math.ceil(maxY));
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        let inside = false;
        for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
          const xa = pts[a][0], ya = pts[a][1], xb = pts[b][0], yb = pts[b][1];
          if ((ya > j) !== (yb > j) && i < (xb - xa) * (j - ya) / (yb - ya) + xa) inside = !inside;
        }
        if (inside) {
          const c = typeof fn === "function" ? fn((i - minX) / w, (j - minY) / h, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function line(x1, y1, x2, y2, c) {
    let ix1 = Math.round(x1), iy1 = Math.round(y1);
    const ix2 = Math.round(x2), iy2 = Math.round(y2);
    const dx = Math.abs(ix2 - ix1), dy = Math.abs(iy2 - iy1);
    const sx = ix1 < ix2 ? 1 : -1, sy = iy1 < iy2 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      pset(ix1, iy1, c);
      if (ix1 === ix2 && iy1 === iy2) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix1 += sx; }
      if (e2 < dx) { err += dx; iy1 += sy; }
    }
  }
  function stamp(x, y, rows, map, target) {
    const buf = target || _L;
    const ox = Math.round(x), oy = Math.round(y);
    for (let j = 0; j < rows.length; j++) {
      const py = oy + j;
      if (py < 0 || py >= _S) continue;
      const s = rows[j];
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === ".") continue;
        const c = map[ch];
        if (!c) continue;
        const px = ox + i;
        if (px < 0 || px >= _S) continue;
        buf[py * _S + px] = c;
      }
    }
  }
  function commit(outC = K) {
    if (outC) {
      _T.set(_L);
      for (let j = 1; j < _S - 1; j++) {
        const r = j * _S;
        for (let i = 1; i < _S - 1; i++) {
          const idx = r + i;
          if (_L[idx]) continue;
          if (_L[idx - 1] || _L[idx + 1] || _L[idx - _S] || _L[idx + _S]) _T[idx] = outC;
        }
      }
      for (let i = 0; i < _S * _S; i++) if (_T[i]) grid[i] = _T[i];
    } else {
      for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    }
    _L.fill(0);
  }
  function commitRaw() {
    for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    _L.fill(0);
  }
  function commitWave(fn, outC = K) {
    _T.fill(0);
    for (let j = 0; j < _S; j++) {
      for (let i = 0; i < _S; i++) {
        const c = _L[j * _S + i];
        if (!c) continue;
        const off = fn(i, j);
        const nx = i + Math.round(off[0]), ny = j + Math.round(off[1]);
        if (nx >= 0 && ny >= 0 && nx < _S && ny < _S) _T[ny * _S + nx] = c;
      }
    }
    _L.set(_T);
    commit(outC);
  }
  function chibiEyes(cx, cy, blink, iris, irisHi, pupil = K, blush = 0, mouth = 0, angry = 0, happy = 0) {
    const ix = Math.round(cx), iy = Math.round(cy);
    if (blush) {
      for (const [bx, by] of [[ix - 9, iy + 5], [ix - 8, iy + 5], [ix - 7, iy + 5], [ix + 6, iy + 5], [ix + 7, iy + 5]]) {
        gset(bx, by, blush);
      }
    }
    if (blink) {
      for (const ex of [ix - 6, ix - 5, ix - 4, ix - 3, ix + 3, ix + 4, ix + 5]) gset(ex, iy + 2, K);
      gset(ix - 7, iy + 1, K); gset(ix + 6, iy + 1, K);
    } else if (happy) {
      gset(ix - 7, iy + 2, K); gset(ix - 6, iy + 1, K); gset(ix - 5, iy, K); gset(ix - 4, iy + 1, K); gset(ix - 3, iy + 2, K);
      gset(ix + 2, iy + 2, K); gset(ix + 3, iy + 1, K); gset(ix + 4, iy, K); gset(ix + 5, iy + 1, K); gset(ix + 6, iy + 2, K);
    } else {
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 3; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && (dx === 1 || dx === 2)) c = irisHi;
          if (dy === 1 && (dx === 1 || dx === 2)) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix - 6 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix - 7, iy - 1, K);
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 2; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && dx === 1) c = irisHi;
          if (dy === 1 && dx === 1) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix + 3 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix + 6, iy - 1, K);
      if (angry) {
        gset(ix - 7, iy - 3, K); gset(ix - 6, iy - 3, K); gset(ix - 5, iy - 2, K); gset(ix - 4, iy - 2, K); gset(ix - 3, iy - 1, K);
        gset(ix + 2, iy - 1, K); gset(ix + 3, iy - 2, K); gset(ix + 4, iy - 2, K); gset(ix + 5, iy - 3, K);
      }
    }
    if (mouth === 1) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 5, K);
    } else if (mouth === 2) {
      gset(ix - 1, iy + 5, K); gset(ix, iy + 5, K); gset(ix + 1, iy + 5, K);
      gset(ix - 1, iy + 6, blush || K); gset(ix, iy + 6, blush || K); gset(ix + 1, iy + 6, K);
      gset(ix, iy + 7, K);
    } else if (mouth === 3) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 6, K);
    }
  }
  function sparkle(cx, cy, r, c1, c2) {
    const ix = Math.round(cx), iy = Math.round(cy);
    for (let d0 = -r; d0 <= r; d0++) {
      gset(ix + d0, iy, Math.abs(d0) <= 1 ? c1 : c2);
      gset(ix, iy + d0, Math.abs(d0) <= 1 ? c1 : c2);
    }
    if (r >= 2) {
      gset(ix - 1, iy - 1, c2); gset(ix + 1, iy - 1, c2);
      gset(ix - 1, iy + 1, c2); gset(ix + 1, iy + 1, c2);
    }
  }
  function flush() {
    for (let i = 0; i < _S * _S; i++) {
      const c = grid[i];
      const o = i * 4;
      if (!c) {
        data[o] = data[o + 1] = data[o + 2] = data[o + 3] = 0;
      } else {
        const rgb = _PAL[c];
        data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  return function(frame = 0) {
    const t = ((frame % _N) + _N) % _N;
    const ph = t * Math.PI * 2 / _N;
    grid.fill(0);
    _L.fill(0);

    const raise = Math.round(Math.sin(ph) * 2.4);
    const glow = 0.5 + 0.5 * Math.sin(ph * 2);
    const cx = 36, hy = 26;

    // 1. Long tattered black-purple cloak swaying at hem
    poly([
      [cx - 11, 35], [cx + 10, 35],
      [cx + 16, 61], [cx + 9, 59], [cx + 3, 62],
      [cx - 3, 59], [cx - 10, 62], [cx - 18, 59], [cx - 16, 48]
    ], (vx, vy) => {
      if (vy > 0.85) return B;
      if (vx < 0.3 && vy < 0.7) return M;
      return vx > 0.7 ? B : D;
    });
    commitWave((x, y) => {
      const f = Math.max(0, (y - 35) / 26);
      return [Math.sin(ph - f * 2.5) * f * 2.4, 0];
    });

    // 2. Bone ornament collar across shoulders!
    for (const [bx, by] of [[cx - 9, 36], [cx - 4, 38], [cx + 1, 39], [cx + 6, 38], [cx + 10, 36]]) {
      ell(bx, by, 3.0, 2.3, (nx, ny) => ny < -0.2 ? A : a);
    }
    // Tiny center skull pendant
    ell(cx + 1, 41, 3.0, 2.8, A);
    pset(cx, 41, K); pset(cx + 2, 41, K);
    commit();

    // 3. Raised gesturing pale hand (NO staff!)
    cap(cx + 7, 39, cx + 17, 35 + raise, 3.0, D);
    ell(cx + 18, 34 + raise, 3.0, 2.6, (nx, ny) => ny < 0 ? F : f);
    commit();
    // Eerie tiny soul wisp above raised hand
    if (glow > 0.35) sparkle(cx + 19, 27 + raise, glow > 0.7 ? 2 : 1, c, C);

    // 4. Near draped sleeve arm
    cap(cx - 9, 38, cx - 14, 48, 3.2, M);
    ell(cx - 14, 49, 2.7, 2.4, f);
    commit();

    // 5. Deep pointed black-purple hood enclosing pale bluish face!
    poly([
      [cx - 15, hy + 10], [cx - 16, hy - 5], [cx - 7, hy - 15],
      [cx + 10, hy - 12], [cx + 14, hy - 2], [cx + 13, hy + 10], [cx, hy + 12]
    ], (vx, vy) => {
      if (vy < 0.25 && vx < 0.5) return U;
      if (vy < 0.45 && vx < 0.35) return M;
      return vx > 0.68 ? B : D;
    });
    // Deep shadowed interior opening + pale bluish face peeking
    ell(cx + 2, hy + 2, 8.2, 7.6, (nx, ny) => ny < -0.45 ? B : (nx > 0.55 || ny > 0.65 ? f : F));
    // Soft deep hood brow shadow over top of face
    poly([[cx - 8, hy - 5], [cx + 11, hy - 5], [cx + 9, hy - 2], [cx - 6, hy - 2]], B);
    commit();

    // Fierce glowing emerald eyes with crisp dark sockets under hood! (gset directly onto grid!)
    for (const [ex, ew] of [[cx - 4, 4], [cx + 4, 3]]) {
      for (let dy = -1; dy <= 2; dy++) for (let dx = -1; dx <= ew; dx++) gset(ex + dx, hy + dy, K);
      for (let dy = 0; dy <= 1; dy++) for (let dx = 0; dx < ew; dx++) gset(ex + dx, hy + dy, glow > 0.5 ? c : C);
      gset(ex + 1, hy, W);
    }
    // Faint grim line mouth
    gset(cx + 1, hy + 5, K); gset(cx + 2, hy + 5, K);
  
    return flush();
  };
})();
return necromancer_16bit;
},
elderdragon: function(){
const elderdragon_16bit = (() => {
  // 古竜　12fps・48コマ
  const _S = 76;
  const _N = 48;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = _S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(_S, _S);
  const data = img.data;
  const _PAL = [[0,0,0],[36,15,24],[255,254,253],[94,20,38],[143,34,52],[196,58,69],[201,136,32],[255,211,84],[255,244,168],[220,230,242],[159,176,201]];
  const K=1,W=2,R=3,E=4,C=5,G=6,Y=7,y=8,S=9,s=10;
  const grid = new Uint8Array(_S * _S);
  const _L = new Uint8Array(_S * _S);
  const _T = new Uint8Array(_S * _S);

  function clr() { _L.fill(0); }
  function pset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    _L[iy * _S + ix] = c;
  }
  function gset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    grid[iy * _S + ix] = c;
  }
  function rect(x, y, w, h, c) {
    const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(_S, Math.round(x + w)), y1 = Math.min(_S, Math.round(y + h));
    for (let j = y0; j < y1; j++) {
      const r = j * _S;
      for (let i = x0; i < x1; i++) _L[r + i] = c;
    }
  }
  function rbox(x, y, w, h, rad, fn) {
    const x0 = Math.round(x), y0 = Math.round(y), x1 = x0 + Math.round(w) - 1, y1 = y0 + Math.round(h) - 1;
    const r = Math.min(rad, (x1 - x0) / 2, (y1 - y0) / 2);
    for (let j = y0; j <= y1; j++) {
      if (j < 0 || j >= _S) continue;
      for (let i = x0; i <= x1; i++) {
        if (i < 0 || i >= _S) continue;
        const dx = i < x0 + r ? x0 + r - i : (i > x1 - r ? i - (x1 - r) : 0);
        const dy = j < y0 + r ? y0 + r - j : (j > y1 - r ? j - (y1 - r) : 0);
        if (dx * dx + dy * dy <= r * r + 0.35) {
          const c = typeof fn === "function" ? fn((i - x0) / Math.max(1, x1 - x0), (j - y0) / Math.max(1, y1 - y0), i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function ell(cx, cy, rx, ry, fn) {
    const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(_S - 1, Math.ceil(cx + rx + 1));
    const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(_S - 1, Math.ceil(cy + ry + 1));
    for (let j = y0; j <= y1; j++) {
      const ny = (j - cy) / ry;
      for (let i = x0; i <= x1; i++) {
        const nx = (i - cx) / rx;
        const nd = nx * nx + ny * ny;
        if (nd <= 1.0) {
          const c = typeof fn === "function" ? fn(nx, ny, nd, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function cap(x1, y1, x2, y2, rad, fn) {
    const bx = x2 - x1, by = y2 - y1, l2 = bx * bx + by * by;
    const minX = Math.max(0, Math.floor(Math.min(x1, x2) - rad - 1));
    const maxX = Math.min(_S - 1, Math.ceil(Math.max(x1, x2) + rad + 1));
    const minY = Math.max(0, Math.floor(Math.min(y1, y2) - rad - 1));
    const maxY = Math.min(_S - 1, Math.ceil(Math.max(y1, y2) + rad + 1));
    for (let j = minY; j <= maxY; j++) {
      for (let i = minX; i <= maxX; i++) {
        const pu = l2 > 0 ? Math.max(0, Math.min(1, ((i - x1) * bx + (j - y1) * by) / l2)) : 0;
        const px = x1 + bx * pu, py = y1 + by * pu;
        const dx = i - px, dy = j - py, pd = Math.hypot(dx, dy);
        if (pd <= rad) {
          const c = typeof fn === "function" ? fn(pu, pd / Math.max(0.5, rad), dx, dy, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function poly(pts, fn) {
    let minX = _S, maxX = 0, minY = _S, maxY = 0;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    const x0 = Math.max(0, Math.floor(minX)), x1 = Math.min(_S - 1, Math.ceil(maxX));
    const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(_S - 1, Math.ceil(maxY));
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        let inside = false;
        for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
          const xa = pts[a][0], ya = pts[a][1], xb = pts[b][0], yb = pts[b][1];
          if ((ya > j) !== (yb > j) && i < (xb - xa) * (j - ya) / (yb - ya) + xa) inside = !inside;
        }
        if (inside) {
          const c = typeof fn === "function" ? fn((i - minX) / w, (j - minY) / h, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function line(x1, y1, x2, y2, c) {
    let ix1 = Math.round(x1), iy1 = Math.round(y1);
    const ix2 = Math.round(x2), iy2 = Math.round(y2);
    const dx = Math.abs(ix2 - ix1), dy = Math.abs(iy2 - iy1);
    const sx = ix1 < ix2 ? 1 : -1, sy = iy1 < iy2 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      pset(ix1, iy1, c);
      if (ix1 === ix2 && iy1 === iy2) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix1 += sx; }
      if (e2 < dx) { err += dx; iy1 += sy; }
    }
  }
  function stamp(x, y, rows, map, target) {
    const buf = target || _L;
    const ox = Math.round(x), oy = Math.round(y);
    for (let j = 0; j < rows.length; j++) {
      const py = oy + j;
      if (py < 0 || py >= _S) continue;
      const s = rows[j];
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === ".") continue;
        const c = map[ch];
        if (!c) continue;
        const px = ox + i;
        if (px < 0 || px >= _S) continue;
        buf[py * _S + px] = c;
      }
    }
  }
  function commit(outC = K) {
    if (outC) {
      _T.set(_L);
      for (let j = 1; j < _S - 1; j++) {
        const r = j * _S;
        for (let i = 1; i < _S - 1; i++) {
          const idx = r + i;
          if (_L[idx]) continue;
          if (_L[idx - 1] || _L[idx + 1] || _L[idx - _S] || _L[idx + _S]) _T[idx] = outC;
        }
      }
      for (let i = 0; i < _S * _S; i++) if (_T[i]) grid[i] = _T[i];
    } else {
      for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    }
    _L.fill(0);
  }
  function commitRaw() {
    for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    _L.fill(0);
  }
  function commitWave(fn, outC = K) {
    _T.fill(0);
    for (let j = 0; j < _S; j++) {
      for (let i = 0; i < _S; i++) {
        const c = _L[j * _S + i];
        if (!c) continue;
        const off = fn(i, j);
        const nx = i + Math.round(off[0]), ny = j + Math.round(off[1]);
        if (nx >= 0 && ny >= 0 && nx < _S && ny < _S) _T[ny * _S + nx] = c;
      }
    }
    _L.set(_T);
    commit(outC);
  }
  function chibiEyes(cx, cy, blink, iris, irisHi, pupil = K, blush = 0, mouth = 0, angry = 0, happy = 0) {
    const ix = Math.round(cx), iy = Math.round(cy);
    if (blush) {
      for (const [bx, by] of [[ix - 9, iy + 5], [ix - 8, iy + 5], [ix - 7, iy + 5], [ix + 6, iy + 5], [ix + 7, iy + 5]]) {
        gset(bx, by, blush);
      }
    }
    if (blink) {
      for (const ex of [ix - 6, ix - 5, ix - 4, ix - 3, ix + 3, ix + 4, ix + 5]) gset(ex, iy + 2, K);
      gset(ix - 7, iy + 1, K); gset(ix + 6, iy + 1, K);
    } else if (happy) {
      gset(ix - 7, iy + 2, K); gset(ix - 6, iy + 1, K); gset(ix - 5, iy, K); gset(ix - 4, iy + 1, K); gset(ix - 3, iy + 2, K);
      gset(ix + 2, iy + 2, K); gset(ix + 3, iy + 1, K); gset(ix + 4, iy, K); gset(ix + 5, iy + 1, K); gset(ix + 6, iy + 2, K);
    } else {
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 3; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && (dx === 1 || dx === 2)) c = irisHi;
          if (dy === 1 && (dx === 1 || dx === 2)) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix - 6 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix - 7, iy - 1, K);
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 2; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && dx === 1) c = irisHi;
          if (dy === 1 && dx === 1) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix + 3 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix + 6, iy - 1, K);
      if (angry) {
        gset(ix - 7, iy - 3, K); gset(ix - 6, iy - 3, K); gset(ix - 5, iy - 2, K); gset(ix - 4, iy - 2, K); gset(ix - 3, iy - 1, K);
        gset(ix + 2, iy - 1, K); gset(ix + 3, iy - 2, K); gset(ix + 4, iy - 2, K); gset(ix + 5, iy - 3, K);
      }
    }
    if (mouth === 1) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 5, K);
    } else if (mouth === 2) {
      gset(ix - 1, iy + 5, K); gset(ix, iy + 5, K); gset(ix + 1, iy + 5, K);
      gset(ix - 1, iy + 6, blush || K); gset(ix, iy + 6, blush || K); gset(ix + 1, iy + 6, K);
      gset(ix, iy + 7, K);
    } else if (mouth === 3) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 6, K);
    }
  }
  function sparkle(cx, cy, r, c1, c2) {
    const ix = Math.round(cx), iy = Math.round(cy);
    for (let d0 = -r; d0 <= r; d0++) {
      gset(ix + d0, iy, Math.abs(d0) <= 1 ? c1 : c2);
      gset(ix, iy + d0, Math.abs(d0) <= 1 ? c1 : c2);
    }
    if (r >= 2) {
      gset(ix - 1, iy - 1, c2); gset(ix + 1, iy - 1, c2);
      gset(ix - 1, iy + 1, c2); gset(ix + 1, iy + 1, c2);
    }
  }
  function flush() {
    for (let i = 0; i < _S * _S; i++) {
      const c = grid[i];
      const o = i * 4;
      if (!c) {
        data[o] = data[o + 1] = data[o + 2] = data[o + 3] = 0;
      } else {
        const rgb = _PAL[c];
        data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  return function(frame = 0) {
    const t = ((frame % _N) + _N) % _N;
    const ph = t * Math.PI * 2 / _N;
    grid.fill(0);
    _L.fill(0);

    const flap = Math.sin(ph) * 3.8;
    const breath = Math.round(Math.sin(ph - 0.5) * 1.3);
    const tWag = Math.sin(ph) * 2.5;
    const cx = 37, cy = 41;

    // 1. Thick curling dragon tail (extending left-rear)
    let px = cx - 8, py = cy + 10;
    for (let k = 1; k <= 8; k++) {
      const f = k / 8;
      const nx = cx - 8 - f * 23;
      const ny = cy + 11 + Math.sin(f * Math.PI * 1.1) * 5 - f * 7 + tWag * f;
      cap(px, py, nx, ny, 5.2 - f * 3.2, (pu, pd, dx, dy) => dy < -1 ? C : (dy > 1 ? R : E));
      px = nx; py = ny;
    }
    // Gold tail spade
    poly([[px - 5, py], [px, py - 4], [px + 2, py + 3]], Y);
    commit();

    // 2. Giant wings (behind body, flapping slowly)
    const wf = Math.round(flap);
    // Far wing
    poly([
      [cx + 1, cy - 8], [cx + 12, cy - 26 - Math.round(wf * 0.7)],
      [cx + 22, cy - 18 - wf], [cx + 15, cy - 4]
    ], (vx, vy) => vy < 0.3 ? G : R);
    commit();
    // Near giant wing
    poly([
      [cx - 3, cy - 8], [cx - 21, cy - 29 - wf], [cx - 31, cy - 16 - wf],
      [cx - 24, cy - 8], [cx - 21, cy + 3], [cx - 12, cy - 3], [cx - 4, cy + 2]
    ], (vx, vy) => {
      if (vy < 0.22 && vx > 0.2) return Y;
      if (vy > 0.7) return R;
      return vx < 0.38 ? E : G;
    });
    cap(cx - 4, cy - 8, cx - 21, cy - 28 - wf, 1.8, (pu, pd) => pd < 0.4 ? C : R);
    line(cx - 14, cy - 16 - Math.round(wf * 0.5), cx - 21, cy + 2, R);
    line(cx - 9, cy - 10, cx - 12, cy - 3, R);
    commit();

    // 3. Sturdy dragon body + gold plated belly
    ell(cx - 2, cy + 4 + breath * 0.4, 13.5, 13.0, (nx, ny) => {
      if (nx > 0.12 && ny > -0.45) return ny > 0.4 ? G : (ny < 0 ? y : Y);
      if (ny < -0.3 && nx < 0.1) return C;
      return ny > 0.5 ? R : E;
    });
    // Belly plate lines
    for (const dy of [-2, 3, 8, 12]) line(cx + 1, cy + dy + breath * 0.4, cx + 10, cy + dy + breath * 0.4, G);
    commit();

    // 4. Sturdy dragon legs + gold claws (y=62)
    cap(cx + 4, cy + 12, cx + 9, 57, 4.2, E);
    ell(cx + 11, 59, 5.2, 3.2, (nx, ny) => ny < 0 ? E : R);
    pset(cx + 15, 60, y); pset(cx + 13, 61, Y);
    commit();
    cap(cx - 7, cy + 11, cx - 5, 58, 4.8, (pu, pd, dx) => dx < -0.6 ? C : E);
    ell(cx - 3, 60, 5.8, 3.5, (nx, ny) => ny < -0.2 ? C : (ny > 0.4 ? R : E));
    pset(cx + 2, 60, y); pset(cx + 1, 61, Y);
    commit();

    // 5. Regal neck + cute-noble Elder Dragon head (facing right!)
    const hx = cx + 9, hy = cy - 15 + breath;
    cap(cx + 2, cy - 4, hx - 2, hy + 4, 7.2, (pu, pd, dx) => dx > 2.5 ? Y : (dx < -2 ? C : E));
    commit();
    // Long sweeping golden horns
    cap(hx - 4, hy - 6, hx - 16, hy - 14, 2.2, (pu, pd) => pd < 0.4 ? y : G);
    cap(hx + 2, hy - 7, hx - 7, hy - 17, 1.8, Y);
    commit();
    // White beard-like chin spikes!
    poly([[hx - 2, hy + 4], [hx - 7, hy + 15], [hx + 1, hy + 9]], S);
    poly([[hx + 2, hy + 5], [hx + 1, hy + 16], [hx + 7, hy + 7]], (vx, vy) => vx < 0.45 ? W : S);
    poly([[hx + 7, hy + 4], [hx + 12, hy + 11], [hx + 12, hy + 3]], s);
    commit();
    // Dragon snout & head
    ell(hx + 1, hy - 1, 9.5, 8.0, (nx, ny) => ny < -0.3 ? C : (ny > 0.5 ? R : E));
    rbox(hx + 4, hy - 3, 12, 7, 3, (vx, vy) => vy < 0.35 ? C : (vy > 0.7 ? R : E));
    // Wise golden eye + nostril
    rect(hx + 1, hy - 4, 4, 4, Y); pset(hx + 3, hy - 3, K); pset(hx + 3, hy - 2, K); pset(hx + 2, hy - 3, W);
    pset(hx + 12, hy - 1, R);
    line(hx + 5, hy + 2, hx + 14, hy + 2, R);
    // White bushy brow tuft
    line(hx - 1, hy - 6, hx + 5, hy - 6, W);
    line(hx, hy - 5, hx + 4, hy - 5, S);
    commit();
  
    return flush();
  };
})();
return elderdragon_16bit;
},
fallenangel: function(){
const fallenangel_16bit = (() => {
  // 堕天使　12fps・48コマ
  const _S = 74;
  const _N = 48;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = _S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(_S, _S);
  const data = img.data;
  const _PAL = [[0,0,0],[20,14,31],[255,254,253],[29,25,43],[51,44,71],[84,74,115],[132,120,168],[188,198,222],[126,139,168],[240,226,238],[194,174,194],[230,245,255],[158,197,230],[136,104,219]];
  const K=1,W=2,B=3,D=4,M=5,A=6,S=7,s=8,F=9,f=10,H=11,h=12,V=13;
  const grid = new Uint8Array(_S * _S);
  const _L = new Uint8Array(_S * _S);
  const _T = new Uint8Array(_S * _S);

  function clr() { _L.fill(0); }
  function pset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    _L[iy * _S + ix] = c;
  }
  function gset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    grid[iy * _S + ix] = c;
  }
  function rect(x, y, w, h, c) {
    const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(_S, Math.round(x + w)), y1 = Math.min(_S, Math.round(y + h));
    for (let j = y0; j < y1; j++) {
      const r = j * _S;
      for (let i = x0; i < x1; i++) _L[r + i] = c;
    }
  }
  function rbox(x, y, w, h, rad, fn) {
    const x0 = Math.round(x), y0 = Math.round(y), x1 = x0 + Math.round(w) - 1, y1 = y0 + Math.round(h) - 1;
    const r = Math.min(rad, (x1 - x0) / 2, (y1 - y0) / 2);
    for (let j = y0; j <= y1; j++) {
      if (j < 0 || j >= _S) continue;
      for (let i = x0; i <= x1; i++) {
        if (i < 0 || i >= _S) continue;
        const dx = i < x0 + r ? x0 + r - i : (i > x1 - r ? i - (x1 - r) : 0);
        const dy = j < y0 + r ? y0 + r - j : (j > y1 - r ? j - (y1 - r) : 0);
        if (dx * dx + dy * dy <= r * r + 0.35) {
          const c = typeof fn === "function" ? fn((i - x0) / Math.max(1, x1 - x0), (j - y0) / Math.max(1, y1 - y0), i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function ell(cx, cy, rx, ry, fn) {
    const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(_S - 1, Math.ceil(cx + rx + 1));
    const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(_S - 1, Math.ceil(cy + ry + 1));
    for (let j = y0; j <= y1; j++) {
      const ny = (j - cy) / ry;
      for (let i = x0; i <= x1; i++) {
        const nx = (i - cx) / rx;
        const nd = nx * nx + ny * ny;
        if (nd <= 1.0) {
          const c = typeof fn === "function" ? fn(nx, ny, nd, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function cap(x1, y1, x2, y2, rad, fn) {
    const bx = x2 - x1, by = y2 - y1, l2 = bx * bx + by * by;
    const minX = Math.max(0, Math.floor(Math.min(x1, x2) - rad - 1));
    const maxX = Math.min(_S - 1, Math.ceil(Math.max(x1, x2) + rad + 1));
    const minY = Math.max(0, Math.floor(Math.min(y1, y2) - rad - 1));
    const maxY = Math.min(_S - 1, Math.ceil(Math.max(y1, y2) + rad + 1));
    for (let j = minY; j <= maxY; j++) {
      for (let i = minX; i <= maxX; i++) {
        const pu = l2 > 0 ? Math.max(0, Math.min(1, ((i - x1) * bx + (j - y1) * by) / l2)) : 0;
        const px = x1 + bx * pu, py = y1 + by * pu;
        const dx = i - px, dy = j - py, pd = Math.hypot(dx, dy);
        if (pd <= rad) {
          const c = typeof fn === "function" ? fn(pu, pd / Math.max(0.5, rad), dx, dy, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function poly(pts, fn) {
    let minX = _S, maxX = 0, minY = _S, maxY = 0;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    const x0 = Math.max(0, Math.floor(minX)), x1 = Math.min(_S - 1, Math.ceil(maxX));
    const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(_S - 1, Math.ceil(maxY));
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        let inside = false;
        for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
          const xa = pts[a][0], ya = pts[a][1], xb = pts[b][0], yb = pts[b][1];
          if ((ya > j) !== (yb > j) && i < (xb - xa) * (j - ya) / (yb - ya) + xa) inside = !inside;
        }
        if (inside) {
          const c = typeof fn === "function" ? fn((i - minX) / w, (j - minY) / h, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function line(x1, y1, x2, y2, c) {
    let ix1 = Math.round(x1), iy1 = Math.round(y1);
    const ix2 = Math.round(x2), iy2 = Math.round(y2);
    const dx = Math.abs(ix2 - ix1), dy = Math.abs(iy2 - iy1);
    const sx = ix1 < ix2 ? 1 : -1, sy = iy1 < iy2 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      pset(ix1, iy1, c);
      if (ix1 === ix2 && iy1 === iy2) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix1 += sx; }
      if (e2 < dx) { err += dx; iy1 += sy; }
    }
  }
  function stamp(x, y, rows, map, target) {
    const buf = target || _L;
    const ox = Math.round(x), oy = Math.round(y);
    for (let j = 0; j < rows.length; j++) {
      const py = oy + j;
      if (py < 0 || py >= _S) continue;
      const s = rows[j];
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === ".") continue;
        const c = map[ch];
        if (!c) continue;
        const px = ox + i;
        if (px < 0 || px >= _S) continue;
        buf[py * _S + px] = c;
      }
    }
  }
  function commit(outC = K) {
    if (outC) {
      _T.set(_L);
      for (let j = 1; j < _S - 1; j++) {
        const r = j * _S;
        for (let i = 1; i < _S - 1; i++) {
          const idx = r + i;
          if (_L[idx]) continue;
          if (_L[idx - 1] || _L[idx + 1] || _L[idx - _S] || _L[idx + _S]) _T[idx] = outC;
        }
      }
      for (let i = 0; i < _S * _S; i++) if (_T[i]) grid[i] = _T[i];
    } else {
      for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    }
    _L.fill(0);
  }
  function commitRaw() {
    for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    _L.fill(0);
  }
  function commitWave(fn, outC = K) {
    _T.fill(0);
    for (let j = 0; j < _S; j++) {
      for (let i = 0; i < _S; i++) {
        const c = _L[j * _S + i];
        if (!c) continue;
        const off = fn(i, j);
        const nx = i + Math.round(off[0]), ny = j + Math.round(off[1]);
        if (nx >= 0 && ny >= 0 && nx < _S && ny < _S) _T[ny * _S + nx] = c;
      }
    }
    _L.set(_T);
    commit(outC);
  }
  function chibiEyes(cx, cy, blink, iris, irisHi, pupil = K, blush = 0, mouth = 0, angry = 0, happy = 0) {
    const ix = Math.round(cx), iy = Math.round(cy);
    if (blush) {
      for (const [bx, by] of [[ix - 9, iy + 5], [ix - 8, iy + 5], [ix - 7, iy + 5], [ix + 6, iy + 5], [ix + 7, iy + 5]]) {
        gset(bx, by, blush);
      }
    }
    if (blink) {
      for (const ex of [ix - 6, ix - 5, ix - 4, ix - 3, ix + 3, ix + 4, ix + 5]) gset(ex, iy + 2, K);
      gset(ix - 7, iy + 1, K); gset(ix + 6, iy + 1, K);
    } else if (happy) {
      gset(ix - 7, iy + 2, K); gset(ix - 6, iy + 1, K); gset(ix - 5, iy, K); gset(ix - 4, iy + 1, K); gset(ix - 3, iy + 2, K);
      gset(ix + 2, iy + 2, K); gset(ix + 3, iy + 1, K); gset(ix + 4, iy, K); gset(ix + 5, iy + 1, K); gset(ix + 6, iy + 2, K);
    } else {
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 3; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && (dx === 1 || dx === 2)) c = irisHi;
          if (dy === 1 && (dx === 1 || dx === 2)) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix - 6 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix - 7, iy - 1, K);
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 2; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && dx === 1) c = irisHi;
          if (dy === 1 && dx === 1) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix + 3 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix + 6, iy - 1, K);
      if (angry) {
        gset(ix - 7, iy - 3, K); gset(ix - 6, iy - 3, K); gset(ix - 5, iy - 2, K); gset(ix - 4, iy - 2, K); gset(ix - 3, iy - 1, K);
        gset(ix + 2, iy - 1, K); gset(ix + 3, iy - 2, K); gset(ix + 4, iy - 2, K); gset(ix + 5, iy - 3, K);
      }
    }
    if (mouth === 1) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 5, K);
    } else if (mouth === 2) {
      gset(ix - 1, iy + 5, K); gset(ix, iy + 5, K); gset(ix + 1, iy + 5, K);
      gset(ix - 1, iy + 6, blush || K); gset(ix, iy + 6, blush || K); gset(ix + 1, iy + 6, K);
      gset(ix, iy + 7, K);
    } else if (mouth === 3) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 6, K);
    }
  }
  function sparkle(cx, cy, r, c1, c2) {
    const ix = Math.round(cx), iy = Math.round(cy);
    for (let d0 = -r; d0 <= r; d0++) {
      gset(ix + d0, iy, Math.abs(d0) <= 1 ? c1 : c2);
      gset(ix, iy + d0, Math.abs(d0) <= 1 ? c1 : c2);
    }
    if (r >= 2) {
      gset(ix - 1, iy - 1, c2); gset(ix + 1, iy - 1, c2);
      gset(ix - 1, iy + 1, c2); gset(ix + 1, iy + 1, c2);
    }
  }
  function flush() {
    for (let i = 0; i < _S * _S; i++) {
      const c = grid[i];
      const o = i * 4;
      if (!c) {
        data[o] = data[o + 1] = data[o + 2] = data[o + 3] = 0;
      } else {
        const rgb = _PAL[c];
        data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  return function(frame = 0) {
    const t = ((frame % _N) + _N) % _N;
    const ph = t * Math.PI * 2 / _N;
    grid.fill(0);
    _L.fill(0);

    const bob = Math.round(Math.sin(ph) * 2.0);
    const flap = Math.sin(ph) * 2.6;
    const haloTilt = Math.sin(ph) * 0.14;
    const glow = 0.5 + 0.5 * Math.sin(ph * 2);
    const cx = 37, hy = 29 + bob;

    // 1. Large jet-black feathered wings (sweeping gracefully!)
    const wf = Math.round(flap);
    // Left (near) wide feathered wing
    poly([
      [cx - 4, hy + 11], [cx - 17, hy - 3 - wf], [cx - 29, hy - 1 - wf],
      [cx - 31, hy + 9 - Math.round(wf * 0.5)], [cx - 27, hy + 13],
      [cx - 24, hy + 20], [cx - 18, hy + 20], [cx - 15, hy + 26], [cx - 5, hy + 22]
    ], (vx, vy) => vy < 0.25 ? A : (vy < 0.5 ? M : (vy > 0.8 ? B : D)));
    // Feather notch lines
    line(cx - 26, hy + 8, cx - 18, hy + 12, B);
    line(cx - 22, hy + 16, cx - 14, hy + 16, B);
    commit();
    // Right (far) feathered wing
    poly([
      [cx + 4, hy + 11], [cx + 16, hy - 2 - wf], [cx + 28, hy + 1 - wf],
      [cx + 29, hy + 11 - Math.round(wf * 0.5)], [cx + 24, hy + 15],
      [cx + 21, hy + 22], [cx + 14, hy + 21], [cx + 10, hy + 25], [cx + 4, hy + 20]
    ], (vx, vy) => vy < 0.25 ? M : (vy > 0.72 ? B : D));
    line(cx + 24, hy + 9, cx + 16, hy + 12, B);
    commit();

    // 2. Cracked pale glowing halo overhead (tilts smoothly!)
    const hx0 = cx, hy0 = hy - 14;
    const steps = 28;
    for (let i = 0; i < steps; i++) {
      // Leave a visible crack gap near top-right!
      if (i === 5 || i === 6) continue;
      const a = i * Math.PI * 2 / steps;
      const lx = Math.cos(a) * 10.5, ly = Math.sin(a) * 3.1;
      const rx = hx0 + lx * Math.cos(haloTilt) - ly * Math.sin(haloTilt);
      const ry = hy0 + lx * Math.sin(haloTilt) + ly * Math.cos(haloTilt);
      pset(rx, ry, glow > 0.5 ? W : H);
      pset(rx, ry + 1, h);
    }
    // Small cracked fragment hovering slightly off!
    pset(hx0 + 5, hy0 - 5 + Math.round(Math.sin(ph * 2)), glow > 0.4 ? W : H);
    pset(hx0 + 6, hy0 - 4 + Math.round(Math.sin(ph * 2)), h);
    commit(D);

    // 3. Flowing black robe floating gracefully (tapered tip!)
    poly([
      [cx - 8, hy + 10], [cx + 8, hy + 10],
      [cx + 12, hy + 26], [cx + 5, hy + 30],
      [cx - 2, hy + 28], [cx - 9, hy + 32], [cx - 13, hy + 26]
    ], (vx, vy) => {
      if (vy > 0.88) return s;
      if (vx < 0.3 && vy < 0.6) return M;
      return vx > 0.68 ? B : D;
    });
    // Silver cross-like stole strip down center
    rect(cx - 1, hy + 12, 3, 18, S);
    rect(cx, hy + 14, 1, 14, s);
    commitWave((x, y) => {
      const f = Math.max(0, (y - (hy + 12)) / 24);
      return [Math.sin(ph - f * 2) * f * 1.8, 0];
    });

    // 4. Floating pale feet tips slightly peeking
    ell(cx + 3, hy + 31, 3.0, 2.0, B);
    ell(cx - 3, hy + 32, 3.2, 2.2, D);
    commit();

    // 5. Gently folded black-sleeved arms
    cap(cx - 8, hy + 14, cx - 4, hy + 21, 2.6, D);
    ell(cx - 2, hy + 21, 2.5, 2.2, F);
    commit();
    cap(cx + 7, hy + 14, cx + 3, hy + 20, 2.4, B);
    ell(cx + 2, hy + 20, 2.4, 2.2, f);
    commit();

    // 6. Chibi pale face + serene solemn violet eyes + dark bob hair
    ell(cx, hy, 11.2, 9.8, (nx, ny) => ny < -0.3 ? W : (nx > 0.65 || ny > 0.65 ? f : F));
    commit();
    const blink = t >= 26 && t <= 29;
    chibiEyes(cx + 1, hy + 1, blink, V, A, K, 0, 3);
    // Dark sleek hair
    ell(cx - 1, hy - 6.0, 12.0, 6.2, (nx, ny) => ny < -0.3 ? M : (ny < 0.1 ? D : B));
    poly([[cx - 12, hy - 4], [cx - 11, hy + 9], [cx - 7, hy + 5], [cx - 7, hy - 4]], D);
    poly([[cx - 6, hy - 6], [cx - 3, hy - 1], [cx + 1, hy - 6]], M);
    poly([[cx + 1, hy - 6], [cx + 5, hy - 1], [cx + 9, hy - 5]], B);
    for (let i = -5; i <= 2; i++) pset(cx + i, hy - 8, A);
    commit();
  
    return flush();
  };
})();
return fallenangel_16bit;
},
summoner: function(){
const summoner_16bit = (() => {
  // 召喚士　12fps・48コマ
  const _S = 72;
  const _N = 48;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = _S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(_S, _S);
  const data = img.data;
  const _PAL = [[0,0,0],[37,23,40],[255,254,253],[232,240,252],[184,204,235],[122,152,201],[40,94,184],[90,155,255],[28,60,120],[217,152,30],[255,211,84],[74,48,77],[117,78,122],[255,218,179],[230,165,126],[255,138,128],[217,251,255]];
  const K=1,W=2,A=3,B=4,C=5,U=6,u=7,d=8,G=9,Y=10,H=11,h=12,F=13,f=14,P=15,L=16;
  const grid = new Uint8Array(_S * _S);
  const _L = new Uint8Array(_S * _S);
  const _T = new Uint8Array(_S * _S);

  function clr() { _L.fill(0); }
  function pset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    _L[iy * _S + ix] = c;
  }
  function gset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    grid[iy * _S + ix] = c;
  }
  function rect(x, y, w, h, c) {
    const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(_S, Math.round(x + w)), y1 = Math.min(_S, Math.round(y + h));
    for (let j = y0; j < y1; j++) {
      const r = j * _S;
      for (let i = x0; i < x1; i++) _L[r + i] = c;
    }
  }
  function rbox(x, y, w, h, rad, fn) {
    const x0 = Math.round(x), y0 = Math.round(y), x1 = x0 + Math.round(w) - 1, y1 = y0 + Math.round(h) - 1;
    const r = Math.min(rad, (x1 - x0) / 2, (y1 - y0) / 2);
    for (let j = y0; j <= y1; j++) {
      if (j < 0 || j >= _S) continue;
      for (let i = x0; i <= x1; i++) {
        if (i < 0 || i >= _S) continue;
        const dx = i < x0 + r ? x0 + r - i : (i > x1 - r ? i - (x1 - r) : 0);
        const dy = j < y0 + r ? y0 + r - j : (j > y1 - r ? j - (y1 - r) : 0);
        if (dx * dx + dy * dy <= r * r + 0.35) {
          const c = typeof fn === "function" ? fn((i - x0) / Math.max(1, x1 - x0), (j - y0) / Math.max(1, y1 - y0), i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function ell(cx, cy, rx, ry, fn) {
    const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(_S - 1, Math.ceil(cx + rx + 1));
    const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(_S - 1, Math.ceil(cy + ry + 1));
    for (let j = y0; j <= y1; j++) {
      const ny = (j - cy) / ry;
      for (let i = x0; i <= x1; i++) {
        const nx = (i - cx) / rx;
        const nd = nx * nx + ny * ny;
        if (nd <= 1.0) {
          const c = typeof fn === "function" ? fn(nx, ny, nd, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function cap(x1, y1, x2, y2, rad, fn) {
    const bx = x2 - x1, by = y2 - y1, l2 = bx * bx + by * by;
    const minX = Math.max(0, Math.floor(Math.min(x1, x2) - rad - 1));
    const maxX = Math.min(_S - 1, Math.ceil(Math.max(x1, x2) + rad + 1));
    const minY = Math.max(0, Math.floor(Math.min(y1, y2) - rad - 1));
    const maxY = Math.min(_S - 1, Math.ceil(Math.max(y1, y2) + rad + 1));
    for (let j = minY; j <= maxY; j++) {
      for (let i = minX; i <= maxX; i++) {
        const pu = l2 > 0 ? Math.max(0, Math.min(1, ((i - x1) * bx + (j - y1) * by) / l2)) : 0;
        const px = x1 + bx * pu, py = y1 + by * pu;
        const dx = i - px, dy = j - py, pd = Math.hypot(dx, dy);
        if (pd <= rad) {
          const c = typeof fn === "function" ? fn(pu, pd / Math.max(0.5, rad), dx, dy, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function poly(pts, fn) {
    let minX = _S, maxX = 0, minY = _S, maxY = 0;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    const x0 = Math.max(0, Math.floor(minX)), x1 = Math.min(_S - 1, Math.ceil(maxX));
    const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(_S - 1, Math.ceil(maxY));
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        let inside = false;
        for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
          const xa = pts[a][0], ya = pts[a][1], xb = pts[b][0], yb = pts[b][1];
          if ((ya > j) !== (yb > j) && i < (xb - xa) * (j - ya) / (yb - ya) + xa) inside = !inside;
        }
        if (inside) {
          const c = typeof fn === "function" ? fn((i - minX) / w, (j - minY) / h, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function line(x1, y1, x2, y2, c) {
    let ix1 = Math.round(x1), iy1 = Math.round(y1);
    const ix2 = Math.round(x2), iy2 = Math.round(y2);
    const dx = Math.abs(ix2 - ix1), dy = Math.abs(iy2 - iy1);
    const sx = ix1 < ix2 ? 1 : -1, sy = iy1 < iy2 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      pset(ix1, iy1, c);
      if (ix1 === ix2 && iy1 === iy2) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix1 += sx; }
      if (e2 < dx) { err += dx; iy1 += sy; }
    }
  }
  function stamp(x, y, rows, map, target) {
    const buf = target || _L;
    const ox = Math.round(x), oy = Math.round(y);
    for (let j = 0; j < rows.length; j++) {
      const py = oy + j;
      if (py < 0 || py >= _S) continue;
      const s = rows[j];
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === ".") continue;
        const c = map[ch];
        if (!c) continue;
        const px = ox + i;
        if (px < 0 || px >= _S) continue;
        buf[py * _S + px] = c;
      }
    }
  }
  function commit(outC = K) {
    if (outC) {
      _T.set(_L);
      for (let j = 1; j < _S - 1; j++) {
        const r = j * _S;
        for (let i = 1; i < _S - 1; i++) {
          const idx = r + i;
          if (_L[idx]) continue;
          if (_L[idx - 1] || _L[idx + 1] || _L[idx - _S] || _L[idx + _S]) _T[idx] = outC;
        }
      }
      for (let i = 0; i < _S * _S; i++) if (_T[i]) grid[i] = _T[i];
    } else {
      for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    }
    _L.fill(0);
  }
  function commitRaw() {
    for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    _L.fill(0);
  }
  function commitWave(fn, outC = K) {
    _T.fill(0);
    for (let j = 0; j < _S; j++) {
      for (let i = 0; i < _S; i++) {
        const c = _L[j * _S + i];
        if (!c) continue;
        const off = fn(i, j);
        const nx = i + Math.round(off[0]), ny = j + Math.round(off[1]);
        if (nx >= 0 && ny >= 0 && nx < _S && ny < _S) _T[ny * _S + nx] = c;
      }
    }
    _L.set(_T);
    commit(outC);
  }
  function chibiEyes(cx, cy, blink, iris, irisHi, pupil = K, blush = 0, mouth = 0, angry = 0, happy = 0) {
    const ix = Math.round(cx), iy = Math.round(cy);
    if (blush) {
      for (const [bx, by] of [[ix - 9, iy + 5], [ix - 8, iy + 5], [ix - 7, iy + 5], [ix + 6, iy + 5], [ix + 7, iy + 5]]) {
        gset(bx, by, blush);
      }
    }
    if (blink) {
      for (const ex of [ix - 6, ix - 5, ix - 4, ix - 3, ix + 3, ix + 4, ix + 5]) gset(ex, iy + 2, K);
      gset(ix - 7, iy + 1, K); gset(ix + 6, iy + 1, K);
    } else if (happy) {
      gset(ix - 7, iy + 2, K); gset(ix - 6, iy + 1, K); gset(ix - 5, iy, K); gset(ix - 4, iy + 1, K); gset(ix - 3, iy + 2, K);
      gset(ix + 2, iy + 2, K); gset(ix + 3, iy + 1, K); gset(ix + 4, iy, K); gset(ix + 5, iy + 1, K); gset(ix + 6, iy + 2, K);
    } else {
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 3; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && (dx === 1 || dx === 2)) c = irisHi;
          if (dy === 1 && (dx === 1 || dx === 2)) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix - 6 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix - 7, iy - 1, K);
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 2; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && dx === 1) c = irisHi;
          if (dy === 1 && dx === 1) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix + 3 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix + 6, iy - 1, K);
      if (angry) {
        gset(ix - 7, iy - 3, K); gset(ix - 6, iy - 3, K); gset(ix - 5, iy - 2, K); gset(ix - 4, iy - 2, K); gset(ix - 3, iy - 1, K);
        gset(ix + 2, iy - 1, K); gset(ix + 3, iy - 2, K); gset(ix + 4, iy - 2, K); gset(ix + 5, iy - 3, K);
      }
    }
    if (mouth === 1) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 5, K);
    } else if (mouth === 2) {
      gset(ix - 1, iy + 5, K); gset(ix, iy + 5, K); gset(ix + 1, iy + 5, K);
      gset(ix - 1, iy + 6, blush || K); gset(ix, iy + 6, blush || K); gset(ix + 1, iy + 6, K);
      gset(ix, iy + 7, K);
    } else if (mouth === 3) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 6, K);
    }
  }
  function sparkle(cx, cy, r, c1, c2) {
    const ix = Math.round(cx), iy = Math.round(cy);
    for (let d0 = -r; d0 <= r; d0++) {
      gset(ix + d0, iy, Math.abs(d0) <= 1 ? c1 : c2);
      gset(ix, iy + d0, Math.abs(d0) <= 1 ? c1 : c2);
    }
    if (r >= 2) {
      gset(ix - 1, iy - 1, c2); gset(ix + 1, iy - 1, c2);
      gset(ix - 1, iy + 1, c2); gset(ix + 1, iy + 1, c2);
    }
  }
  function flush() {
    for (let i = 0; i < _S * _S; i++) {
      const c = grid[i];
      const o = i * 4;
      if (!c) {
        data[o] = data[o + 1] = data[o + 2] = data[o + 3] = 0;
      } else {
        const rgb = _PAL[c];
        data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  return function(frame = 0) {
    const t = ((frame % _N) + _N) % _N;
    const ph = t * Math.PI * 2 / _N;
    grid.fill(0);
    _L.fill(0);

    const bob = Math.sin(ph) * 2.0;
    const blink = t >= 22 && t <= 24;
    const cx = 33, hy = 25;

    // 1. Long flowing back hair
    poly([
      [cx - 13, hy - 2], [cx + 8, hy - 2], [cx + 7, hy + 20],
      [cx - 12, hy + 22], [cx - 15, hy + 10]
    ], (vx, vy) => vy < 0.3 ? h : H);
    commitWave((x, y) => {
      const f = Math.max(0, (y - hy) / 22);
      return [Math.sin(ph - f * 2) * f * 1.4, 0];
    });

    // 2. Small boots peeking beneath robe (y=61)
    rbox(cx - 8, 57, 8, 5, 2, d);
    rbox(cx + 1, 57, 8, 5, 2, d);
    commit();

    // 3. Long white & blue ceremonial robe (swaying hem!)
    poly([
      [cx - 9, 34], [cx + 9, 34],
      [cx + 14, 59], [cx + 4, 60], [cx - 14, 59], [cx - 16, 48]
    ], (vx, vy) => {
      if (vy > 0.87) return G;
      if (vy > 0.72) return vx > 0.65 ? d : U;
      if (vx > 0.68) return C;
      return vx < 0.3 ? W : A;
    });
    // Center ceremonial blue stole with gold diamond
    rect(cx - 3, 35, 7, 22, U);
    rect(cx - 2, 35, 3, 21, u);
    pset(cx, 43, Y); pset(cx - 1, 44, Y); pset(cx + 1, 44, Y); pset(cx, 45, G);
    // Gold sash
    rect(cx - 10, 44, 20, 2, Y);
    commitWave((x, y) => {
      const f = Math.max(0, (y - 34) / 26);
      return [Math.sin(ph - f * 2.2) * f * 1.8, 0];
    });

    // 4. Outstretched front arm & hand summoning the floating white orb!
    cap(cx + 6, 37, cx + 19, 39, 3.0, (pu, pd, dx, dy) => dy < -0.5 ? W : (dy > 0.8 ? C : A));
    // Flared blue sleeve cuff
    rbox(cx + 12, 36, 4, 7, 1, U);
    ell(cx + 20, 38, 2.8, 2.5, (nx, ny) => ny < 0 ? F : f);
    commit();

    // 5. Floating small white light orb above hand!
    const oy = 26 + Math.round(bob);
    const ox = cx + 21;
    ell(ox, oy, 5.2, 5.2, (nx, ny, nd) => nd < 0.35 ? W : (nd < 0.72 ? L : u));
    commit(U);
    if (t % 12 < 6) sparkle(ox, oy, 4, W, L);
    else sparkle(ox + 2, oy - 3, 2, W, L);

    // 6. Near tucked arm
    cap(cx - 8, 37, cx - 12, 46, 2.8, (pu, pd, dx) => dx < -0.5 ? W : B);
    ell(cx - 12, 47, 2.5, 2.3, F);
    commit();

    // 7. Chibi serene face + gold forehead circlet!
    ell(cx, hy, 11.4, 9.8, (nx, ny) => ny < -0.4 ? W : (nx > 0.65 || ny > 0.65 ? f : F));
    commit();
    chibiEyes(cx + 2, hy + 2, blink, U, u, K, P, 1);
    // Plum bangs
    ell(cx - 1, hy - 6.4, 12.2, 6.2, (nx, ny) => ny < -0.3 ? h : H);
    poly([[cx - 12, hy - 4], [cx - 10, hy + 3], [cx - 7, hy - 4]], h);
    poly([[cx - 6, hy - 6], [cx - 3, hy - 1], [cx + 1, hy - 6]], h);
    poly([[cx + 2, hy - 6], [cx + 6, hy - 1], [cx + 10, hy - 5]], H);
    // Gold forehead circlet with tiny blue gem!
    rect(cx - 10, hy - 6, 20, 2, Y);
    pset(cx + 2, hy - 5, u); pset(cx + 2, hy - 6, W);
    commit();
  
    return flush();
  };
})();
return summoner_16bit;
},
archdemon: function(){
const archdemon_16bit = (() => {
  // 大悪魔　12fps・48コマ
  const _S = 76;
  const _N = 48;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = _S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(_S, _S);
  const data = img.data;
  const _PAL = [[0,0,0],[28,11,22],[255,254,253],[112,18,34],[171,31,51],[224,58,67],[255,125,107],[33,28,43],[56,48,74],[87,76,112],[255,217,38],[255,247,168],[201,184,163],[125,110,94]];
  const K=1,W=2,R=3,E=4,C=5,P=6,B=7,D=8,M=9,Y=10,y=11,H=12,h=13;
  const grid = new Uint8Array(_S * _S);
  const _L = new Uint8Array(_S * _S);
  const _T = new Uint8Array(_S * _S);

  function clr() { _L.fill(0); }
  function pset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    _L[iy * _S + ix] = c;
  }
  function gset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    grid[iy * _S + ix] = c;
  }
  function rect(x, y, w, h, c) {
    const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(_S, Math.round(x + w)), y1 = Math.min(_S, Math.round(y + h));
    for (let j = y0; j < y1; j++) {
      const r = j * _S;
      for (let i = x0; i < x1; i++) _L[r + i] = c;
    }
  }
  function rbox(x, y, w, h, rad, fn) {
    const x0 = Math.round(x), y0 = Math.round(y), x1 = x0 + Math.round(w) - 1, y1 = y0 + Math.round(h) - 1;
    const r = Math.min(rad, (x1 - x0) / 2, (y1 - y0) / 2);
    for (let j = y0; j <= y1; j++) {
      if (j < 0 || j >= _S) continue;
      for (let i = x0; i <= x1; i++) {
        if (i < 0 || i >= _S) continue;
        const dx = i < x0 + r ? x0 + r - i : (i > x1 - r ? i - (x1 - r) : 0);
        const dy = j < y0 + r ? y0 + r - j : (j > y1 - r ? j - (y1 - r) : 0);
        if (dx * dx + dy * dy <= r * r + 0.35) {
          const c = typeof fn === "function" ? fn((i - x0) / Math.max(1, x1 - x0), (j - y0) / Math.max(1, y1 - y0), i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function ell(cx, cy, rx, ry, fn) {
    const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(_S - 1, Math.ceil(cx + rx + 1));
    const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(_S - 1, Math.ceil(cy + ry + 1));
    for (let j = y0; j <= y1; j++) {
      const ny = (j - cy) / ry;
      for (let i = x0; i <= x1; i++) {
        const nx = (i - cx) / rx;
        const nd = nx * nx + ny * ny;
        if (nd <= 1.0) {
          const c = typeof fn === "function" ? fn(nx, ny, nd, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function cap(x1, y1, x2, y2, rad, fn) {
    const bx = x2 - x1, by = y2 - y1, l2 = bx * bx + by * by;
    const minX = Math.max(0, Math.floor(Math.min(x1, x2) - rad - 1));
    const maxX = Math.min(_S - 1, Math.ceil(Math.max(x1, x2) + rad + 1));
    const minY = Math.max(0, Math.floor(Math.min(y1, y2) - rad - 1));
    const maxY = Math.min(_S - 1, Math.ceil(Math.max(y1, y2) + rad + 1));
    for (let j = minY; j <= maxY; j++) {
      for (let i = minX; i <= maxX; i++) {
        const pu = l2 > 0 ? Math.max(0, Math.min(1, ((i - x1) * bx + (j - y1) * by) / l2)) : 0;
        const px = x1 + bx * pu, py = y1 + by * pu;
        const dx = i - px, dy = j - py, pd = Math.hypot(dx, dy);
        if (pd <= rad) {
          const c = typeof fn === "function" ? fn(pu, pd / Math.max(0.5, rad), dx, dy, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function poly(pts, fn) {
    let minX = _S, maxX = 0, minY = _S, maxY = 0;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    const x0 = Math.max(0, Math.floor(minX)), x1 = Math.min(_S - 1, Math.ceil(maxX));
    const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(_S - 1, Math.ceil(maxY));
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        let inside = false;
        for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
          const xa = pts[a][0], ya = pts[a][1], xb = pts[b][0], yb = pts[b][1];
          if ((ya > j) !== (yb > j) && i < (xb - xa) * (j - ya) / (yb - ya) + xa) inside = !inside;
        }
        if (inside) {
          const c = typeof fn === "function" ? fn((i - minX) / w, (j - minY) / h, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function line(x1, y1, x2, y2, c) {
    let ix1 = Math.round(x1), iy1 = Math.round(y1);
    const ix2 = Math.round(x2), iy2 = Math.round(y2);
    const dx = Math.abs(ix2 - ix1), dy = Math.abs(iy2 - iy1);
    const sx = ix1 < ix2 ? 1 : -1, sy = iy1 < iy2 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      pset(ix1, iy1, c);
      if (ix1 === ix2 && iy1 === iy2) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix1 += sx; }
      if (e2 < dx) { err += dx; iy1 += sy; }
    }
  }
  function stamp(x, y, rows, map, target) {
    const buf = target || _L;
    const ox = Math.round(x), oy = Math.round(y);
    for (let j = 0; j < rows.length; j++) {
      const py = oy + j;
      if (py < 0 || py >= _S) continue;
      const s = rows[j];
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === ".") continue;
        const c = map[ch];
        if (!c) continue;
        const px = ox + i;
        if (px < 0 || px >= _S) continue;
        buf[py * _S + px] = c;
      }
    }
  }
  function commit(outC = K) {
    if (outC) {
      _T.set(_L);
      for (let j = 1; j < _S - 1; j++) {
        const r = j * _S;
        for (let i = 1; i < _S - 1; i++) {
          const idx = r + i;
          if (_L[idx]) continue;
          if (_L[idx - 1] || _L[idx + 1] || _L[idx - _S] || _L[idx + _S]) _T[idx] = outC;
        }
      }
      for (let i = 0; i < _S * _S; i++) if (_T[i]) grid[i] = _T[i];
    } else {
      for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    }
    _L.fill(0);
  }
  function commitRaw() {
    for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    _L.fill(0);
  }
  function commitWave(fn, outC = K) {
    _T.fill(0);
    for (let j = 0; j < _S; j++) {
      for (let i = 0; i < _S; i++) {
        const c = _L[j * _S + i];
        if (!c) continue;
        const off = fn(i, j);
        const nx = i + Math.round(off[0]), ny = j + Math.round(off[1]);
        if (nx >= 0 && ny >= 0 && nx < _S && ny < _S) _T[ny * _S + nx] = c;
      }
    }
    _L.set(_T);
    commit(outC);
  }
  function chibiEyes(cx, cy, blink, iris, irisHi, pupil = K, blush = 0, mouth = 0, angry = 0, happy = 0) {
    const ix = Math.round(cx), iy = Math.round(cy);
    if (blush) {
      for (const [bx, by] of [[ix - 9, iy + 5], [ix - 8, iy + 5], [ix - 7, iy + 5], [ix + 6, iy + 5], [ix + 7, iy + 5]]) {
        gset(bx, by, blush);
      }
    }
    if (blink) {
      for (const ex of [ix - 6, ix - 5, ix - 4, ix - 3, ix + 3, ix + 4, ix + 5]) gset(ex, iy + 2, K);
      gset(ix - 7, iy + 1, K); gset(ix + 6, iy + 1, K);
    } else if (happy) {
      gset(ix - 7, iy + 2, K); gset(ix - 6, iy + 1, K); gset(ix - 5, iy, K); gset(ix - 4, iy + 1, K); gset(ix - 3, iy + 2, K);
      gset(ix + 2, iy + 2, K); gset(ix + 3, iy + 1, K); gset(ix + 4, iy, K); gset(ix + 5, iy + 1, K); gset(ix + 6, iy + 2, K);
    } else {
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 3; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && (dx === 1 || dx === 2)) c = irisHi;
          if (dy === 1 && (dx === 1 || dx === 2)) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix - 6 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix - 7, iy - 1, K);
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 2; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && dx === 1) c = irisHi;
          if (dy === 1 && dx === 1) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix + 3 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix + 6, iy - 1, K);
      if (angry) {
        gset(ix - 7, iy - 3, K); gset(ix - 6, iy - 3, K); gset(ix - 5, iy - 2, K); gset(ix - 4, iy - 2, K); gset(ix - 3, iy - 1, K);
        gset(ix + 2, iy - 1, K); gset(ix + 3, iy - 2, K); gset(ix + 4, iy - 2, K); gset(ix + 5, iy - 3, K);
      }
    }
    if (mouth === 1) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 5, K);
    } else if (mouth === 2) {
      gset(ix - 1, iy + 5, K); gset(ix, iy + 5, K); gset(ix + 1, iy + 5, K);
      gset(ix - 1, iy + 6, blush || K); gset(ix, iy + 6, blush || K); gset(ix + 1, iy + 6, K);
      gset(ix, iy + 7, K);
    } else if (mouth === 3) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 6, K);
    }
  }
  function sparkle(cx, cy, r, c1, c2) {
    const ix = Math.round(cx), iy = Math.round(cy);
    for (let d0 = -r; d0 <= r; d0++) {
      gset(ix + d0, iy, Math.abs(d0) <= 1 ? c1 : c2);
      gset(ix, iy + d0, Math.abs(d0) <= 1 ? c1 : c2);
    }
    if (r >= 2) {
      gset(ix - 1, iy - 1, c2); gset(ix + 1, iy - 1, c2);
      gset(ix - 1, iy + 1, c2); gset(ix + 1, iy + 1, c2);
    }
  }
  function flush() {
    for (let i = 0; i < _S * _S; i++) {
      const c = grid[i];
      const o = i * 4;
      if (!c) {
        data[o] = data[o + 1] = data[o + 2] = data[o + 3] = 0;
      } else {
        const rgb = _PAL[c];
        data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  return function(frame = 0) {
    const t = ((frame % _N) + _N) % _N;
    const ph = t * Math.PI * 2 / _N;
    grid.fill(0);
    _L.fill(0);

    const flap = Math.sin(ph) * 3.4;
    const breath = Math.round(Math.sin(ph - 0.3) * 1.2);
    const cx = 38, cy = 38 + Math.round(breath * 0.5);

    // 1. Giant black bat wings (left & right!)
    const lw = Math.round(flap);
    poly([
      [cx - 6, cy - 2], [cx - 22, cy - 19 - lw], [cx - 33, cy - 11 - lw],
      [cx - 29, cy + 3 - Math.round(lw * 0.4)], [cx - 23, cy + 1],
      [cx - 20, cy + 11], [cx - 13, cy + 6], [cx - 9, cy + 13], [cx - 5, cy + 7]
    ], (vx, vy) => vy < 0.25 ? M : (vy > 0.72 ? B : D));
    cap(cx - 6, cy - 2, cx - 22, cy - 18 - lw, 1.5, (pu, pd) => pd < 0.4 ? M : D);
    cap(cx - 22, cy - 18 - lw, cx - 32, cy - 11 - lw, 1.2, M);
    line(cx - 16, cy - 9 - Math.round(lw * 0.5), cx - 20, cy + 10, B);
    line(cx - 12, cy - 4, cx - 10, cy + 11, B);
    commit();

    const rw = Math.round(flap * 0.9);
    poly([
      [cx + 6, cy - 2], [cx + 21, cy - 19 - rw], [cx + 32, cy - 11 - rw],
      [cx + 28, cy + 2 - Math.round(rw * 0.4)], [cx + 22, cy + 1],
      [cx + 19, cy + 10], [cx + 13, cy + 5], [cx + 9, cy + 12], [cx + 5, cy + 7]
    ], (vx, vy) => vy < 0.25 ? M : (vy > 0.72 ? B : D));
    cap(cx + 6, cy - 2, cx + 21, cy - 18 - rw, 1.5, M);
    cap(cx + 21, cy - 18 - rw, cx + 31, cy - 11 - rw, 1.2, D);
    line(cx + 16, cy - 9 - Math.round(rw * 0.5), cx + 19, cy + 9, B);
    commit();

    // 2. Whip tail curling out behind
    cap(cx - 6, cy + 14, cx - 18, cy + 20, 2.1, E);
    cap(cx - 18, cy + 20, cx - 24, cy + 14 + Math.round(flap * 0.4), 1.5, C);
    poly([[cx - 26, cy + 12], [cx - 22, cy + 10], [cx - 24, cy + 16]], R);
    commit();

    // 3. Sturdy digitigrade demon legs + hooves (y=65)
    cap(cx + 6, cy + 14, cx + 11, 57, 4.4, (pu, pd, dx) => dx < -0.5 ? E : R);
    rbox(cx + 8, 59, 9, 6, 1, D);
    commit();
    cap(cx - 5, cy + 14, cx - 9, 57, 4.8, (pu, pd, dx) => dx < -0.8 ? C : (dx > 0.8 ? R : E));
    rbox(cx - 12, 59, 10, 6, 1, (vx, vy) => vy < 0.35 ? M : B);
    commit();

    // 4. Muscular broad crimson chest & torso (expands with breath!)
    ell(cx, cy + 2, 13.5 + breath * 0.6, 12.5, (nx, ny) => {
      if (ny < -0.35 && nx < 0.25) return P;
      if (ny > 0.55 || nx > 0.6) return R;
      return nx < -0.15 ? C : E;
    });
    // Muscular pecs & abs lines
    line(cx - 8, cy + 2, cx - 1, cy + 4, R);
    line(cx + 2, cy + 4, cx + 9, cy + 2, R);
    line(cx, cy - 1, cx, cy + 11, R);
    line(cx - 5, cy + 8, cx + 5, cy + 8, R);
    // Belt buckle
    rect(cx - 9, cy + 12, 18, 3, B);
    rect(cx - 2, cy + 11, 5, 5, D);
    commit();

    // 5. Powerful arms & clawed fists (NO weapons!)
    cap(cx + 10, cy - 3, cx + 18, cy + 9, 4.2, (pu, pd, dx) => dx < -0.5 ? E : R);
    ell(cx + 19, cy + 11, 4.2, 3.8, E);
    commit();
    cap(cx - 11, cy - 3, cx - 18, cy + 9, 4.6, (pu, pd, dx) => dx < -0.8 ? P : (dx > 0.8 ? R : C));
    ell(cx - 19, cy + 11, 4.5, 4.0, (nx, ny) => ny < -0.2 ? C : E);
    pset(cx - 21, cy + 14, H); pset(cx - 19, cy + 14, H);
    commit();

    // 6. Fierce horned demon head (3/4 right)
    const hx = cx + 1, hy = cy - 14;
    // Curved pale horns (safe margin from top edge!)
    cap(hx - 6, hy - 4, hx - 12, hy - 12, 2.2, (pu, pd) => pd < 0.4 ? H : h);
    cap(hx - 12, hy - 12, hx - 8, hy - 17, 1.4, H);
    commit();
    cap(hx + 5, hy - 4, hx + 12, hy - 11, 2.0, h);
    cap(hx + 12, hy - 11, hx + 10, hy - 16, 1.3, H);
    commit();
    // Chibi fierce skull
    ell(hx, hy, 9.6, 8.6, (nx, ny) => ny < -0.35 ? P : (nx > 0.6 || ny > 0.6 ? R : (nx < 0 ? C : E)));
    // Burning yellow eyes!
    rect(hx - 4, hy - 2, 3, 3, Y); pset(hx - 3, hy - 1, y);
    rect(hx + 3, hy - 2, 3, 3, Y); pset(hx + 4, hy - 1, y);
    // Angry brow + fangs
    line(hx - 5, hy - 4, hx - 1, hy - 2, K);
    line(hx + 2, hy - 2, hx + 6, hy - 4, K);
    rect(hx - 2, hy + 4, 5, 2, K);
    pset(hx - 1, hy + 4, W); pset(hx + 2, hy + 4, W);
    commit();
  
    return flush();
  };
})();
return archdemon_16bit;
},
voidboss: function(){
const voidboss_16bit = (() => {
  // 虚空の覇者　12fps・48コマ
  const _S = 74;
  const _N = 48;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = _S;
  const ctx = canvas.getContext("2d");
  const img = ctx.createImageData(_S, _S);
  const data = img.data;
  const _PAL = [[0,0,0],[18,10,31],[255,254,253],[28,18,48],[50,30,82],[89,52,143],[145,92,230],[232,238,249],[159,176,212],[75,232,255],[255,128,229],[217,152,30],[255,220,94],[255,245,176]];
  const K=1,W=2,B=3,D=4,M=5,U=6,A=7,a=8,C=9,P=10,G=11,Y=12,y=13;
  const grid = new Uint8Array(_S * _S);
  const _L = new Uint8Array(_S * _S);
  const _T = new Uint8Array(_S * _S);

  function clr() { _L.fill(0); }
  function pset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    _L[iy * _S + ix] = c;
  }
  function gset(x, y, c) {
    const ix = Math.round(x), iy = Math.round(y);
    if (ix < 0 || iy < 0 || ix >= _S || iy >= _S) return;
    grid[iy * _S + ix] = c;
  }
  function rect(x, y, w, h, c) {
    const x0 = Math.max(0, Math.round(x)), y0 = Math.max(0, Math.round(y));
    const x1 = Math.min(_S, Math.round(x + w)), y1 = Math.min(_S, Math.round(y + h));
    for (let j = y0; j < y1; j++) {
      const r = j * _S;
      for (let i = x0; i < x1; i++) _L[r + i] = c;
    }
  }
  function rbox(x, y, w, h, rad, fn) {
    const x0 = Math.round(x), y0 = Math.round(y), x1 = x0 + Math.round(w) - 1, y1 = y0 + Math.round(h) - 1;
    const r = Math.min(rad, (x1 - x0) / 2, (y1 - y0) / 2);
    for (let j = y0; j <= y1; j++) {
      if (j < 0 || j >= _S) continue;
      for (let i = x0; i <= x1; i++) {
        if (i < 0 || i >= _S) continue;
        const dx = i < x0 + r ? x0 + r - i : (i > x1 - r ? i - (x1 - r) : 0);
        const dy = j < y0 + r ? y0 + r - j : (j > y1 - r ? j - (y1 - r) : 0);
        if (dx * dx + dy * dy <= r * r + 0.35) {
          const c = typeof fn === "function" ? fn((i - x0) / Math.max(1, x1 - x0), (j - y0) / Math.max(1, y1 - y0), i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function ell(cx, cy, rx, ry, fn) {
    const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(_S - 1, Math.ceil(cx + rx + 1));
    const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(_S - 1, Math.ceil(cy + ry + 1));
    for (let j = y0; j <= y1; j++) {
      const ny = (j - cy) / ry;
      for (let i = x0; i <= x1; i++) {
        const nx = (i - cx) / rx;
        const nd = nx * nx + ny * ny;
        if (nd <= 1.0) {
          const c = typeof fn === "function" ? fn(nx, ny, nd, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function cap(x1, y1, x2, y2, rad, fn) {
    const bx = x2 - x1, by = y2 - y1, l2 = bx * bx + by * by;
    const minX = Math.max(0, Math.floor(Math.min(x1, x2) - rad - 1));
    const maxX = Math.min(_S - 1, Math.ceil(Math.max(x1, x2) + rad + 1));
    const minY = Math.max(0, Math.floor(Math.min(y1, y2) - rad - 1));
    const maxY = Math.min(_S - 1, Math.ceil(Math.max(y1, y2) + rad + 1));
    for (let j = minY; j <= maxY; j++) {
      for (let i = minX; i <= maxX; i++) {
        const pu = l2 > 0 ? Math.max(0, Math.min(1, ((i - x1) * bx + (j - y1) * by) / l2)) : 0;
        const px = x1 + bx * pu, py = y1 + by * pu;
        const dx = i - px, dy = j - py, pd = Math.hypot(dx, dy);
        if (pd <= rad) {
          const c = typeof fn === "function" ? fn(pu, pd / Math.max(0.5, rad), dx, dy, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function poly(pts, fn) {
    let minX = _S, maxX = 0, minY = _S, maxY = 0;
    for (let k = 0; k < pts.length; k++) {
      const p = pts[k];
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    const x0 = Math.max(0, Math.floor(minX)), x1 = Math.min(_S - 1, Math.ceil(maxX));
    const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(_S - 1, Math.ceil(maxY));
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    for (let j = y0; j <= y1; j++) {
      for (let i = x0; i <= x1; i++) {
        let inside = false;
        for (let a = 0, b = pts.length - 1; a < pts.length; b = a++) {
          const xa = pts[a][0], ya = pts[a][1], xb = pts[b][0], yb = pts[b][1];
          if ((ya > j) !== (yb > j) && i < (xb - xa) * (j - ya) / (yb - ya) + xa) inside = !inside;
        }
        if (inside) {
          const c = typeof fn === "function" ? fn((i - minX) / w, (j - minY) / h, i, j) : fn;
          if (c) _L[j * _S + i] = c;
        }
      }
    }
  }
  function line(x1, y1, x2, y2, c) {
    let ix1 = Math.round(x1), iy1 = Math.round(y1);
    const ix2 = Math.round(x2), iy2 = Math.round(y2);
    const dx = Math.abs(ix2 - ix1), dy = Math.abs(iy2 - iy1);
    const sx = ix1 < ix2 ? 1 : -1, sy = iy1 < iy2 ? 1 : -1;
    let err = dx - dy;
    for (;;) {
      pset(ix1, iy1, c);
      if (ix1 === ix2 && iy1 === iy2) break;
      const e2 = err * 2;
      if (e2 > -dy) { err -= dy; ix1 += sx; }
      if (e2 < dx) { err += dx; iy1 += sy; }
    }
  }
  function stamp(x, y, rows, map, target) {
    const buf = target || _L;
    const ox = Math.round(x), oy = Math.round(y);
    for (let j = 0; j < rows.length; j++) {
      const py = oy + j;
      if (py < 0 || py >= _S) continue;
      const s = rows[j];
      for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === ".") continue;
        const c = map[ch];
        if (!c) continue;
        const px = ox + i;
        if (px < 0 || px >= _S) continue;
        buf[py * _S + px] = c;
      }
    }
  }
  function commit(outC = K) {
    if (outC) {
      _T.set(_L);
      for (let j = 1; j < _S - 1; j++) {
        const r = j * _S;
        for (let i = 1; i < _S - 1; i++) {
          const idx = r + i;
          if (_L[idx]) continue;
          if (_L[idx - 1] || _L[idx + 1] || _L[idx - _S] || _L[idx + _S]) _T[idx] = outC;
        }
      }
      for (let i = 0; i < _S * _S; i++) if (_T[i]) grid[i] = _T[i];
    } else {
      for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    }
    _L.fill(0);
  }
  function commitRaw() {
    for (let i = 0; i < _S * _S; i++) if (_L[i]) grid[i] = _L[i];
    _L.fill(0);
  }
  function commitWave(fn, outC = K) {
    _T.fill(0);
    for (let j = 0; j < _S; j++) {
      for (let i = 0; i < _S; i++) {
        const c = _L[j * _S + i];
        if (!c) continue;
        const off = fn(i, j);
        const nx = i + Math.round(off[0]), ny = j + Math.round(off[1]);
        if (nx >= 0 && ny >= 0 && nx < _S && ny < _S) _T[ny * _S + nx] = c;
      }
    }
    _L.set(_T);
    commit(outC);
  }
  function chibiEyes(cx, cy, blink, iris, irisHi, pupil = K, blush = 0, mouth = 0, angry = 0, happy = 0) {
    const ix = Math.round(cx), iy = Math.round(cy);
    if (blush) {
      for (const [bx, by] of [[ix - 9, iy + 5], [ix - 8, iy + 5], [ix - 7, iy + 5], [ix + 6, iy + 5], [ix + 7, iy + 5]]) {
        gset(bx, by, blush);
      }
    }
    if (blink) {
      for (const ex of [ix - 6, ix - 5, ix - 4, ix - 3, ix + 3, ix + 4, ix + 5]) gset(ex, iy + 2, K);
      gset(ix - 7, iy + 1, K); gset(ix + 6, iy + 1, K);
    } else if (happy) {
      gset(ix - 7, iy + 2, K); gset(ix - 6, iy + 1, K); gset(ix - 5, iy, K); gset(ix - 4, iy + 1, K); gset(ix - 3, iy + 2, K);
      gset(ix + 2, iy + 2, K); gset(ix + 3, iy + 1, K); gset(ix + 4, iy, K); gset(ix + 5, iy + 1, K); gset(ix + 6, iy + 2, K);
    } else {
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 3; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && (dx === 1 || dx === 2)) c = irisHi;
          if (dy === 1 && (dx === 1 || dx === 2)) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix - 6 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix - 7, iy - 1, K);
      for (let dy = 0; dy <= 5; dy++) {
        for (let dx = 0; dx <= 2; dx++) {
          let c = pupil;
          if (dy === 4 || dy === 5) c = iris;
          if (dy === 5 && dx === 1) c = irisHi;
          if (dy === 1 && dx === 1) c = W;
          if (dy === 2 && dx === 1) c = W;
          gset(ix + 3 + dx, iy - 1 + dy, c);
        }
      }
      gset(ix + 6, iy - 1, K);
      if (angry) {
        gset(ix - 7, iy - 3, K); gset(ix - 6, iy - 3, K); gset(ix - 5, iy - 2, K); gset(ix - 4, iy - 2, K); gset(ix - 3, iy - 1, K);
        gset(ix + 2, iy - 1, K); gset(ix + 3, iy - 2, K); gset(ix + 4, iy - 2, K); gset(ix + 5, iy - 3, K);
      }
    }
    if (mouth === 1) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 5, K);
    } else if (mouth === 2) {
      gset(ix - 1, iy + 5, K); gset(ix, iy + 5, K); gset(ix + 1, iy + 5, K);
      gset(ix - 1, iy + 6, blush || K); gset(ix, iy + 6, blush || K); gset(ix + 1, iy + 6, K);
      gset(ix, iy + 7, K);
    } else if (mouth === 3) {
      gset(ix - 1, iy + 6, K); gset(ix, iy + 6, K); gset(ix + 1, iy + 6, K);
    }
  }
  function sparkle(cx, cy, r, c1, c2) {
    const ix = Math.round(cx), iy = Math.round(cy);
    for (let d0 = -r; d0 <= r; d0++) {
      gset(ix + d0, iy, Math.abs(d0) <= 1 ? c1 : c2);
      gset(ix, iy + d0, Math.abs(d0) <= 1 ? c1 : c2);
    }
    if (r >= 2) {
      gset(ix - 1, iy - 1, c2); gset(ix + 1, iy - 1, c2);
      gset(ix - 1, iy + 1, c2); gset(ix + 1, iy + 1, c2);
    }
  }
  function flush() {
    for (let i = 0; i < _S * _S; i++) {
      const c = grid[i];
      const o = i * 4;
      if (!c) {
        data[o] = data[o + 1] = data[o + 2] = data[o + 3] = 0;
      } else {
        const rgb = _PAL[c];
        data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return canvas;
  }

  return function(frame = 0) {
    const t = ((frame % _N) + _N) % _N;
    const ph = t * Math.PI * 2 / _N;
    grid.fill(0);
    _L.fill(0);

    const bob = Math.round(Math.sin(ph) * 2.5);
    const cx = 37, cy = 36 + bob;

    // 1. Four floating golden rings orbiting in a clear diamond halo behind shoulders!
    const ringBase = [
      [-19, -15], [19, -15], [-21, 5], [21, 5]
    ];
    for (let k = 0; k < 4; k++) {
      const a = ph + k * Math.PI / 2;
      const rx = cx + ringBase[k][0] + Math.cos(a) * 3.0;
      const ry = cy + ringBase[k][1] + Math.sin(a) * 3.6;
      ell(rx, ry, 5.2, 5.2, (nx, ny, nd) => {
        if (nd < 0.32) return 0; // hollow center!
        return ny < -0.25 ? y : (ny > 0.3 ? G : Y);
      });
      commit(K);
    }

    // 2. Long floating dark void robe tapering gracefully
    poly([
      [cx - 10, cy - 5], [cx + 10, cy - 5],
      [cx + 15, cy + 20], [cx + 8, cy + 25], [cx + 2, cy + 21],
      [cx - 4, cy + 27], [cx - 11, cy + 22], [cx - 16, cy + 18]
    ], (vx, vy) => {
      if (vy > 0.8) return M;
      if (vx < 0.25 && vy < 0.6) return M;
      return vx > 0.68 ? B : D;
    });
    // Glowing cosmic hem runes & shoulder mantle
    for (const dx of [-6, 0, 6]) pset(cx + dx, cy + 18, dx === 0 ? C : U);
    poly([
      [cx - 15, cy - 7], [cx + 15, cy - 7], [cx + 12, cy + 4], [cx, cy + 8], [cx - 12, cy + 4]
    ], (vx, vy) => vy < 0.25 ? U : (vy > 0.72 ? G : D));
    line(cx - 10, cy + 3, cx, cy + 7, Y);
    line(cx + 10, cy + 3, cx, cy + 7, Y);
    commitWave((x, y) => {
      const f = Math.max(0, (y - cy) / 26);
      return [Math.sin(ph - f * 2.2) * f * 2.0, 0];
    });

    // 3. Ethereal hovering dark sleeves
    cap(cx - 10, cy - 2, cx - 18, cy + 7, 3.0, D);
    pset(cx - 19, cy + 8, C);
    commit();
    cap(cx + 10, cy - 2, cx + 17, cy + 5, 2.8, B);
    pset(cx + 18, cy + 6, P);
    commit();

    // 4. White mask housing a miniature swirling nebula!
    const mx = cx + 1, my = cy - 15;
    ell(mx, my, 10.5, 11.4, (nx, ny) => {
      if (nx > 0.65 || ny > 0.65) return a;
      if (ny < -0.4 && nx < 0.2) return W;
      return A;
    });
    // Dark crown points on mask top
    poly([[mx - 8, my - 7], [mx - 10, my - 15], [mx - 3, my - 10]], M);
    poly([[mx - 2, my - 9], [mx + 1, my - 16], [mx + 4, my - 9]], U);
    poly([[mx + 4, my - 8], [mx + 10, my - 14], [mx + 9, my - 6]], D);
    // Tiny nebula hole in center of mask!
    ell(mx + 1, my, 5.2, 5.6, (nx, ny, nd) => {
      if (nd > 0.72) return K;
      const swirl = Math.sin(ph * 2 + nx * 3 + ny * 3);
      return swirl > 0.45 ? C : (swirl < -0.45 ? P : (nd < 0.22 ? W : M));
    });
    // Glowing white mask eyes on either side? No, sleek dark curved eye slits!
    pset(mx - 4, my - 2, K); pset(mx - 3, my - 1, K);
    pset(mx + 6, my - 2, K); pset(mx + 5, my - 1, K);
    commit();

    // Floating tiny void stars
    const sp = (t % 24) / 24;
    gset(cx + 18, cy + 12 - Math.round(sp * 5), C);
    gset(cx - 19, cy - 10 + Math.round(sp * 4), P);
  
    return flush();
  };
})();
return voidboss_16bit;
},
crow: function(){
const crow_16bit = (() => {
  // カラス　12fps・54コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 76;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#171423", D: "#2b253e", B: "#423d62", S: "#6b6a9b",
    A: "#adafda", W: "#fffefd", M: "#7e1933", E: "#bf1c39",
    R: "#f43c49", P: "#ff8980"
  };

  const bird = { x: -2, y: 7, rows: [
    ".............................KKKKKKKKKKKKK.......",
    "............................KKKKKKKKKKKKKKK......",
    "...........................KKKKKKKKKKKKKKKKK.....",
    "..........................KKKKKKKKKKKKKKKKKK.....",
    ".........................KKKKKKKKKKKKKKKKKKKK....",
    ".........................KKKKKKKKKKKKKKKKKKKK....",
    "........................KKKKKKKKKKKKKKKKKKKKKK...",
    ".......................KKKKKKKKKKKKKKKKKKKKKKK...",
    ".....................KKKKKKKKKKKKKKKDDDDDDKKKKK..",
    "....................KKKKKKKKKDDDDDBBDDDDDDKKKKK..",
    "..................KKKKKKKKDDDDDDDDBBBBBBDDDKKKK..",
    ".................KKKKKDKKKKKDDDDDDBBBBBBBBDKKKK..",
    "................KKKKDDKBBBBKKKKKKDBBBBBBBBDKKKKK.",
    "...............KKKKDDKBBBBBBBBBBKKBBBBBBBBBDKKKK.",
    "...............KKKKDKBBBSSSSSSSBBKKBBBBBBBBDKKKK.",
    "..............KKKKKKBBBSSSSSSSSSBBKKBBBBBBBBDKKK.",
    ".............KKKKKKBBBSSSSSSSSSSSBKKKBBBBBBBDKKK.",
    ".............KKKKKBBSSSSSBBBBBBBBBBKKBBBBBBBBKKKK",
    "............KKKKKBBSSSSSBBBBBBBBBBBKBBBBBBBBBDKKK",
    "...........KKKKKKBSSSSBBBBDBBBBBBBKKBBBBBBBBBDKKK",
    "...........KKKKKBBBBBBBBDDBBBBBBBBKKBBBBBBBBDDKKK",
    "..........KKKKKKBBBBBBDDDBBBBDDBBKKKBBBBBBBBDKKKK",
    "..........KKKKKBBBBBBDDDDBBDDDBBBKKBBBBBBBBDDKKKK",
    "..........KKKKKBBBBDDDDDBDDDDBBKKKKBBBBBBBBDKKKK.",
    ".........KKKKKBBBDDDDDDDDDDDBKKKKKBBBBBBBBDDKKKK.",
    "......KKKKKKKKBDDDDDDDDDDDDKKKKKBBDDBBBBBBDKKKK..",
    "....KKKKKKKKKBDDDDDDDDDDDDKKKKDDDDDDDBBBBDDKKKK..",
    "...KKKKKKKKKKKKDDDDDDDDDKKKKDDDDDDDDDDBDDDKKKK...",
    "...KKKKKKDKKKKKKDDDDDDKKKKDDDDDDDDDDDDDDDKKKKK...",
    "..KKKKKDDKKKKKKKKDDKKKKDDDDDDDDDDDDDDDDKKKKKK....",
    "..KKKKDDBKKKKKKKKKKKKKDDDDDDDDDDDDDDDKKKKKKK.....",
    ".KKKKDDDBBBKKKKKKDDKKKKKKKKKDDDDDDDKKKKKKK.......",
    ".KKKDDKKKKKDDDDDKKKKKKKKKKKKKKKKKKKKKBDKK........",
    "KKKKKKKKKDDDDKKKKKKKKKKKDDBDKKKKKKKKDDBKK........",
    "KKKKKKKDDKKKKKKKKKKKKKKKKDBDKKKKKKKKDDBKKK.......",
    "KKKKKKKKKKKKKKKKKKKKKK.KKDBDKK....KKDDBDKK.......",
    ".KKKKKKKKKKKKKKKKKKK...KKDBDKKKKK..KDDBDKKKKK....",
    "..KKKKKKKKKKKKKKKK...KKKKDBDKKKKK..KKDBDKKKKKKK..",
    "...KKKKKKKKKKKKK....KKKKKDSSSSSSK..KKDSSSSSSKKKK.",
    ".......KKKKKKK......KKDDDDDDDDDDD..DDDDDDDDDDDKK.",
    "........KKKK........KKDDDDDDDDDDD..DDDDDDDDDDDKK.",
    "....................KKKKKKKKKKKKK..KKKKKKKKKKKKK.",
    ".....................KKKKKKKKKKKK..KKKKKKKKKKKK.."
  ] };

  const skull = { x: 18, y: -1, rows: [
    "..............KKKKK............",
    "............KKKKKKKKKKK........",
    "..........KKKKKKDDDKKKKK.......",
    "........KKKKKKDBBBBDDDDKK......",
    ".......KKKKDDBBAABBBBBBDDKK....",
    "......KKKDDBBAASSBBBBBBBDDKK...",
    ".....KKKDBBBBSSSSBBBBBBBBBDKK..",
    "....KKKBBBBSSSSSBBBBBBBBBBBKKK.",
    "...KKKDBBSSSSSBBBBSSSBBBBBBBKK.",
    "..KKKDBBBSSSBBBBSKKKKKSBBBDDDK.",
    "..KKKDBBBBBBBBDSKKKKWWKSDDDDDK.",
    "..KKDDBBBBBBDDDSKKKKWWKSDDDDDKK",
    ".KKKDBBBBBBBDDSSKKKKKKKSSDDDDKK",
    ".KKKDBBBBBBDDDSSKKKKKKKSSDDDDKK",
    ".KKDDBBBBBDDDDSSKKKKKKKSSDDDDKK",
    ".KKDBBBBBBDDDDDSKBBBBBKSDDDDDKK",
    ".KKDBBBBBDDDDDDSSKKKKKSSDDDDDK.",
    "KKDDDBBBBBBBDDDDSSSSSSSDDDDDKK.",
    "KKDDDBBBBBBBBDDDDDSSSDDDDDDKK..",
    "KKKDDDBBBBBBBBDDDDDDDDDDDDKK...",
    ".KKKKDBBBBBBBBDDDDDDDDDDDKKK...",
    "..KKKKBBBBBBBBBDDDDDDDDDKKK....",
    "...KKKKKBBBBDDDDDDDDDDDKKK.....",
    "....KKKKKKKBBDDDDDDDKKKKK......",
    ".....KKKKKKKKDDDKKKKKKK........",
    ".......KKKKKKKKKKKKKKK.........",
    "........KKKKKKKKKKKK...........",
    ".........KKKKKKKK..............",
    "..........KKK.................."
  ] };

  const beakBottom = { x: 40, y: 14, rows: [
    ".KKKKKKKK.........",
    "KKKKKKKKKKKKKKKKK.",
    "KKKDDDDDDKKKKKKKKK",
    "KKKDDDDDDDDDDDDKK.",
    "KKKKBBBBBDDDDKKK..",
    ".KKKDDDDDDKKKK....",
    ".KKKKKKKKKKKK.....",
    ".KKKKKKKKKK.......",
    ".KKKKKKKK.........",
    "..KKK............."
  ] };

  const beak = { x: 40, y: 9, rows: [
    ".....KKKK..........",
    ".KKKKKKKKKKK.......",
    "KKKKKDBBBKKKKK.....",
    "KKDBBBBBBBBKKKK....",
    "KKDDDBKKBBBBBKKK...",
    "KKKDDDDDDDBBBBKKK..",
    "KKKDDDDDDDDDDDDKK..",
    ".KKKKKKKKDDDDDDDKK.",
    "..KKKKKKKKKKKKKKKKK",
    "....KKKKKKKKKKKKKK."
  ] };

  const blink = { x: 32, y: 7, rows: [
    "....DDD....",
    "..DDDDDDD..",
    ".DDDDDDDDD.",
    ".DDDDDDDDD.",
    "DDDDDDDDDDD",
    "DKKKDDDDKKK",
    "DKKKKKKKKKK",
    ".DDKKKKKKD.",
    ".DDDDDDDDD.",
    "..DDDDDDD..",
    "....DDD...."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 10, y + 15, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function span(x, y, width, color) {
    for (let i = 0; i < width; i++) dot(x + i, y, color);
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 54;
    const caw = pulse(t, 5, 9, 13, 18) + .72 * pulse(t, 17, 22, 24, 29);
    const y = -Math.round(1.5 * caw);
    paint(bird);
    paint(skull, 0, y);
    if (t === 34 || t === 35) paint(blink);
    if (caw > 0) {
      for (let j = 0; j < Math.round(caw * 5); j++) span(43 + j, 17 + j + y, 10 - j, j > 1 ? "R" : "E");
    }
    tilt(beakBottom, 42, 16, .42 * caw, 0, y + Math.round(caw));
    paint(beak, 0, y);
    if (caw > .55) {
      span(45, 18 + y, 8, "M");
      span(47, 19 + y, 6, "R");
      if (caw > .85) span(49, 20 + y, 4, "P");
    }
    return canvas;
  };
})();
return crow_16bit;
},
shovel: function(){
const shovel_16bit = (() => {
  // スコップ　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 76;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#4a5475", S: "#7084af",
    A: "#9cb5d1", C: "#daefff", W: "#fffefd", M: "#7e1933",
    E: "#bf1c39", R: "#f43c49", P: "#ff8980", j: "#482333",
    H: "#733828", J: "#aa5128", O: "#ca7026", T: "#ea9647",
    I: "#ffdf9e"
  };

  const spade = { x: -2, y: -2, rows: [
    ".............KKKK............................",
    "............KKKKKKKK.........................",
    "...........KKKMMKKKKK........................",
    "..........KKKMRRMMMKKK.......................",
    ".........KKKMRPPRRMMKK.......................",
    "........KKKMRPPPRRRMKKK......................",
    ".......KKKMRPPPRRRRMMKKK.....................",
    "......KKKMRPPPRKRRRRMMKK.....................",
    ".....KKKMRWPPRKKKRRREMKKK....................",
    "....KKKMRWPPRKKKKKRRRMMKK....................",
    "...KKKMRWPPRKKK.KKRRREMKKK...................",
    "..KKKMRWPPRKKK..KKKRRRMMKK...................",
    ".KKKMRWPPRKKK....KKKRREMKK...................",
    "KKKMRPPPRKKK......KKRREMKK...................",
    "KKMRPPPRKKK.......KKRREMKK...................",
    "KKMEPPRKKK........KKRREMKK...................",
    "KKKMRRRRKKKK......KKREEKKK...................",
    ".KKMERRRRKKKK.....KKREMKKK...................",
    ".KKMEERRRRRKKKKKKKKKREMHKKK..................",
    ".KKKMEERRRRRKKKKKKKREEHTHKKK.................",
    "..KKKKMEERRRRRRRRRREEHTOOHKKK................",
    "...KKKKMEERRRRREEEEEHTOOOOHKK................",
    ".....KKKMMEEEEEEEEEHTOOOOHjKKK...............",
    "......KKKKMMMMEEEEHTOOOOHITjKKK..............",
    ".......KKKKKKKMMMHOOOOOHTTITjKKK.............",
    ".........KKKKKKKKKHOOOHTTTTITjKKK............",
    ".............KKKKKKHOHJJTTTTITjKKK...........",
    ".................KKKHjJJJTTTTITjKKK..........",
    "..................KKKKjJJJTTTTITjKKK.........",
    "...................KKKKjJJJTTTTITjKKK........",
    ".....................KKKjJJJTTTTITjKKK.......",
    "......................KKKjJJJTTTTTTjKKK......",
    ".......................KKKjJJJTTTTTTjKKK.....",
    "........................KKKjJJJTTTTTTjKKK....",
    ".........................KKKjJJJTTTTTTjKKK...",
    "..........................KKKjJJJTTTTJJjKKK..",
    "...........................KKKjJJJTTTJJJjKKK.",
    "............................KKKjJJJTJJJJJjKKK",
    ".............................KKKjJJJJJJJJJjKK",
    "..............................KKKjJJJJJJJjKKK",
    "...............................KKKjJJJJJjKKK.",
    "................................KKKjJJJjKKK..",
    ".................................KKKjJjKKK...",
    "..................................KKKjKKK....",
    "...................................KKKKK.....",
    "....................................KKK......"
  ] };

  const blade = { x: 14, y: 15, rows: [
    ".....................KKK...............",
    "....................KKKKK..............",
    "..................KKKKDKKK.............",
    ".................KKKKDBDKKKK...........",
    "............KKK.KKKDDBSBDKKKK..........",
    "...........KKKKKKKDDBSCSBDDKKK.........",
    "..........KKKBKKKDDBSCWWSBDDKKK........",
    ".........KKKBSBKDDBSCWWWCSBDDKKK.......",
    "........KKKBWSSBDBSCWWWCCASBDDKK.......",
    ".......KKKBSSWSSBSCWWWCCCCASBDKKK......",
    "......KKKBAASSWSBBWWWCCCCCCASDDKK......",
    ".....KKKBSAAASSWSBWWCCCCCCCASBDKKK.....",
    ".....KKBSSSAAASSWSBCCCCCCCCCASDDKKK....",
    ".....KKKBSSSAAASSSSBCCCCCCCCCSBDDKK....",
    "....KKKDDBBSSAAASSSBBCCCCCCCCASBDKKK...",
    "...KKKDDDBBBSSAAASSSBBCCCCCCCCSBDDKK...",
    "..KKKDDDBSCCBBSAAASSSBCCCCCCCCASBDKKK..",
    "..KKDDDBSCWWCBBSAAASSSBCCCCCCCCSBDDKK..",
    ".KKKDDBSCWWWCCBBBAAASSBCCCCCCCCASBDKKK.",
    "KKKDDBSCWWWCCCCBBBAAASSBCCCCCCCASBDDKK.",
    "KKDDBSCWWWCCCCCCBBBAAASBACCCCCCASSBDKK.",
    "KKKDDBSWWCCCCCCCCABBAASSBACCCCCCSSBDKK.",
    ".KKKDDBSCCCCCCCCCCABBBSSBAACCCCCSSBDKK.",
    "..KKKDDBSSCCCCCCCCCAABBBSBAACCCCSSBDKKK",
    "...KKKDDBBSCCCCCCCCCAAABBBAAAACCASBDDKK",
    "....KKKKDBBSCCCCCCCCCCAAABBAAAACASSBDKK",
    ".....KKKKDBBSCCCCCCCCCCCCAAAAAAAASSBDKK",
    ".......KKKDBBSCCCCCCCCCCCCCAAAAAASSBDKK",
    "........KKKDBBBSCCCCCCCCCCCCCCAAASSBDKK",
    ".........KKKKDBBSWWCCCCCCCCCCCCCSSSBDKK",
    "..........KKKKDBBBSWWWCCCCCCCCCSSSBBDKK",
    "............KKKDDBBBSSWWSCCCCSSSSSBDKKK",
    ".............KKKKDDBBBBBSSSSSSSSSBBDKK.",
    "..............KKKKKDDDBBBBBBBBBBBBDKKK.",
    "................KKKKKKDDDDBBBBBDDDDKK..",
    "..................KKKKKKKKDDDDDKKKKKK..",
    ".....................KKKKKKKKKKKKKKK...",
    ".........................KKKKKKK......."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 9, y + 11, 1, 1);
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const dig = pulse(t, 6, 14, 22, 33);
    const lift = pulse(t, 17, 26, 29, 40);
    const d = Math.round(3 * dig);
    const a = -.135 * lift;
    const dy = d - Math.round(2 * lift);
    tilt(spade, 15, 16, a, d, dy);
    tilt(blade, 15, 16, a, d + 2, dy + 2);
    return canvas;
  };
})();
return shovel_16bit;
},
woodenstaff: function(){
const woodenstaff_16bit = (() => {
  // 木の杖　12fps・60コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 74;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", j: "#482333", H: "#69311e",
    J: "#9b4a25", O: "#c47133", T: "#efad55", I: "#ffe295"
  };

  const stick = { x: -2, y: -2, rows: [
    "........................KKKKKKKKKKK........",
    "......................KKKKKKKKKKKKKK.......",
    ".....................KKKKjjjjjjjjjKKK......",
    "...................KKKKjjHHHHJJJJHjKKKK....",
    "..................KKKKjHHJOOTTTTOJHjKKKK...",
    ".................KKKjjHJOOTTTTTOOOJJjjKKK..",
    "................KKKjjJOOTTTTTOOOOTTOJjjKKK.",
    "................KKjHJOTIITTOOJJOOTTTOJjjKK.",
    "...............KKKHJOTIIIOJJJJJJJOTTTOHjKK.",
    "..............KKKHHOTIIIJJHjjHHJJJJTTTHjKK.",
    ".............KKKjHJTIIIJJHjKKKjjHJJOTTJjKKK",
    ".............KKjHJTIIIJHjjKKKKKKjHJOOOJHjKK",
    "..........KKKKKjJTIIITHjKKKKKKKKjHJOOOJHjKK",
    ".........KKKKKjHOTIITJHjKKKKKKKjHJJOOJJHjKK",
    ".........KKHKKjJOTTTJJHjKKKjjjjjHJJOJJHHjKK",
    "........KKKHTHHJOTTTJHjKKKKjHHHHHJJJJHHjKKK",
    "........KKHTTTJHOTTJJHjKKKKjHHTTJJJJJHHjKK.",
    "........KKHJTJJJHTJJJHjKKKKjHJJJTTJJHHjKKK.",
    "........KKKHJJJJHJJJJHjKKKKjHHHHJJJHHjjKK..",
    ".........KKKHJJJHHJJHjKKKKKKjjHHHHHHjjKKK..",
    "..........KKKHHJHHJJHjKKK.KKKKjjHHjjjKKK...",
    "...........KKjHHHHHJHJKKKK.KKKKKjjjKKKK....",
    "..........KKKHJJHHHJJJOJKK...KKKKKKKKK.....",
    "..........KKDDJJJJJJJOJJKK.....KKKKK.......",
    ".........KKKDHHDJJJJOJJKKK.................",
    ".........KKDOIIHHHDOJJJKK..................",
    "........KKKDOOOOOHHHDJKKK..................",
    "........KKDDHHOOOOOHJJKK...................",
    "........KKJTJHHHOOODJKKK...................",
    ".......KKKJJTTJJHHHKKKK....................",
    ".......KKDHHJJJJJJDKKK.....................",
    ".......KKDHHHHHJJJKKK......................",
    "......KKKOTOHHHHHDKK.......................",
    "......KKDOOTTOHHHKKK.......................",
    ".....KKKHHHOOOOODKK........................",
    ".....KKDOOHHHOOOKKK........................",
    ".....KKDDHOOHHHDKK.........................",
    ".....KKjDDDHOOHKKK.........................",
    "....KKKjTJDDDHDKK..........................",
    "....KKjHTJJJDDKKK..........................",
    "....KKjTOJJJHjKK...........................",
    "...KKKjTJJJHHjKK...........................",
    "...KKjTOJJJHjKKK...........................",
    "..KKKjTJJJJHjKK............................",
    "..KKjHOJJJHHjKK............................",
    "..KKjHOJJJHjKKK............................",
    ".KKKjOJJJHHjKK.............................",
    ".KKjHOJJJHjKKK.............................",
    ".KKjHJJJHHjKK..............................",
    "KKKjJJJJHjKKK..............................",
    "KKjHJJJHHjKK...............................",
    "KKjHHHHJJKKK...............................",
    "KKKjHHHHjKK................................",
    ".KKjjjHjKKK................................",
    ".KKKjjKKKK.................................",
    "..KKKKKKK..................................",
    "...KKKK...................................."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 16, y + 12, 1, 1);
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 60;
    const a = Math.sin(t * Math.PI / 30);
    tilt(stick, 3, 50, a * .066);
    return canvas;
  };
})();
return woodenstaff_16bit;
},
coinpurse: function(){
const coinpurse_16bit = (() => {
  // がま口財布　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 72;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#21172c", D: "#35314b", B: "#515778", S: "#778bb2",
    A: "#abc2df", C: "#daefff", W: "#fffef9", M: "#7b1133",
    E: "#b71332", R: "#f33246", P: "#ff7881"
  };

  const purse = { x: -2, y: 10, rows: [
    ".................KKKKKKKKKK...........................",
    "...............KKKKKKKKKKKKKKKKKKKKK..................",
    ".............KKKKKMMMMMMMMKKKKKKKKKKKK................",
    "...........KKKKKMMMMMMMMMMMMMMMMMMMKKKKK..............",
    "..........KKKKMMMMMMEEEEEEEEEEMMMMMMMKKKKK............",
    ".........KKKMMMEEEEEEEEEEEEEEEEEEEEEEEMKKKKK..........",
    ".........KKMEEEEEERRRRRRRRRREEEEEEEEEEEMMKKKK.........",
    "........KKKEEERRRRRRRRRRRRRRRRRRRRRRRREEMMMKKK........",
    "........KKMERRRRRRRRRRRRPPPPPPPPRRRRRRREEMMMKK........",
    ".......KKKERRRRRRPPPPPPPEEEEPPPPPPPPRRRREEMMKKK.......",
    ".......KKMERRRRPPPWWWEEEEEEEPPPPPPPPPPRRREEMMKKK......",
    "......KKKERRRRPPWWWWWEEEEEEEPPPPPPPPPPPERREEMMKKK.....",
    "......KKMERRPPWWWWWPPEEEEEEPPPPPPPPPPPPEEMREEMMKK.....",
    ".....KKKERPPEPWWWPPPPPEEEEEPPPPPPPPPPPEEEEMREEMKKK....",
    "....KKKEEPPPEEPPPPPPPPPEEEERRRPPPPPPPPEEEEMMREEMKKK...",
    "....KKMERPPPEEPPPPPPPPPREEERRRRRRRRRREEEEEEMMMEMMKK...",
    "...KKKEERPPPEEEPPPPPRRRREERRRRRRRRRRREEEEEEMMMMEMKKK..",
    "..KKKMERPPPPEEEEPPRRRRRRRERRRRRRRRRREEEEEEEEMMMMMMKK..",
    "..KKMEERPPPPEEEEPRRRRRRRRRRRRRRRRRRREEEEEREEMMMEMMKK..",
    ".KKKMERRPPPPEEEEERRRRRRRRRRRRRRRRRREEEERRREEMMMEEMKKK.",
    ".KKMEERRPPPEEEEEEERRRRRRRRRRRRRRRRREEERRRRREMMREEMMKK.",
    ".KKMERRRPPPEEPPREERRRRRRRRRRRRRRRREEERRRRRREMMRREEMKK.",
    ".KKMERRPPPPEEPRRRRERRRRRRRRRRRRRRRERRRRRRRRRMERREEMKK.",
    ".KKMERRPWWWEPRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREERREEMKK.",
    ".KKMERRPWWWERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRERREEEKK.",
    "KKKMERRRWWWRRRRRPPPPRRRRRRRRRRRRRRRRRRRRRRRRRERRREEKKK",
    "KKMMEERRWWWRRRRRPPPPRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEMKK",
    "KKMMEERRRERRRRRRPPPPRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEMKK",
    "KKMMEERRRERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEMMKK",
    "KKMMEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEMMKK",
    "KKMMEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEMKKK",
    "KKKMMERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEMKK.",
    ".KKMMEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEMMKK.",
    ".KKKMMEEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEEMKKK.",
    "..KKMMMEEERRRRRRRMRRRRRRRRRRRRRRRRRRRRRRRREEEEEEMMKK..",
    "..KKKMMEEEEERRRMMMRRRRREEEEEEEERRRRRRMREEEEEEEMMMKKK..",
    "...KKMMMEEEEEEMMMEEEEEEEEEEEEEEEEEEEMMMEEEEEEMMMMKK...",
    "...KKKMMMMMEMMMMMEEEEEEEEEEEEEEEEEEEMMMMMEEEMMMMKKK...",
    "....KKKKMMMMMMMMEEEEEEEEEMMMMMMMMMMMMMMMMMMMMMKKKK....",
    ".....KKKKKMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMKKKKK.....",
    ".......KKKKKKMMMMMMMMMMMMMMKKKKKKKKMMMMMMMKKKKK.......",
    ".........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.........",
    "............KKKKKKKKKKKKKKKK......KKKKKKKKK..........."
  ] };

  const inside = { x: 8, y: 7, rows: [
    ".............DDDDDDD.............",
    ".......DDDDDDDDDDDDDDDDDDD.......",
    ".....DDDDDDDDKKKKKKKDDDDDDDD.....",
    "...DDDDDKKKKKKKKKKKKKKKKKDDDDD...",
    "..DDDDKKKKKKKKKKKKKKKKKKKKKDDDD..",
    ".DDDKKKKKKKKKKKKKKKKKKKKKKKKKDDD.",
    "DDDDKKKKKKKKKKKKKKKKKKKKKKKKKDDDD",
    "DDDKKKKKKKKKKKKKKKKKKKKKKKKKKKDDD",
    "DDDDKKKKKKKKKKKKKKKKKKKKKKKKKDDDD",
    ".DDDKKKKKKKKKKKKKKKKKKKKKKKKKDDD.",
    "..DDDDKKKKKKKKKKKKKKKKKKKKKDDDD..",
    "...DDDDDKKKKKKKKKKKKKKKKKDDDDD...",
    ".....DDDDDDDDKKKKKKKDDDDDDDD.....",
    ".......DDDDDDDDDDDDDDDDDDD.......",
    ".............DDDDDDD............."
  ] };

  const back = { x: 4, y: 7, rows: [
    "...........KKKKKKKKKKKKKKKKKKKK...........",
    ".........KKBBBBBBBBBBBBBBBBBBBBKK.........",
    "........KBBBWWAACCCCCCCCCCCCAAABBK........",
    "......KKBBAWWWAACCCCCCCCCCCCAAAAABKK......",
    ".....KBBAWWWWAAAAAAAAAAAAAAAAAAAAABBK.....",
    "....KBAAWWWWBBBBBBBBBBBBBBBBBAAAAAAABK....",
    "....KAAAWWBKKKKKKKKKKKKKKKKKKBAAAAAAAK....",
    "...KBAAAABK..................KBBAAAAABK...",
    "...KAAAABK....................KKBAAAAAK...",
    "..KBAAABK.......................KBAAAABK..",
    "..KAAAABK.......................KBAAAABK..",
    ".KBAAABK.........................KBAAABBK.",
    ".KAABBBK.........................KBAAAABK.",
    "KBBBBBK...........................KBAAABBK",
    ".KKBBBK...........................KBBBBBBK",
    "...KKK.............................KBBBBK.",
    "...................................KBBKK..",
    "....................................KK...."
  ] };

  const lock = { x: -6, y: -6, rows: [
    "....KKKK.....",
    "...KCCCSKK...",
    "..KCWCCCSSK..",
    ".KCWWWCCCSSK.",
    "KCWWWWWCCCSSK",
    "KCCWWWCCCCSSK",
    "KCCCWCCCCCSSK",
    "KBCCCCCCCSSBK",
    ".KBCCCCCSSBK.",
    ".KBBCCCSBBBK.",
    "..KBBBBBBBK..",
    "...KKBBBKK...",
    ".....KKK....."
  ] };

  const rim = { x: 3, y: 9, rows: [
    "...........KKKKKKKKKKKKKKKKKKKKK............",
    ".........KKBBBBBBBBBBBBBBBBBBBBBKK..........",
    "........KBBWWWWWWWWWWWWWWWWWAAAABBKK........",
    "......KKBBAWWWWWWWWWWWWWWWWWAAAAAABBKK......",
    ".....KBBBACCAAAAAAAAAAAAAAAAAAAAAAABBBK.....",
    "....KBBAACCCAAAAAAAAAAAAAAAAAAAAAAAAABBK....",
    "....KBAACCCABBBBBBBBBBBBBBBBBBBAAAAAAABK....",
    "...KBBAACCBBBKKKKKKKKKKKKKKKKKBBBAAAAABBK...",
    "...KBAACCCBKK.................KBBBAAAAABK...",
    "...KBACCCKK....................KKBAAAAABBK..",
    "..KCCCCCBK.......................KBAAACCCK..",
    ".KWWWCCBK........................KBBAWWWCCK.",
    "KBWWWCCBK.........................KBBWWWCCBK",
    "KBWWWCCBK.........................KBBWWWCCBK",
    "KBBCCCBBK..........................KBBCCCBBK",
    ".KBBBBBK...........................KBBBBBBK.",
    "..KBBBBK............................KBBBBK..",
    "...KKKK..............................KKKK..."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 12, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
    if (sx <= 0 || sy <= 0) return;
    const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
    const x = cx + dx + Math.round((part.x - cx) * sx);
    const y = cy + dy + Math.round((part.y - cy) * sy);
    for (let j = 0; j < h; j++) {
      const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
      for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const opening = pulse(t, 6, 19, 24, 29);
    const gap = Math.round(5 * opening);
    const move = Math.round(4 * opening);
    paint(purse);
    stretch(back, 24, 22, 1, 1 + opening * .31);
    if (opening > .1) stretch(inside, 24, 14, 1, opening);
    paint(lock, 29 + move, 6 - gap);
    stretch(rim, 25, 23, 1, 1 - .35 * opening);
    paint(lock, 19 - move, 6 + gap);
    return canvas;
  };
})();
return coinpurse_16bit;
},
banknote: function(){
const banknote_16bit = (() => {
  // 紙幣　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 73;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#14212a", Y: "#dbffc5", V: "#0e4538", N: "#17794c",
    U: "#4fbb66", L: "#9aea8a"
  };

  const paper = { x: -2, y: -2, rows: [
    "..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.",
    "KKKNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNKKK",
    "KKNUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUNKK",
    "KKNULYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYLLLLLLLLLLLLLLLUNKK",
    "KKNUYLLLLLLLLLLLLLLLLLLLLLNNNNNLLLLLLLLLLLLLLLLLLLLLLLUNKK",
    "KKNUYLLNNVVVNNNNNNNNNNNNNNULLLUNNNNNNNNNNNNNNNVVVNNLLLUNKK",
    "KKNUYLNNVUUUVUUUUUUUUNNULLLVVVLLLUNNUUUUUUUUUVUUUVNNLLUNKK",
    "KKNUYLNVUUYUUVLYYYYLNNULLVUUUNVVLLUNNLLLLLLLVUUYUUVNLLUNKK",
    "KKNUYLVUUYYYUUVYYYLNNULVUUUULUUNVVLUNNLLLLLVUUYYYUUVLLUNKK",
    "KKNUYLVUYYYYYUVYYLNNULVUUULLLLLUNVVLUNNLLLLVUYYYYYUVLLUNKK",
    "KKNUYLVUUYYYUUVYLLNUULVULLLLLLUUNNVLUUNLLLLVUUYYYUUVLLUNKK",
    "KKNUYLNVUUYUUVYLLNUULVUULLLLLUUUUNNVLUUNLLLLVUUYUUVNLLUNKK",
    "KKNUYLNUVUUUVYLLLNUULVULLLLLLUUUUNNVLUUNLLLLLVUUUVUNLLUNKK",
    "KKNUYLNUYVVVYLLYYNUULUULLLLLUUUUUUNVLUUNLLLLLLVVVUUNLLUNKK",
    "KKNUYLNUYYYYUUYYNUULVULLLLLUUUUUUUNNVLUUNUUUUUUULUUNLLUNKK",
    "KKNUYLNUYYYLLYYYNUULVULLLLUUUUUUUUNNVLUUNLLLLLLLLUUNLLUNKK",
    "KKNUYLNUYYLLYYYYNUULVULLLLUUUUUUUUNNVLUUNLLLLLLLLUUNLLUNKK",
    "KKNUYLNUYLLYYYYYNUULVUULLUUUUUUUUUNNVLUUNLLLLLLLLUUNLLUNKK",
    "KKNUYLNUUUYYYYYYNUULVNULUUUUUUUUUNNNVLUUNUUUUUUUUUUNLLUNKK",
    "KKNUYLNUUVVVYYYLLNUULVUUUUUUUUUUUNNVLUUNLLLLLLVVVUUNLLUNKK",
    "KKNUYLNUVUUUVYLLLNUULVNUUUUUUUUUNNNVLUUNLLLLLVUUUVUNLLUNKK",
    "KKNULLNVUULUUVLLLNUULVNUUUUUUUUUNNNVLUUNLLLLVUULUUVNLLUNKK",
    "KKNULLVUULLLUUVLLLNUULVNUUUUUUUNNNVLUUNLLLLVUULLLUUVLLUNKK",
    "KKNULLVULLLLLUVLLLNNULVVNNUUUNNNNVVLUNNLLLLVULLLLLUVLLUNKK",
    "KKNULLVUULLLUUVLLLLNNULVVNNNNNNNVVLUNNLLLLLVUULLLUUVLLUNKK",
    "KKNULLNVUULUUVLLLLLLNNULLVVNNNVVLLUNNLLLLLLLVUULUUVNLLUNKK",
    "KKNULLNNVUUUVUUUUUUUUNNULLLVVVLLLUNNUUUUUUUUUVUUUVNNLLUNKK",
    "KKNULLLNNVVVNNNNNNNNNNNNNNULLLUNNNNNNNNNNNNNNNVVVNNLLLUNKK",
    "KKNULLLLLLLLLLLLLLLLLLLLLLNNNNNLLLLLLLLLLLLLLLLLLLLLLLUNKK",
    "KKNULLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLUNKK",
    "KKNUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUNKK",
    "KKVNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNVKK",
    "KKKVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVKKK",
    ".KKKVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVKKK.",
    "..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
    "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 10, y + 20, 1, 1);
  }



  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    paper.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        const x = paper.x + i;
        const phase = (t * 2.5 - x) / 49;
        const dy = phase > 0 && phase < 1 ? Math.round(2.4 * Math.sin(phase * Math.PI * 2)) : 0;
        dot(x, paper.y + j + dy, row[i]);
      }
    });
    return canvas;
  };
})();
return banknote_16bit;
},
magnet: function(){
const magnet_16bit = (() => {
  // 馬蹄磁石　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 86;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", S: "#8893b6",
    A: "#acbfe0", C: "#daeaff", W: "#fffefd", M: "#7e1933",
    E: "#bf1c39", R: "#f43c49", P: "#ff8980", Y: "#fff28a"
  };

  const magnet = { x: -2, y: -4, rows: [
    "........................KKKKK.............................",
    ".......................KKKKKKK............................",
    "......................KKKBWSKKK...........................",
    ".....................KKKBAWWSKKK..........................",
    "....................KKKBAAAWWSKKKK........................",
    "...................KKKBAAAAAWWSKKKK.......................",
    "..................KKKBAAAAAAAACSSKKK......................",
    ".................KKKBBAAAAAAAAACSSKKK.....................",
    "................KKKBBAAAAAAAAAAACSBKK.....................",
    "................KKBBSAAAAAAAAAAAACBKK.....................",
    "................KKKBSAAAAAAAAAAASSBKK.....................",
    "...............KKKRBSSAAAAAAAAASSBKKK.....................",
    "..............KKKRPPBSSAAAAAAAASBKKK......................",
    ".............KKKRRPPPBSSAAAAAASBKKK.......................",
    "............KKKRRPPPPRBBSAAAASBKKK........................",
    "............KKRRPPPPRRRBBSASSBBKK.........................",
    "...........KKKRPPPPRRRRRBBSSBBKKK.........................",
    "..........KKKRPPPPRRRRRRRBBBBKKK..........................",
    ".........KKKRPPPPRRRRRRRKKBKKKK..............KKK..........",
    ".......KKKKRPPPPRRRRRRRKKKKKKK..............KKKKKK........",
    "......KKKKRPPPPRRRRRRRKKKKKK...............KKKBKKKK.......",
    ".....KKKMRPPPPRRRRRRRKKK..................KKKBBWSKKKK.....",
    "....KKKMRRPPPPRRRRRRKKK...................KKBBAWWSKKKK....",
    "...KKKMRRPPPPRRRRRRKKK...................KKKBAAAAWSSKKK...",
    "...KKMEEPPPPRRRRRRKKK...................KKKBAAAAAAWSSKKK..",
    "...KKMERRPPRRRRRRRKK...................KKKBAAAAAAAACSSKKK.",
    "..KKKMERRRRRRRRRRKKK..................KKKBAAAAAAAAAACSSKKK",
    "..KKMERRRRRRRRRRKKK..................KKKBAAAAAAAAAAAACCBKK",
    ".KKKMERRRRRRRRREEKKK.................KKBBSAAAAAAAAAAAACBKK",
    ".KKMMERRRRRREREEEMKK.................KKBBSAAAAAAAAAAASBBKK",
    ".KKKERRRRRRREEMMMKKK................KKKRBSSAAAAAAAAASBBKKK",
    ".KKMERRRRRREEEEMKKK................KKKRPPBBSAAAAAAASBBKKK.",
    ".KKMMERRRRREEEMMMKK...............KKKRPPPPBBSAAAAASSBKKK..",
    ".KKMEERRRRRREEMMKKK..............KKKRPPPPRRBBSAAASSBKKK...",
    "KKKMERRRRRREEEMMKK..............KKKRPPPPRRRRBBSSSSBKKK....",
    "KKMMMERRRRREEEMKKK.............KKKRPPPPRRRRRRBBSSBKKK.....",
    "KKKMMERRRRRREEMMKK............KKKRRPPPPRRRRRRKKBBKKK......",
    ".KKMEERRRRRREEEMKKK..........KKKRRPPPPRRRRRRKKKKKKK.......",
    ".KKMMEERRRRRREEEMKK........KKKKRRPPPPRRRRRRRKKKKKK........",
    ".KKMMERRRRRRRREEMKKK.....KKKKKKRPPPPRRRRRRRKKK............",
    ".KKMMEEERRRRRREEEMKKKKKKKKKKMMRPPPPRRRRRRRKKK.............",
    ".KKKMMERRRRRRRREEEMKKKKKKKMMMRPPPPRRRRRRRKKK..............",
    "..KKMMEERRRRRRRREEEMMMMKMMMMRPPPPRRRRRRRKKK...............",
    "..KKKMEEERRRRRRRREEEEMMMMMMEERPPRRRRRRRKKK................",
    "...KKMMMEERRRRRRRREREEEEEEEEEERRRRRRRRKKK.................",
    "...KKKMMMERRRRRRRRRRREEEEEEEERERRRRRRKKK..................",
    "....KKKMEEERRRRRRRRRRRREREERRRRRRRRRRKKK..................",
    ".....KKMMEEERRRRRRRRRRRRRRRRRRRRRRRRREKKK.................",
    ".....KKKMMMEEERRRRRRRRRRRRRRRRRRRRRREMMKK.................",
    "......KKKMMMEEEERRRRRRRRRRRRRRRRRRREMMKKK.................",
    ".......KKKMMMEEEERRRRRRRRRRRRRRRREEMMKKK..................",
    "........KKKMMMMEEEEERRRRRRRRRRREEMMMKKK...................",
    ".........KKKKMMMEEEEEEREEREEEEEEMMKKKK....................",
    "..........KKKKKMMMMMMEEMEEMMEMMKKKKKK.....................",
    "............KKKKKMKMMMMMMMMMMKKKKKK.......................",
    "..............KKKKKKKMKKMMKKKKKK..........................",
    "................KKKKKKKKKKKKKK............................",
    "....................KKKKKKK..............................."
  ] };

  const pin = { x: 43, y: 3, rows: [
    ".......KKK......",
    "......KDDWK.....",
    "......KDDDWK....",
    ".......KDDDWK...",
    "........KDDDWK..",
    ".......KBADDDWK.",
    "......KBAAADDDWK",
    ".....KBAAABKDDDK",
    "....KBAAABK.KDDK",
    "...KBAAABK...KK.",
    "..KBAAABK.......",
    ".KBAAAKK........",
    "KBAAAK..........",
    ".KAAK...........",
    ".KBK............",
    "..K............."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 18, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function shine(x, y, radius, color = "W") {
    for (let i = -radius; i <= radius; i++) {
      dot(x + i, y, color);
      dot(x, y + i, color);
    }
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const pull = Math.max(0, Math.min(1, (t - 3) / 12, (41 - t) / 10));
    const snap = Math.round(7 * pull * pull);
    paint(magnet);
    tilt(pin, 44, 15, 0.22 * (1 - pull), 7 - snap, snap - 7);
    if (t > 14 && t < 20) shine(44, 15, 3 - Math.abs(17 - t), "Y");
    return canvas;
  };
})();
return magnet_16bit;
},
pawprint: function(){
const pawprint_16bit = (() => {
  // 肉球　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 77;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#301429", W: "#fffefd", m: "#a3164d", r: "#de2768",
    p: "#ff6593", u: "#ffacc4"
  };

  const palm = { x: 4, y: 19, rows: [
    "...................KKKKKKKK...................",
    ".................KKKKKKKKKKKK.................",
    "...............KKKKKmmmmmmKKKK................",
    "..............KKKKmmmrrrmmmmKKKK..............",
    ".............KKKmmrrrpppprrmmKKKK.............",
    "............KKKmrrppppuuuppprmmKKK............",
    "............KKmrppuuuuuuuuupprmmKKK...........",
    "...........KKKmppuuuuuuuuuuuurmmmKK...........",
    "...........KKmrppuuWWuuuuuuppprmmKKK..........",
    "..........KKKmppuuWWWuuuppppppprmmKK..........",
    ".........KKKmppuuWWWuuppppppppprmmKKK.........",
    ".........KKmppuuWWWupppppppppppprmmKK.........",
    "........KKKmppuWWWuppppppppppppppmmKKK........",
    ".......KKKmppuuWWuppppppppppppppprmmKKK.......",
    ".....KKKKrppuuuuuupppppppppppppppprmmKKKK.....",
    "....KKKKrppuuuuuupppppppppppppppppprmmKKKK....",
    "...KKKmpppuuuuuupppppppppppppppppppprrmmKKK...",
    "..KKKrppuuuuuuuppppppppppppppppppppppprmmKKK..",
    ".KKKrppuuuuuuuppppppppppppppppppppppppprmmKK..",
    ".KKmppuuWWWWuppppppppppppppppppppppppppprmKKK.",
    "KKKmpppuWWWWpppppppppppppppppppppppppppprmmKK.",
    "KKmmpppuWWWWpppppppppppppppppppppppppppprrmKK.",
    "KKmpppppupppppppppppppppppppppppppppppppprmKKK",
    "KKmpppppppppppppppppppppppppppppppppppppprrmKK",
    "KKmrppppppppppppppppppppppppppppppppppppprrmKK",
    "KKmmrpppppppppppppppprrrpppppppppppppppprrmKKK",
    "KKmmmrpppppppppppprrrrrrrrrrppppppppppprrrmKK.",
    "KKKmmrrrrppppprrrrrrrrrrrrrrrrrrrppppprrrmKKK.",
    ".KKKmmrrrrrrrrrrrrrmmmmmmmrrrrrrrrrrrrrrmmKK..",
    "..KKKmmmrrrrrrrrrmmmKKKKmmmmmrrrrrrrrrmmmKKK..",
    "...KKKmmmmmrrrmmmKKKKKKKKKKKKmmmrrrmmmmKKKK...",
    "....KKKKKmmmmmKKKKKKK..KKKKKKKKKKmmmmKKKKK....",
    ".....KKKKKKKKKKKKK..........KKKKKKKKKKKK......",
    "........KKKKKKK.................KKKKKK........"
  ] };

  const outer = { x: -2, y: 12, rows: [
    "....KKKKKKK........",
    "...KKKKKKKKK.......",
    "..KKKmmmmmKKKK.....",
    ".KKKmrppppmKKKK....",
    "KKKmrpuuuppmmKKK...",
    "KKmrpuuuuuppmmKKK..",
    "KKrppWWWuupprmmKK..",
    "KKrpuWWWuuupprmKKK.",
    "KKrpuWWWuuupppmmKK.",
    "KKmruuuuuuuppprmKK.",
    "KKmrpuuuuupppprmKK.",
    "KKmrpuuuuupppppmKKK",
    "KKmrppuuupppppprmKK",
    "KKmmrpppppppppprmKK",
    "KKKmrrpppppppprrmKK",
    ".KKmrrrpppppprrmKKK",
    ".KKKmrrrpppprrrmKK.",
    "..KKmmmrrrrrrrmKKK.",
    "..KKKmmmmrrrmmmKK..",
    "...KKKKmmmmmmKKKK..",
    "....KKKKKmmKKKKK...",
    "......KKKKKKKK.....",
    "........KKKK......."
  ] };

  const second = { x: 10, y: -2, rows: [
    ".....KKKKKK......",
    "...KKKKKKKKKK....",
    "..KKKKppprKKKK...",
    ".KKKpuuuppprKKK..",
    ".KKpuuuuuppprKK..",
    "KKKuuuuuuupprKKK.",
    "KKpuuWWWuuppprKK.",
    "KKpuuWWWuuppprKKK",
    "KKpuuWWWuuppprmKK",
    "KKppuuuuupppprmKK",
    "KKpppuuuppppprmKK",
    "KKmppppppppprrmKK",
    "KKmppppppppprrmKK",
    "KKKmppppppprrmKKK",
    ".KKmrrppprrrrmKK.",
    ".KKKmrrrrrrrmKKK.",
    "..KKmmmrrrmmmKK..",
    "..KKKmmmmmmmKKK..",
    "...KKKKmmmKKKK...",
    "....KKKKKKKKK....",
    "......KKKKK......"
  ] };

  const third = { x: 27, y: -2, rows: [
    ".....KKKKKK......",
    "...KKKKKKKKKK....",
    "..KKKKppprKKKK...",
    ".KKKpuuuppprKKK..",
    ".KKpuuuuuppprKK..",
    "KKKuuuuuuupprKKK.",
    "KKpuuWWWuuppprKK.",
    "KKpuuWWWuuppprKKK",
    "KKpuuWWWuuppprmKK",
    "KKppuuuuupppprmKK",
    "KKpppuuuppppprmKK",
    "KKmppppppppprrmKK",
    "KKmppppppppprrmKK",
    "KKKmppppppprrmKKK",
    ".KKmrrppprrrrmKK.",
    ".KKKmrrrrrrrmKKK.",
    "..KKmmmrrrmmmKK..",
    "..KKKmmmmmmmKKK..",
    "...KKKKmmmKKKK...",
    "....KKKKKKKKK....",
    "......KKKKK......"
  ] };

  const fourth = { x: 37, y: 12, rows: [
    "........KKKKKKKK...",
    ".......KKKKKKKKKK..",
    ".....KKKKmrrmmmKKK.",
    "....KKKKmrpprrrmKK.",
    "...KKKmuuupppprmKKK",
    "..KKKmuuuuuppprrmKK",
    "..KKmpuWWWuppprrmKK",
    ".KKKmuuWWWuuppprmKK",
    ".KKmpuuWWWuuppprmKK",
    ".KKmpuuuuuuuppprmKK",
    "KKKpppuuuuupppprmKK",
    "KKmpppuuuuuppprmmKK",
    "KKmrpppuuupppprmmKK",
    "KKmmppppppppprrmKKK",
    "KKKmrppppppprrmmKK.",
    ".KKmmppppppprmmKKK.",
    ".KKmmrppppprrmmKK..",
    ".KKKmmrrrrrrmmKKK..",
    "..KKmmrrrrrmmKKK...",
    "..KKKKmmmmmmKKK....",
    "...KKKKKmmKKKK.....",
    ".....KKKKKKKK......",
    ".......KKKK........"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 12, y + 15, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
    if (sx <= 0 || sy <= 0) return;
    const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
    const x = cx + dx + Math.round((part.x - cx) * sx);
    const y = cy + dy + Math.round((part.y - cy) * sy);
    for (let j = 0; j < h; j++) {
      const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
      for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const press = pulse(t, 2, 9, 11, 18);
    stretch(palm, 26, 38, 1 - press * .14, 1 - press * .16);
    [outer, second, third, fourth].forEach((toe, i) => {
      const hop = pulse(t, 7 + i * 5, 11 + i * 5, 12 + i * 5, 18 + i * 5);
      paint(toe, i === 0 ? -2 : i === 3 ? 2 : 0, -Math.round(3.5 * hop));
    });
    return canvas;
  };
})();
return pawprint_16bit;
},
onigiri: function(){
const onigiri_16bit = (() => {
  // 梅のおにぎり　12fps・36コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 73;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", A: "#acbfe0",
    C: "#daeaff", W: "#fffefd", M: "#7e1933", E: "#bf1c39",
    R: "#f43c49", P: "#ff8980", V: "#154336", N: "#237942",
    Q: "#0b5263"
  };

  const rice = { x: -2, y: -1, rows: [
    ".......................KKKKKKKKKKKK.......................",
    ".....................KKKKKKKKKKKKKKKK.....................",
    "...................KKKKKBWWWWWWWWWKKKKK...................",
    "..................KKKKBWWWWWWWWWWWWBKKKK..................",
    ".................KKKBWWWWWWWWWWWWWWWCBKKK.................",
    "................KKKBWWWWWWWWWWWWWWWWWCBKKK................",
    "...............KKKBCWWWWWWWWWWWWWWWWWCCBKK................",
    "..............KKKWWWWWWWWWWEEEEEWWWWWWCCKKK...............",
    ".............KKKWWWWWWWWWRRRRRRREEWWWWWCBKKK..............",
    ".............KKWWWWWWWWWRPPPPPRRREEWWWWWCBKK..............",
    ".............KKWWWWWWWWRPPPPPPPRRREEWWWWCAKKK.............",
    "............KKKWWWWWWWRPPPPPPPPPRRREECCWWCBKKK............",
    "............KKBWWWWWWWRRPPPPPPPRRRREECCWWCABKK............",
    "...........KKKCWWWWWWRRRRPPPPPRRRRRREMWWWCCAKKK...........",
    "..........KKKBWWWWWWWMRRRRRRRRRRRRREEMWWWWCCBKKK..........",
    "..........KKBWWWWWWWWMRRRRRRRRRRMMMEEMWWWWCCACKKK.........",
    ".........KKKWWWWWWWWWWMRRRRRRRRRMMMEMWWWWWWCCCCKKK........",
    "........KKKCWWWWWWWWWWMMRREEERRRREEMMWWWWWWCCCCCKK........",
    "........KKBWWWWWWWWWWWWMMREEERRREEMMWWWWWWWCCCCBKKK.......",
    ".......KKKWWWWWWWWWWWWWWMMMEEEEEMMMWWWWWWWWWCCABBKK.......",
    "......KKKWWWWWWWCCCWWWWWWMMMMMMMMMWWWWWWWWWWCCCABKKK......",
    "......KKCWWWWWWWCCCWWWWWWWWMMMMMWWWWWWWWWWWWCCCCABKKK.....",
    "....KKKKWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCWWWCCCABBKK.....",
    "...KKKKCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCWWWCCCCABKKK....",
    "..KKKWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCAABKK....",
    ".KKKWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCABKKK...",
    ".KKWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCAABKK...",
    ".KKWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCABKKK..",
    ".KKWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCABBKK..",
    ".KKKWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCAABKK..",
    "..KKCWWWWWWWCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCCAABKKK.",
    ".KKKWWWWWWWCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCCCABBKK.",
    ".KKBWWWWWWCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCCCCABBKKK",
    ".KKCWWWWWWCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWAAAACCCABBBKK",
    ".KKCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCAAAACCCABBBKK",
    "KKKCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCCCCCAABBKK",
    "KKBACWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCCCCCAAABBKK",
    "KKBBCCCWWAAAWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCCCCAAAABKKK",
    "KKBBBCCCCAAAWWWWWWWWWWWWWWWWWWWWWWWCCCCCCCCCCCCCCCAAABBKK.",
    "KKKBBCCCCCCWWWWWWWWWCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAAAABBKK.",
    ".KKBBBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAAAABBBKK.",
    ".KKKBBBACCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCAAAABBBKKK.",
    "..KKBBBBAACCCCCCCCCCCCCCCCCCCAAAAAAAAAAAAAAAAAAAAABBBBKK..",
    "..KKKBBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBKKK..",
    "...KKKKBBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBBKKK...",
    "....KKKKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKKKK....",
    "......KKKKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKKKK.....",
    ".......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.......",
    ".........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK........"
  ] };

  const nori = { x: 13, y: 25, rows: [
    "...KKKKKKKKKKKKKKKKKKKKKK...",
    "..KDDDDDDDDDDDDDDDDDDDDDDK..",
    ".KDQQQQQQQQQQQQQQQQQQQQQQDK.",
    "KKVVVVVVVQQQVVVVVVVVVVVVVDKK",
    "KKVVNNVVVQQQVVVVVVVVVVVVVDKK",
    "KKVVNNVVVQQQVVVVVVVVVVVVVDKK",
    "KKVVNNVVVQQQVVVVVVVVVVVVVDKK",
    "KKVVNNVVVQQQVVVVVVVVVVVVVDKK",
    "KKVVVVVVVQQQVVVVVVVVVVVVVDKK",
    "KKVVVVVVVQQQVVVVVVVVVVVVVDKK",
    "KKVVVVVVVQQQVVVVVVVVVVVVVDKK",
    "KKVVVVVVVVVVVVVVVVVVVVVVVDKK",
    "KKVVVVVVVVVVVVVVVVVVVQQVVDKK",
    "KKVVVVVVVVVVVVVVVVVVQQQVVDKK",
    "KKVVVVVVVVVVVVVVVVVQQQVVVDKK",
    "KKVVVVVVVVVVVVVVVVQQQVVVVDKK",
    "KKVVVVVVVVVVVVVVVQQQVVVVVDKK",
    "KKVVVVVVVVVVVVVVQQQVVVVVVDKK",
    "KKVVVVVVVVVVVVVQQQVVVVVVVDKK",
    "KKDVVVVVVVVVVVVQQVVVVVVVDDKK",
    ".KKDDDDDDDDDDDDDDDDDDDDDDKK.",
    "..KKKKKKKKKKKKKKKKKKKKKKKK..",
    "...KKKKKKKKKKKKKKKKKKKKKK..."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 10, y + 13, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 36;
    const press = [0,0,1,2,3,3,2,1,0,0,1,2,3,2,1][t] || 0;
    const width = rice.rows[0].length - 2 * press;
    rice.rows.forEach((row, j) => {
      for (let i = 0; i < width; i++) {
        dot(rice.x + i + press, rice.y + j, row[Math.floor(i * row.length / width)]);
      }
    });
    paint(nori);
    return canvas;
  };
})();
return onigiri_16bit;
},
harp: function(){
const harp_16bit = (() => {
  // 妖精のハープ　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 71;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", W: "#fffefd", H: "#733828", O: "#ca7026",
    G: "#ffbf2f", Y: "#fff28a", F: "#fff2ce", a: "#202e63",
    c: "#258ee8", d: "#64ceff"
  };

  const frameGold = { x: -1, y: -1, rows: [
    "........KKKKKKK....KKKKKKKKK...........................",
    "......KKKKKKKKKK..KKKKKKKKKKKK.........................",
    ".....KKKKOOOOOKKKKKKHHHHOOHKKKK........................",
    "....KKKGYYYGGGOKKKKHGGGGOOOOHKKKK..............KKK.....",
    "....KKGYYYcccGGOKGGGGGGGGGGOOOKKKK............KKKKK....",
    "...KKKYYWdddccGOOGGGGGGGGGGGGOOHKKKK........KKKKHKKK...",
    "...KKGGYdWWddccGOGGGGGGGGGGGGGGOOKKKKKKK...KKKKHHOKK...",
    "...KKGGacdddcccaOHGGGGGOGGGGGGGGGOOKKKKKKKKKKHHHOOKKK..",
    "...KKGGacccccccaOHGGGOOOOOGGGGGGGGGOOHHKKKKKHHOOOOHKKK.",
    "...KKHGaacccccaaOHGOOOKKKOOOGGGGGGGGGOOOOOOGGGGGOOOHKK.",
    "...KKKGGaacccaaOHOOKKKKKKKKOOOGGGGGGGGGGGGGGGGGOOOOHKKK",
    "....KKHGGaaaaaOHHKKKKKK.KKKKKOOOGGGGGGGGGGGGGGOOOOOHHKK",
    "....KKHHHOaaaOHHKKKK......KKKKKOOOGGGGGGGGGGGOOOOOOHKKK",
    "....KKHHHHHHHHHHKK..........KKKKKOOOOOOOOOOOOOYGGOHHKK.",
    "....KKKHHGHHHGOHKK............KKKKKKKKKOOOOOOYGGGHHKKK.",
    ".....KKHHGGGGGOHKK..............KKKKKKKKKKOOOYGGGHHKK..",
    ".....KKHHGGGGGOHKK....................KKKOOOYGGGHHKKK..",
    ".....KKHHGGGGGOHKK....................KKKOOYGGGGHKKK...",
    ".....KKHHGGGGGOHKK...................KKKOOYGGGGHHKK....",
    ".....KKHHGGGGGOHKK..................KKKOOOYGGGHHKKK....",
    ".....KKHHGGGGGOHKK..................KKOOOYGGGHHKKK.....",
    ".....KKHHGGGGGOHKK.................KKKOOYGGGGHHKK......",
    ".....KKHHGGGGGOHKK................KKKOOOYGGGHHKKK......",
    ".....KKHHGGGGGOHKK...............KKKOOOYGGGHHKKK.......",
    ".....KKHHGGGGGOHKK...............KKOOOYGGGGHKKK........",
    ".....KKHHGGGGGOHKK..............KKKOOYGGGGHHKK.........",
    ".....KKHHGGGGGOHKK.............KKKOOOYGGGHHKKK.........",
    ".....KKHHGGGGGOHKK............KKKOOOYGGGHHKKK..........",
    ".....KKKHGGGGGOHKK............KKOOOYGGGGHHKK...........",
    "......KKHGGGGGOHKK...........KKKOOOYGGGHHKKK...........",
    "......KKHGGGGGOHKK..........KKKOOOYGGGHHKKK............",
    "......KKHGGGGGOHKK.........KKKOOOYGGGGHKKK.............",
    "......KKHGGGGGOHKK.........KKOOOYGGGGHHKK..............",
    "......KKHGGGGGOHKK........KKKOOOYGGGHHKKK..............",
    "......KKHGGGGGOHKK.......KKKOOOYGGGHHKKK...............",
    "......KKHGGGGGOHKK......KKKOOOYGGGGHHKK................",
    "......KKHGGGGGOHKK......KKOOOYGGGGHHKKK................",
    "......KKHGGGGGOHKK.....KKKOOOYGGGHHKKK.................",
    "......KKHGGGGGOHKK....KKKOOOYGGGHHHKK..................",
    "......KKHGGGGGOHKK...KKKOOOYGGGGHHKKK..................",
    "......KKHGGGGGOHKK...KKOOOOYGGGHHKKK...................",
    "......KKHGGGGGOHKK..KKKOOOYGGGHHKKK....................",
    "......KKHGGGGGOHKK.KKKOOOYGGGGHHKK.....................",
    "......KKHGGGGGOHKKKKKOOOYGGGGHHKKK.....................",
    "......KKHGGGGGOHKKKKOOOOYGGGHHKKK......................",
    "....KKKKHGGGGGOHKKKKOOOYGGGOHHKK.......................",
    "...KKKKKHGGGGGOHHHHOOOOGGGGHHKKK.......................",
    "..KKKOOOOOOOOOOOOOOOOOOOOOOOOOKKK......................",
    ".KKKOYYFFFFFFFFFFFFFFYYYYYYYYYOKKK.....................",
    "KKKOGGGFFFFFFFFFFFFFFGGGGGGGGGOOKKK....................",
    "KKHGGGGGGGGGGGGGGGGGGGGGGGGGGGGOHKK....................",
    "KKHOGGGGGGGGGGGGGGGGGGGGGGGGGGOOHKK....................",
    "KKKHOGGGGGGGGGGGGGGGGGGGGGGGGOOHKKK....................",
    ".KKKHOOOOOOOOOOOOOOOOOOOOOOOOOHKKK.....................",
    "..KKKHHHHHHHHHHHHHHHHHHHHHHHHHKKK......................",
    "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKK.......................",
    "....KKKKKKKKKKKKKKKKKKKKKKKKKKK........................"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 9, y + 8, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function shine(x, y, radius, color = "W") {
    for (let i = -radius; i <= radius; i++) {
      dot(x + i, y, color);
      dot(x, y + i, color);
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    for (let i = 0; i < 6; i++) {
      const x = 38 - i * 4;
      const top = [11, 11, 9, 7, 6, 7][i];
      const end = 21 + i * 5;
      const age = t - i * 5;
      for (let y = top; y <= end; y++) {
        const dx = age >= 0 && age < 6 ? Math.round(Math.sin((y - top) * Math.PI / (end - top)) * (age % 2 ? -1 : 1)) : 0;
        dot(x + dx, y, "O");
        dot(x + dx + 1, y, "W");
      }
      if (age > 0 && age < 10) shine(x, end - age * 2, 1, "Y");
    }
    paint(frameGold);
    return canvas;
  };
})();
return harp_16bit;
},
tent: function(){
const tent_16bit = (() => {
  // 森のテント　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 75;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", E: "#bf1c39", R: "#f43c49",
    P: "#ff8980", j: "#482333", H: "#733828", J: "#aa5128",
    O: "#ca7026", T: "#ea9647", G: "#ffbf2f", I: "#ffdf9e",
    V: "#154336", N: "#237942", U: "#4db349", L: "#adec55"
  };

  const tent = { x: -2, y: 0, rows: [
    "....................................KKKK....................",
    "...................................KKKKKK...................",
    ".................................KKKKDDKKK..................",
    "..............................KKKKKKKDDDKK..................",
    "...........................KKKKKKKHHTTDDKKK.................",
    ".......................KKKKKKKKHHTTTTTDDDKK.................",
    "....................KKKKKKKKHHTTTTTTTOJDDKK.................",
    ".................KKKKKKKHHOOTTTTTGGTTJGDDKK.................",
    "...............KKKKKKHHOOTTTTGGGGGGTTJGJJKKK................",
    "..............KKKKHOOOTTTGGGGGGGGGTTOGGGJHKK................",
    "..............KKHOOTTGGGGGGGGGGGGGTTJGGGJJKKK...............",
    ".............KKKHTTGGGGGGGGGGGGGGTTTJGGGGJHKK...............",
    ".............KKHOTTGGGGIIGGGGGGGGTTJGGjGGJJKKK..............",
    "............KKKHTTGGGGIIIGGGGGGGTTTJGGjGGGJHKK..............",
    "............KKHOTTGGGGIIGGGGGGGGTTTJGjjjGGJJKKK.............",
    "...........KKKHTTGGGGIIIGGGGGGGTTTJGGjjjGGGJHKK.............",
    "...........KKHOTTGGGGIIGGGGGGGGTTTJGGjjjjGGJJKKK............",
    "..........KKKHTTGGGGIIIGGGGGGGTTTTJGGjjjjGGGJHKK............",
    "..........KKHOTTGGGGIIGGGGGGGGTTTJJGjjjKjjGGJJKKK...........",
    ".........KKKHTTGGGGIIIGGGGGGGGTTTJGGjjjKKjGGGJHKK...........",
    ".........KKHOTTGGGGIIGGGGGGGGTTTTJGGjjKKKjjGGJJKKK..........",
    ".........KKHTTGGGGIIIGGGGGGGGTTTJJGjjjKKKKjGGGJHKK..........",
    "........KKKHTTGGGOIIGGGGGGGGTTTTJGGjjjKKKKjjGGJJKKK.........",
    "........KKHTTGGGGOIIGGGGGGGGTTTTJGGjjKKKKKKjGGGJHKK.........",
    ".......KKKHTTGGGOIIGGGGGGGGTTTTJJGjjjKKKKKKjjGGJJKKK........",
    ".......KKHOTTGGGOIIGGGGGGGGTTTTJGGjjjKKKKKKKjGGGJHKK........",
    "......KKKHTTGGGOIIGGGGGGGGTTTTJJGGjjjKKKKKKKjjGGJJKKK.......",
    "......KKHOTTGGGOGGGGGGGGGGTTTTJJGGjjKKKKKKKKKjGGGJHKK.......",
    ".....KKKHTTGGGOGGGGGGGGGGTTTTTJGGjjjKKKKKKKKKKjGGJJKKK......",
    ".....KKHOTTGGGOGGGGGGGGGGTTTTJJGGjjjKKKKKKKKKKjGGGJHKK......",
    ".....KKHTTGGGOGGGGGGGGGGGTTTTJJGGjjKKKKKKKKKKKKjGGJJKKK.....",
    "....KKKHTTGGGOGGGGGGGGGGTTTTTJGGjjjKKKKKKKKKKKKjGGGJHKK.....",
    "....KKHTTGGGOGGGGGGGGGGGTTTTJJGGjjjKKKKKKKKEEEEEjGGJJKKK....",
    "...KKKHTTGGGOGGGGGGGGGGTTTTTJJGGjjKKKKEEEEEEEEEEjGGGJHKK....",
    "...KKHTTGGGOGGGGGGGGGGGTTTTTJJGjjjKKKEEEEEEPPRRRRjGGJJKKK...",
    "..KKKHTTGGGOGGGGGGGGGGTTTTTJJGGjjjKKEEEEEPPRRRRRRjGGGJHKK...",
    "..KKHTTGGGOGGGGGGGGGGGTTTTTJJGGjjjKEEEEPPRRRRRRRRKjGGJJKKK..",
    ".KKKHTTGGGOGGGGGGGGGGTTTTTTJJGGjjKEEEERRRRRRRRREEEjGGDDHKK..",
    ".KKHTTGGGOGGGGGGGGGGGTTTTTJJGGjjjEEERRRRRRRRREEEEEKjGDDDKKK.",
    "KKKHDDGGGGGGGGGGGGGGTTTTTTJJGGjjEERRRRRRRRREEKKKjjjjJJDDDKK.",
    "KKHODDOTTTTTTGGGGGGGTTTTTJJJGGjEEERRRRRRKKjjjjjjJJJJHHHDDKKK",
    "KKHDDDOOOOOOTTTTTTTTTTTTTJJGGjjjKKRRRRjjjJJJJJHHHHHHHHKDDDKK",
    "KKKDDHHOOOOOOOOOOTTTTTTTTJJGGjjjjJJJJJJJHHHHHHHHKKKKKKKKDDKK",
    "KKDDDKKKKHHHHHOOOOOOOOTTJJJJJJJJJJHHHHHHHHHKKKKKKKKKKKKKKKKK",
    "KKDDKKKKKKKKKHHHHHHHHOOOJJJJHHHHHHHHHKKKKKKKKKKKK......KKKK.",
    "KKDDKK..KKKKKKKKKHHHHHHHHHHHHHHHKKKKKKKKKKKK................",
    "KKKKKK......KKKKKKKKKHHHHHKKKKKKKKKKKK......................",
    ".KKKK...........KKKKKKKKKKKKKKKKK...........................",
    "....................KKKKKKK................................."
  ] };

  const door = { x: 25, y: 10, rows: [
    "...........K..............",
    "..........KVK.............",
    "..........KVK.............",
    ".........KVNVK............",
    ".........KVNVK............",
    ".........KNUNVK...........",
    "........KVNUNVK...........",
    "........KVUUNNVK..........",
    "........KVUUNNVK..........",
    "........KNUUNNNVK.........",
    ".......KVNUUNNNVK.........",
    ".......KVUULNNNNVK........",
    ".......KNUULNNNNVK........",
    "......KVNULUNNNNVVK.......",
    "......KVUULUNNNNNVK.......",
    "......KVUULUNNNNNVVK......",
    ".....KVNUULUNNNNNNVK......",
    ".....KVNULUUUNNNNNVK......",
    ".....KVUULUUUNNNNNNVK.....",
    "....KVNUULUUUNNNNNNVK.....",
    "....KVNUULUUUNNNNNNVVK....",
    "....KVNULUUUUNNNNNNNVK....",
    "...KVVUULUUUUNNNNNNNVVK...",
    "...KVNUULUUUUNNNNNNNNVK...",
    "...KVNUULUUUUNNNNNNNNVVK..",
    "...KVUULUUUUUNNNNNNNNNVK..",
    "..KVNUULUUUUUNNNNNNNNNVVK.",
    "..KVNUUUUUUUUNNNNNNNNNNVK.",
    "..KVNUUUUUUUUNNNNNNNNNNVVK",
    ".KVVUUUUUUUUUNNNNNNVVVVVVK",
    ".KVNUUUUUNNNNVVVVVVVVVKKK.",
    ".KVNNNNVVVVVVVVVKKKKKK....",
    "KVVVVVVVVVKKKKKK..........",
    "KVVVKKKKKK................",
    ".KKK......................"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 10, y + 13, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    paint(tent);
    const pull = (1 - Math.cos(t * Math.PI / 24)) / 2;
    door.rows.forEach((row, j) => {
      const width = Math.round(row.length * (1 - 0.59 * pull));
      const x = door.x + Math.round((row.length - width) * (0.5 - j / 70));
      for (let i = 0; i < width; i++) {
        dot(x + i, door.y + j - Math.round(j * pull * 0.2), row[Math.floor(i * row.length / width)]);
      }
    });
    return canvas;
  };
})();
return tent_16bit;
},
jukebox: function(){
const jukebox_16bit = (() => {
  // 曲を選ぶジュークボックス　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 71;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", W: "#fffefd",
    M: "#7e1933", R: "#f43c49", P: "#ff8980", H: "#733828",
    J: "#aa5128", O: "#ca7026", T: "#ea9647", G: "#ffbf2f",
    Y: "#fff28a", F: "#fff2ce", Q: "#0b5263", Z: "#10959a",
    X: "#3bd7bf", n: "#bcf4ff"
  };

  const jukebox = { x: -2, y: -2, rows: [
    "....................KKKKKKKKK....................",
    "................KKKKKKKKKKKKKKKKK................",
    "..............KKKKKKKMMMMMMMKKKKKKK..............",
    "............KKKKKMMMMMMMMMMMMMMMKKKKK............",
    "...........KKKKMMMMMPPPRRRRMMMMMMMKKKK...........",
    "..........KKKMMMMMPPPPPRRRRRRRRMMMMMKKK..........",
    "........KKKKMMMMPPPPPRRRRRRRRRRRRMMMMKKKK........",
    ".......KKKKMMMPPPPPRRRQQQQQRRRRRRRRMMMKKKK.......",
    ".......KKMMMPPPPPRQQQQZZZZZQQQQRRRRRRMMMKK.......",
    "......KKKMMPPPRRQQQZZZZZZZZZZZQQQRRRRRMMKKK......",
    ".....KKKMMPPPRRQQZZZZZZZZZZZZZZZQQRRRRRMMKKK.....",
    "....KKKMMRPPRRQZZZZZZZDDDDDZZZZZZZQRRRRRMMKKK....",
    "....KKMMMPPPRQZZZZZDDDDDDDDDDDZZZZZQRRRRMMMKK....",
    "...KKKMMPPPRQZZZZDDDDDDDDDDDDDDDZZZZQRRRRMMKKK...",
    "...KKMMPPPRQZZZZDDDDDDDDDDDDDDDDDZZZZQRRRRMMKK...",
    "..KKKMMPPRQQZZZDDDDDDDKKKKKDDDDDDDZZZQQRRRMMKKK..",
    "..KKMMMRRRQZZZDDDDDKKKKKKKKKKKDDDDDZZZQRRRMMMKK..",
    "..KKMMRRRQZZZZDDDDKKKKBBBBBKKKKDDDDZZZZQRRRMMKK..",
    "..KKMMRRRQZZZDDDDKKKBBKKKKKBBKKKDDDDZZZQRRRMMKK..",
    ".KKKMMRRRQZZZDDDKKBBKKBBBBBKKBBKKDDDZZZQRRRMMKKK.",
    ".KKMMRRRRQZZZDDKKBBKBBBKKKBBBKBBKKDDZZZQRRRRMMKK.",
    ".KKMMRRRQZZZDDKKKBKBBKKRRRKKBBKBKKKDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDKKBKBBKRRRRRRRKBBKBKKDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDKKBKBKRRRRRRRRRKBKBKKDDZZZQRRRMMKK.",
    ".KKMMJJJJJZZDKKBKBBKRRRRYRRRRKBBKBKKDZZJJJJJMMKK.",
    ".KKMJTTTTTJZDKKBKBKRRRRYYYRRRRKBKBKKDZJTTTTTJMKK.",
    ".KKHOOOOOOJHOOOOOOOOOOOOOOOOOOOOOOOOOHOOOOOOJHKK.",
    ".KKHOOOOOOJHYYYYYYYYYYYYYYYYYYYYYYYYYHOOOOOOJHKK.",
    ".KKHOOOOOOJHGGGGGGGGGGGGGGGGGGGGGGGGGHOOOOOOJHKK.",
    ".KKHOOOOOOJHGGGGGGGGGGGGGGGGGGGGGGGGGHOOOOOOJHKK.",
    ".KKHJOOOOJJHOOOOOOOOOOOOOOOOOOOOOOOOOHJOOOOJJHKK.",
    ".KKMHJJJJJHHHHHHHHHHHHHHHHHHHHHHHHHHHHHJJJJJHMKK.",
    ".KKMMHHHHHZZDDDDDDDDDDDDDDDDDDDDDDDDDZZHHHHHMMKK.",
    ".KKMMRRRQZZZDDDDDDDDDDJDDDJDDDDDDDDDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDTDDDDDDDDOOODDDDDDDDTDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDDTDDDDGGGGGGGODDDDDTDDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDJJDTDDDGYYMMMGOODDDTDDJJZZZQRRRMMKK.",
    ".KKMMRRRQZZZDJJJDTDGGYPPPMMGODDTDDJJJZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDJJJDTGGMPPPMMMOHTDDJJJDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDDJJJDGGMMMMMMMOHDDJJJDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDDDJJJHGMMMMMMMOHDJJJDDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDDDDJJJGGMMMMMOHDJJJDDDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDDDDJJJHHHMMMHHHJJJDDDDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDDDJDDJJHHHHHHHJJJDJDDDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDDJDDDDJJJHHHDJJJDDDJDDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDDJDDDDDDJJTDTJJJDDDDDJDDZZZQRRRMMKK.",
    ".KKMMRRRQZZZDJDDDDDDDDTJJJJJDDDDDDDJDZZZQRRRMMKK.",
    ".KKMOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOMKK.",
    "KKKOYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYOKKK",
    "KKHOGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGOOHKK",
    "KKKHOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOHKKK",
    ".KKKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKKK.",
    "..KKKMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMKKK..",
    "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
    "....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...."
  ] };

  const note = { x: 33, y: 2, rows: [
    ".........KKKK.........",
    "........KJJJJKK.......",
    "........KJGGJJJKK.....",
    "........KJYYYGJJJKK...",
    "........KJYYGYYGJJJKK.",
    "........KJYYGGGYYGJJJK",
    "........KJYYGGGGGYYGJK",
    "........KJYYGJGGGGGGJK",
    "........KJYYGJJJGGGGJK",
    "........KJYYGJKJJJGGJK",
    "........KJYYGJKKKJJJJK",
    "........KJYYGJK..KKJJK",
    "........KJYYGJK....KK.",
    "....KKKKKJYYGJK.......",
    "..KKGGGGGOGGGJK.......",
    ".KGYYYYYGGGOGJK.......",
    "KGYYFFFYYGGGOJK.......",
    "KGGYYYYYGGGGOHK.......",
    "KGGGGGGGGGGGOHK.......",
    "KHGGGGGGGGGOHHK.......",
    ".KHHGGGGGOHHHK........",
    "..KHHHHHHHHHK.........",
    "...KKKHHHKKK..........",
    "......KKK............."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 9, y + 11, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function span(x, y, width, color) {
    for (let i = 0; i < width; i++) dot(x + i, y, color);
  }

  function disk(x, y, radius, color) {
    for (let j = -radius; j <= radius; j++) {
      const span = Math.floor(Math.sqrt(radius * radius + radius / 2 - j * j));
      for (let i = -span; i <= span; i++) dot(x + i, y + j, color);
    }
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const a = t * Math.PI / 24;
    paint(jukebox);
    for (let j = 0; j < 13; j++) {
      const u = (j - 6) * Math.PI / 12;
      const light = (t + 48 - 2 * j) % 48;
      const x = 22 + Math.round(14.5 * Math.sin(u)), y = 21 - Math.round(14.5 * Math.cos(u));
      disk(x, y, 1, light < 25 ? "X" : "Q");
      if (light < 12) dot(x, y, "W");
    }
    for (let j = 0; j < 12; j++) {
      const c = (t + j) % 16 < 9 ? "n" : "X";
      span(7, 32 + j, 2, c);
      span(36, 32 + j, 2, c);
    }
    tilt(note, 43, 19, Math.sin(2 * a) * .15, 0, -Math.round(5 * Math.abs(Math.sin(a))));
    return canvas;
  };
})();
return jukebox_16bit;
},
rainbow: function(){
const rainbow_16bit = (() => {
  // 雨上がりの虹　12fps・64コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 80;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", S: "#8893b6", A: "#acbfe0", C: "#daeaff",
    W: "#fffefd", R: "#f43c49", Y: "#fff28a", U: "#4db349",
    b: "#2a56ae", d: "#64ceff", g: "#7241b1", o: "#ff6b22"
  };

  const clouds = { x: -4, y: 23, rows: [
    "...........KKKKKKK..............................KKKKKKK.........",
    ".........KKKKKKKKKK...........................KKKKKKKKKK........",
    "........KKKKCCCCCKKK.........................KKKKCCCCCKKK.......",
    ".......KKKWWWWWWWCKKK....................KKKKKKWWWWWWWCKKK......",
    ".....KKKKWWWWWWWWWCKKK.................KKKKKKKWWWWWWWWWCKKK.....",
    "..KKKKKKKWWWWWWWWWCCKK................KKKKCCCCWWWWWWWWWCCKK.....",
    ".KKKKKCCWWWWWWWWWWWCKKK..............KKKWWWWWWWWWWWWWWWWCKKK....",
    ".KKWWWWWWWWWWWWWWWWCAKKKK............KKWWWWWWWWWWWWWWWWWCAKKK...",
    "KKKWWWWWWWWWWWWWWWWCCCKKKK..........KKKWWWWWWWWWWWWWWWWCCCKKKK..",
    "KKWWWWWWAWWWWWWWWWWWWWWCKKK.........KKWWWWWWWAWWWWWWWWWWWWWCKKK.",
    "KKWWWWWWWWWWWWWWWWWWWWWCCKK.........KKWWWWWWWWWWWWWWWWWWWWWCCKK.",
    "KKWWWWWWWWWWWWWWWWWWWWWWCKKK........KKWWWWWWWWAWWWWWWWWWWWWWCKKK",
    "KKAWWWWWWWWWWWWWWWWWWWWWCAKK........KKAWWWWWWWWWWWWWWWWWWWWWCAKK",
    "KKKWWWWWWWWWWWWWWWWWWWWWCAKK........KKKWWWWWWWWWWWWWWWWWWWWWCAKK",
    ".KKAAACWWWWWWWWWWWWWWWWCCAKK.........KKAWWWWWWWWWWWWWWWWWWWCCAKK",
    ".KKKAAAAAAACCCCCWWWWWWWCAKKK.........KKKAACCCCCAACCCWWWWWWWCAKKK",
    "..KKSSAAACCCCCCCAAACCCAAAKK...........KKKAAAAAAACCCCAAACCCAAAKK.",
    "..KKKSSSSAAAAAAASAAAAAAAKKK............KKKSAAAAAAAAAAAAAAAAAKKK.",
    "...KKKKSSSSSSSSSSSKAAAKKKK..............KKKSSSSSSSSSSSSAAAKKKK..",
    "....KKKKKKSSSSSKKKKKKKKKK................KKKKKKSSSSSKKKKKKKKK...",
    "......KKKKKKKKKKKKKKKKK...................KKKKKKKKKKKKKKKKK.....",
    ".........KKKKKKK..............................KKKKKKK..........."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 12, y + 16, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function shine(x, y, radius, color = "W") {
    for (let i = -radius; i <= radius; i++) {
      dot(x + i, y, color);
      dot(x, y + i, color);
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 64;
    const elapsed = (t + 36) % 64;
    const tones = ["g", "b", "d", "U", "Y", "o", "R"];
    const end = Math.PI * Math.min(elapsed / 30, 1);
    for (let y = -28; y <= 0; y++) {
      for (let x = -28; x <= 28; x++) {
        const r = Math.hypot(x, y);
        if (r < 10 || r > 28 || Math.atan2(-y, -x) > end) continue;
        const index = Math.floor((r - 12) / 2.1);
        dot(27 + x, 32 + y, tones[index] || "K");
      }
    }
    paint(clouds);
    if (elapsed >= 28 && elapsed <= 38) shine(47, 25, 5 - Math.abs(elapsed - 33));
    return canvas;
  };
})();
return rainbow_16bit;
},
key: function(){
const key_16bit = (() => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 70;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", W: "#fffefd", G: "#ffbf2f",
    Y: "#fff28a", O: "#ca7026", H: "#733828", N: "#2345b6",
    U: "#1487f2", T: "#4aecff"
  };

  const key = { x: 7, y: 8, rows: [
    "..........................................KKKK...........",
    ".........................................KKKKKK..........",
    "........................................KKKYYKK..........",
    ".......................................KKKYYYKKK.........",
    "......................................KKKYYYGGKKK........",
    ".....................................KKKYYYGGGGKKK.......",
    "....................................KKKYYYGGGGOGKKK......",
    "...................................KKKWWYGGGGGGGGKKK.....",
    "..................................KKKWWWGGGGOGGGGGKKK....",
    ".................................KKKWWWGGGGOGGYYGGGKKK...",
    "................................KKKWWWGGGGOOOGYYYGGGKKK..",
    "...............................KKKWWWGGGGOOOOOGYYYGGGKKK.",
    "..............................KKKYWWGGGGOOOOOKKGYYYGOOKKK",
    "..........................KKKKKKYYYGGGGOOOOOKKKKGYYOOOHKK",
    ".........................KKKKKKYYYGGGGOOOOOKKKKKKGOOOHKKK",
    "........................KKKHKKYYYGGGGOGOOOKKK..KKKOOHKKK.",
    ".......................KKKHOHYYYGGGGGGGGOKKK....KKKHKKK..",
    "......................KKKHOOOHYGGGGOGGGGGKKK.....KKKKK...",
    ".....................KKKHWWOOOHGGGOGGYYGGGKKK.....KKK....",
    "....................KKKHOWWWOOOHGOOOGYYYGGGKKK...........",
    "...................KKKKKHOWWWOOOHOOOOGYYYGGGKKK..........",
    ".................KKKKHGGGGGHWWOOOHOOKKGYYYGOOKKK.........",
    "..........KKKKKKKKKKGYYYYYGGGWGOOOHKKKKGYYOOOHKK.........",
    "........KKKKKKKKKKHGYYYYYYYGGGHGOOOHKKKKGOOOHKKK.........",
    ".......KKKKYYYYYYYGYYDDDDDDDGGGGGOOOHKKKKOOHKKK..........",
    "......KKKYYYYYGGGHYYDDNTTTTDDGGHGGOOOHKKKKHKKK...........",
    ".....KKKYYYWWWWGHYYDDWWWTTUUDDGGHGGOOOHKKKKKK............",
    "....KKKYYWWWWWWGHYYDTWWWTTUUNDGGHGGGOHKKKKKK.............",
    "...KKKYWWWWWWWWGHYYDTWWTTUUUUDGGHOGGHKKK.................",
    "..KKKYWWWWWWWOOOHYYDNTTTUUUUNDGGHHOHKKK..................",
    "..KKYYWWWWGOOHHHHYYDNTTUUUUTNDGGHKHKKK...................",
    ".KKKYWWWWWOHHKKKHOYDNTUUUUTNNDGOHKKKK....................",
    ".KKYWWWWWOHKKKKKHHGDDNNNUUNNDDGHHKKK.....................",
    ".KKYYGWWOHKKKKKKKHOGDDNNNNNDDGOHKKK......................",
    "KKKYYGGOHKKK...KKKHOGDDDDDDDGOHKKK.......................",
    "KKGWWWGOYKK.....KKHHOOGGGGGOOHHKK........................",
    "KKGWWWOHKKK.....KKKKHHOOOOOHHKKKK........................",
    "KKGWWWOYKK.......KKKKHHHHHHHGKKK.........................",
    "KKGYGGOYKK.........KKKKYOGGGGKK..........................",
    "KKGYGGOYKK..........KKKYOGGGGKK..........................",
    "KKOYYGOYKKK.........KKKYOGGGOKK..........................",
    "KKOGYGGYYKK.........KKYYGGGGOKK..........................",
    "KKKGYGGOYKKK.......KKKYOGGGGKKK..........................",
    ".KKOGYGGYYKKKK...KKKKYYGGGGOKK...........................",
    ".KKOGGYGOYYKKKKKKKKKYYOGGGGOKK...........................",
    ".KKKOGYYGOYYYKKKKKYYYOGGGGOKKK...........................",
    "..KKKOYYYGGYYYYYYYYYGGGGGOKKK............................",
    "...KKOOYYYGGGYYYYYGGGGGGOOKK.............................",
    "...KKKOOYYYGGGGGGGGGGGGOOKKK.............................",
    "....KKKKOYYYYYYYGGGGGOOKKKK..............................",
    ".....KKKKOOOOGGGGGOOOOKKKK...............................",
    ".......KKKKKOOOOOOOKKKKK.................................",
    "........KKKKKKKKKKKKKKK..................................",
    "...........KKKKKKKKK....................................."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x, y, 1, 1);
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const sweep = (t - 5) * 7 - 55;
    key.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) {
        let color = row[i];
        const d = i - j - sweep;
        if (Math.abs(d) < 5 && "OGY".includes(color)) {
          color = Math.abs(d) < 2 ? "W" : "Y";
        }
        dot(key.x + i, key.y + j, color);
      }
    });
    const radius = [1, 2, 4, 3, 1][t - 10];
    if (radius) {
      for (let i = -radius; i <= radius; i++) {
        dot(29 + i, 34, "W");
        dot(29, 34 + i, "W");
      }
      if (radius >= 3) dot(34, 38, "W");
    }
    return canvas;
  };
})();
return key_16bit;
},
lightbulb: function(){
const lightbulb_16bit = (() => {
  // 電球　12fps・60コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 73;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#21172c", D: "#35314b", B: "#515778", S: "#778bb2",
    A: "#abc2df", C: "#daefff", W: "#fffef9", O: "#ca7026",
    T: "#ff9d16", G: "#ffbf19", Y: "#ffdf35", F: "#fff38b"
  };

  const lamp = { x: -2, y: -2, rows: [
    "................KKKKKKKKKKKKK..............",
    "..............KKKKKKKKKKKKKKKKK............",
    "............KKKKKSSSSSSSSSSSKKKKK..........",
    "..........KKKKKSSSAACCCCCSSSSSKKKKK........",
    ".........KKKKSAACCCCCCCCCCCCCCSSKKKK.......",
    "........KKKSSCCCCCWWWCCCCCCCCCCASSKKK......",
    ".......KKKSACCCCWWWWWWWWWWWCCCCCASSKKK.....",
    "......KKKSACCCCWWWWWWWWWWWWWWWWCCCSSKK.....",
    ".....KKKSCCCCWWWWWWWWWWWWWWWWWWWCCCAKKK....",
    "....KKKACCCWWWWWWWWWWWWWWWWWWWWWWCCCAKKK...",
    "...KKKACCCWWWWWWWWWWWWWWWWWWWWWWWCCCASKKK..",
    "..KKKSCCCCWWWWWWWWWWWWWWWWWWWWWWWWCCCASKK..",
    "..KKSACCCCWWWWWWWWWWWWWWWWWWWWWWWWWCCASKKK.",
    ".KKKSACCCWWWWWWWWWWWWWWWWWWWWWWWWWWWCCASKK.",
    ".KKSSCCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWCCASKK.",
    ".KKSACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWCASKK.",
    ".KKSACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCAKKK",
    "KKKAACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCASKK",
    "KKSACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCASKK",
    "KKSACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCASKK",
    "KKSSCCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCASKK",
    "KKKSACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWCASSKK",
    ".KKSACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWCCASKKK",
    ".KKSAACCCCWWWWWWWWWWWWWWWWWWWWWWWWWCCCASKK.",
    ".KKSSACCCCCWWWWWWWWWWWWWWWWWWWWWWWCCCAASKK.",
    ".KKKSAACCCCWWWWWWWWWWWWWWWWWWWWWWCCCAASKKK.",
    "..KKSSAACCCCWWWWWWWWWWWWWWWWWWWWWCCAASSKK..",
    "..KKKSSAACCCCWWWWWWWWWWWWWWWWWWWCCAAASKKK..",
    "...KKKSSAACCCWWWWWWWWWWWWWWWWWWCCCAASKKK...",
    "....KKKSSACCCCWWWWWWWWWWWWWWWWCCCAASKKK....",
    ".....KKKSAACCCCWWWWWWWWWWWWWWCCCAASSKK.....",
    "......KKSSAACCCWWWWWWWWWWWWWCCCAASSKKK.....",
    "......KKKSSAACCCWWWWWWCCCCCCCCAAASKKK......",
    ".......KKKSSACCCCCCCCCCCCCCCCCAASKKK.......",
    "........KKKSAACCCCCCCCCCCCCCCAASKKK........",
    ".........KKSSACCCCCCCCCCCCCCCAASKK.........",
    ".........KKKSAACCCCCCCCCCCCCAASKKK.........",
    "..........KKSSACCCCCCCCCCCCCAASKK..........",
    "..........KKBSAAAAAAAAAAAAAAASBKK..........",
    "..........KKBSSSSSSSSSSSSSSSSSBKK..........",
    "..........KKBBBBBBBBBCCCCCCCCCBKK..........",
    "..........KKBCCCWWWWWCCCCCCCCCBKK..........",
    "..........KKBCCCWWWWWCBBBBBBBBBKK..........",
    "..........KKKBBBBBBBBBBBBBBBBBBKK..........",
    "..........KKKBBBBBBBBCCCCCCCCCKKK..........",
    "..........KKBCCCWWWWWCCCCCCCCCBKK..........",
    "..........KKBCCCWWWWWCBBBBBBBBBKK..........",
    "..........KKKBBBBBBBBBBBBBBBBBKKK..........",
    "...........KKBBBBBBBBCCCCCCCCBKK...........",
    "...........KKBCCWWWWWCCCCCCCCBKK...........",
    "...........KKBCCWWWWWCBBBBBBBBKK...........",
    "...........KKKBBBBBBBBBBBBBBBKKK...........",
    "............KKKBDDBBBBBBBDDBKKK............",
    ".............KKKBDDBBBBBDDBKKK.............",
    "..............KKKBDDDDDDDBKKK..............",
    "...............KKKKDDDDDKKKK...............",
    "................KKKKKKKKKKK................",
    "..................KKKKKKK.................."
  ] };

  const glow = { x: 2, y: 2, rows: [
    "..............TYYYYY...............",
    "...........YYYYYYYYYYYYYTT.........",
    ".........YYYYYYYYYYYYYYYYYT........",
    "........YYYYYYFFFFFYYYYYYYYT.......",
    ".......YYYYFFFFFFFFFFFYYYYYYG......",
    ".....GYYYFFFFFFFFFFFFFFFYYYYYG.....",
    "....GYYYFFFFFFFFFFFFFFFFFYYYYYG....",
    "...TYYYFFFFFFFFFFFFFFFFFFFYYYYYT...",
    "...GYYFFFFFFFFFFFFFFFFFFFFFYYYYGT..",
    "..TYYYFFFFFFFFFFFFFFFFFFFFFYYYYYT..",
    "..TYYFFFFFFFFFFFFFFFFFFFFFFFYYYYGT.",
    ".TGYYFFFFFFFFFFFFFFFFFFFFFFFYYYYGT.",
    ".TYYFFFFFFFFFFFFYYYYYFFFFFFFFYYYYG.",
    "TGYYFFFFFFFFFYYYYYYYYYYYFFFFFYYYYGT",
    "TGYYFFFFFFFYYYYYYYYYYYYYYYFFFYYYYGT",
    "TTYYFFFFFFYYYYYYYYYYYYYYYYYFFYYYYGT",
    ".TYYFFFFFFYYYYYYYYYYYYYYYYYFFYYYYT.",
    ".TTYYFFFFYYYYYYYYYYYYYYYYYYYYYYYGT.",
    ".TTYYFFFFYYYYYYYYYYYYYYYYYYYYYYYGT.",
    ".TTYYYFFFYYYYYYYYYYYYYYYYYYYYYYYGT.",
    "..TTYYFFFFYYYYYYYYYYYYYYYYYYYYYGT..",
    "..TTYYYFFFYYYYYYYYYYYYYYYYYYYYYGT..",
    "...TTYYYFFFYYYYYYYYYYYYYYYYYYYGT...",
    "....TTYYYFFFFYYYYYYYYYYYYYYYYGT....",
    ".....TTYYYYFFFFFYYYYYFYYYYYYGT.....",
    "......TTYYYYYYFFFFFYYYYYYYYGT......",
    ".......TTYYYYYYYYYYYYYYYYYTT.......",
    "........TTTYYYYYYYYYYYYYGTT........",
    ".........TTGGGGYYYYYGGGGTT.........",
    ".........TTGGGGGGGGGGGGGT..........",
    "..........TTGGGGGGGGGGGGT..........",
    "..........TTGGGGGGGGGGGTT..........",
    "...........TGGGGGGGGGGGT...........",
    "...........TTTTTTTTTTTTT..........."
  ] };

  const wire = { x: 11, y: 17, rows: [
    "DD......OO.....DD",
    "DOO....OOOO....OO",
    "DOOO...OOOOO..OOO",
    ".DOOOOOOO.OOOOOO.",
    ".DDOOOOO..OOOOOD.",
    ".DDD.OO....OODDD.",
    "..DD.........DD..",
    "..DD.........DD..",
    "..DDD.......DDD..",
    "...DD.......DD...",
    "...DD.......DD...",
    "...DDDAAAAADDD...",
    "....DDAAAAADD....",
    "....DDAAAAADD....",
    "....DDDAAADDD....",
    "....SDDAAADDS....",
    "....SDDAAADDSS...",
    "...SSSAAAAASSS...",
    "...SSSAAAAASSSS..",
    "BBBBBBBBBBBBBBBBB",
    "BBBBBBBBBBBBBBBBB"
  ] };

  const gloss = { x: 5, y: 4, rows: [
    ".........WW..................",
    ".......WWWWWWW...............",
    "......WWWWWWW................",
    ".....WWWWWW..................",
    "...WWWWWWW...................",
    "..WWWWWW.....................",
    "..WWWWW......................",
    ".WWWWWW......................",
    ".WWWWW.......................",
    "WWWWWW.......................",
    "WWWWW........................",
    ".............................",
    "WWW..........................",
    "WWW..........................",
    "WWW..........................",
    "WWW..........................",
    ".............................",
    "...........................WW",
    "..........................WWW",
    ".........................WWW.",
    ".........................WW..",
    "........................WWW..",
    ".......................WWW...",
    ".......................WW...."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 17, y + 10, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function stroke(x, y, endX, endY, width, color) {
    const length = Math.max(Math.abs(endX - x), Math.abs(endY - y), 1);
    const offset = Math.floor(width / 2);
    for (let j = 0; j <= length; j++) {
      const u = Math.round(x + (endX - x) * j / length) - offset;
      const v = Math.round(y + (endY - y) * j / length) - offset;
      for (let a = 0; a < width; a++) {
        for (let b = 0; b < width; b++) dot(u + a, v + b, color);
      }
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 60;
    const on = pulse(t, 4, 14, 36, 52);
    paint(lamp);
    if (on > .15) {
      glow.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) {
          const x = glow.x + i, y = glow.y + j;
          if (Math.hypot(x - 19, y - 20) < 21 * on) dot(x, y, row[i]);
        }
      });
    }
    paint(wire);
    if (on > .2) {
      const filament = on > .78 ? "W" : "G";
      for (const [x, y, u, v] of [[13, 19, 17, 22], [17, 22, 20, 18], [20, 18, 23, 22], [23, 22, 27, 19]]) {
        stroke(x, y, u, v, 2, filament);
      }
    }
    paint(gloss);
    return canvas;
  };
})();
return lightbulb_16bit;
},
target: function(){
const target_16bit = (() => {
  // 命中の的　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 83;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", C: "#daeaff",
    W: "#fffefd", M: "#7e1933", E: "#bf1c39", R: "#f43c49",
    P: "#ff8980", H: "#733828", G: "#ffbf2f", F: "#fff2ce",
    b: "#2a56ae", d: "#64ceff"
  };

  const target = { x: 7, y: -2, rows: [
    "...................KKKKKKKKKKK.....................",
    "...............KKKKKKKKKKKKKKKKKKK.................",
    ".............KKKKKKKRRRRRRRMBKKKKKKK...............",
    "...........KKKKKRRRRRRRRRRRRRRRMBKKKKK.............",
    "..........KKKKRRRRRRRRRRRRRRRRRRRMBKKKKK...........",
    ".........KKKRRRRRRRRRRRRRRRRRRRRRRRMBKKKK..........",
    ".......KKKKRRRRRRRRRRWWWWWRRRRRRRRRRMMBKKK.........",
    "......KKKKRRPPPPPWWWWWWWWWWWWWRRRRRRRMMBKKK........",
    "......KKRRRRPPPPPWWWWWWWWWWWWWWWRRRRRRRMBKKK.......",
    ".....KKKRRRPPCWWWWWWWWWWWWWWWWWWWCRRRRRMMBKKK......",
    "....KKKRRRPPPWWWWWWWWRRRRRWWWWWWWWCRRRRRMMBKKK.....",
    "...KKKRRRPPPWWWWWWRRRRRRRRRRRWWWWWWCRRRRRMMBKKK....",
    "...KKRRRPPPWWWWWRRRRRRRRRRRRRRRWWWWWCRRRRRMBBKK....",
    "..KKKRRPPPWWWWWRRRRRRRRRRRRRRRRRWWWWWCRRRRMMBKKK...",
    "..KKRRPPPWWWWWRRRRRRRRRRRRRRRRRRRWWWWWRRRRRMBBKK...",
    ".KKKRRPPCWWWWRRRRRRRRRFFFRRRRRRRRRWWWWCRRRRMMBKKK..",
    ".KKRRRRRWWWWERRRRRRFFFFFFFFFRRRRRREWWWWRRRRRMBBKK..",
    ".KKRRRRCWWWWRRRRRRFFFFFFFFFFFRRRRRRWWWWCRRRRMMBKKK.",
    ".KKRRRRCWWWERRRRRFFFFFRRRFFFFFRRRRREWWWCRRRRMMBBKK.",
    "KKKRRRRCWWWERRRRFFFFMRRRRRMFFFFRRRREWWWCRRRRMMBBKK.",
    "KKRRRRRWWWWRRRRRFFFMRRRRRRRMFFFRRRRRWWWWRRRRRMBBKK.",
    "KKRRRRCWWWERRRRRFFFRRRRRRRRRFFFRRRRREWWWCRRRRMMBKKK",
    "KKRRRRCWWWERRRRFFFMRRRRRRRRRMFFFRRRREWWWCRRRRMMBBKK",
    "KKRRRRCWWWERRRRFFFMRRRRRRRRRMFFFRRRREWWWCRRRRMMBBKK",
    "KKRRRRCWWWERRRRFFFMMRRRRRRRMMFFFRRRREWWWCRRRRMMBBKK",
    "KKRRRRCCWWEERRRRFFFMMRRRRRMMFFFRRRREEWWCCRRRRMMBBKK",
    "KKRRRRRCWWWERRRRFFFMMMRRRMMMFFFRRRREWWWCRRRRRMMBBKK",
    "KKMRRRRCWWWERRRRFFFFMMMMMMMFFFFRRRREWWWCRRRRMMMBBKK",
    "KKBRRRRCWWWEERRRRFFFFFMMMFFFFFRRRREEWWWCRRRRMMBBBKK",
    "KKDRRRRCCWWWERRRRRFFFFFFFFFFFRRRRREWWWCCRRRRMMBBDKK",
    "KKKRRRRRCWWWEERRRRRFFFFFFFFFRRRRREEWWWCRRRRRMMBBKKK",
    ".KKMRRRRCCWWWEERRRRRRRFFFRRRRRRREEWWWCCRRRRMMMBBKK.",
    ".KKBRRRRRCCWWWEERRRRRRRRRRRRRRREEWWWCCRRRRRMMBBBKK.",
    ".KKDMRRRRCCCWWWEEERRRRRRRRRRREEEWWWCCCRRRRMMMBBDKK.",
    ".KKKBRRRRRCCCWWWEEEEERRRRREEEEEWWWCCCRRRRRMMBBBKKK.",
    "..KKDMRRRRRCCCWWWWEEEEEEEEEEEWWWWCCCRRRRRMMMBBDKK..",
    "..KKKBMRRRRRCCCWWWWWWEEEEEWWWWWWCCCRRRRRMMMBBBKKK..",
    "...KKDMMRRRRRCCCCWWWWWWWWWWWWWCCCCRRRRRMMMMBBDKK...",
    "...KKKBMRRRRRRRCCCCCCWWWWWCCCCCCRRRRRRRMMMBBBKKK...",
    "....KKDBMMRRRRRRRCCCCCCCCCCCCCRRRRRRRMMMMBBBDKK....",
    "....KKKDBMMRRRRRRRRRRCCCCCRRRRRRRRRRMMMMBBBDKKK....",
    ".....KKKDBMMRRRRRRRRRRRRRRRRRRRRRRRMMMMBBBDKKK.....",
    "......KKKDBMMMRRRRRRRRRRRRRRRRRRRMMMMMBBBDKKK......",
    ".......KKKDBBMMMRRRRRRRRRRRRRRRMMMMMBBBBDKKK.......",
    "........KKKDBBBMMMMMRRRRRRRMMMMMMMBBBBBDKKK........",
    ".........KKKDDBBBMMMMMMMMMMMMMMMBBBBBDDKKK.........",
    "..........KKKKDDBBBBBMMMMMMMBBBBBBBDDKKKK..........",
    "...........KKKKKDDBBBBBBBBBBBBBBBDDKKKKK...........",
    ".............KKKKKDDDDBBBBBBBDDDDKKKKK.............",
    "...............KKKKKKKDDDDDDDKKKKKKK...............",
    ".................KKKKKKKKKKKKKKKKK.................",
    ".....................KKKKKKKKK....................."
  ] };

  const arrow = { x: 0, y: 19, rows: [
    ".............................KKK.",
    "........................KKKKKCCBK",
    ".....................KKKBBBCCCBBK",
    "....................KBBBCCCCCBBK.",
    ".....................KCCCCCCCBBK.",
    "......................KCCGHHBBBK.",
    ".......................KGHHHBBK..",
    "......................KGHHHHBBK..",
    ".....................KGHHHHBBBK..",
    "....................KGHHHHKBBK...",
    "...................KGHHHHK.KBK...",
    "..................KGHHHHK...K....",
    ".................KGHHHHK.........",
    "...........K....KGHHHHK..........",
    "..........KbK..KGHHHHK...........",
    ".........KbbK.KGHHHHK............",
    "........KbdbKKGHHHHK.............",
    "......KKbddbKGHHHHK..............",
    ".....KbbdddbGHHHHK...............",
    "....KbbddddbHHHHK................",
    "...KbbdddddbCCHKKK...............",
    "..KbbddddddCCCbbbbK..............",
    ".KbbddddddCCCdddbK...............",
    ".KbddddddCCCdddbK................",
    ".KbdddddCCCdddbbK................",
    ".KbddddCCCdddbbK.................",
    ".KbdddCCCddbbbK..................",
    ".KdddCCCddbbbK...................",
    "KbddCCCdbbbbbK...................",
    "KbdCCCbbbbbbK....................",
    "KbCCCbbbbbbK.....................",
    "KCCCbbbbKKK......................",
    "KCCbKKKK.........................",
    ".KKK............................."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 19, y + 10, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    paint(target);
    const age = (t + 16) % 48;
    if (age >= 6) {
      const shift = Math.max(0, 10 - age) * 3;
      const wobble = [0.1,-0.14,0.1,-0.07,0.05,-0.04,0.02][age - 10] || 0;
      tilt(arrow, 30, 21, wobble, -shift, shift);
    }
    return canvas;
  };
})();
return target_16bit;
},
spear: function(){
const spear_16bit = (() => {
  // 槍　12fps・40コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 74;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#3e526b", S: "#7294af",
    A: "#9ac8db", C: "#daeaff", W: "#fffefd", M: "#7e1933",
    E: "#bf1c39", R: "#f43c49", P: "#ff8980", j: "#482333",
    H: "#733828", O: "#ca7026", T: "#ea9647", I: "#ffdf9e"
  };

  const staff = { x: -3, y: -2, rows: [
    "...................................................KKKK.",
    ".................................................KKKKKKK",
    "..............................................KKKKKKDDKK",
    "...........................................KKKKKKKDSSDKK",
    ".........................................KKKKKKDDSWWSKKK",
    ".......................................KKKKKDDDSWWWSDKK.",
    ".....................................KKKKKDDSWWWWCBSKKK.",
    "....................................KKKKDDSWWWWCCBSDKK..",
    "..................................KKKKDDSWWWWCWCBBSDKK..",
    "................................KKKKKDSCWWWCCWCBBSSKKK..",
    "...............................KKKKDDSCWWWCCWCBBBSDKK...",
    "..............................KKKDDDSWWWWCCWCBBBSSDKK...",
    "..............................KKDDSCWWWWCCWCBBBSSDKKK...",
    "..............................KKDSCWWWWCCWCBBBBSSDKK....",
    "..............................KKDSWWWWCCWCBBBBASDKKK....",
    "..............................KKDSWWWCCWCBBBBASSDKK.....",
    ".............................KKKDCWWCCWCBBBBAASDKKK.....",
    "............................KKKDSCWCCWCBBBBAASSDKK......",
    "...........................KKKESCCCCWCBBBBBAASDKKK......",
    "..........................KKKRRECCCCCBBBBBAASDDKK.......",
    ".........................KKKERPRECCCBBBBSAAADDKKK.......",
    "........................KKKEEERPPECBBBBSAAASDKKK........",
    ".......................KKKRPEEERRPRBBBSSSSSDDKK.........",
    ".......................KKERRPPEERRRRBSDDDDDDKKK.........",
    "......................KKKjERRRPEEERRRDDKKKKKKK..........",
    ".....................KKKjHIERRRREEERRHKKKKKKK...........",
    "....................KKKjHITTERRRREEEHKKK................",
    "...................KKKjHITTOOHERRREHKKK.................",
    "..................KKKjHITTOOOHHERRHKKK..................",
    ".................KKKjHITTOOOHHjHEHKKK...................",
    "................KKKjHITTOOOHHjKKHKKK....................",
    "...............KKKjHITTOOOHHjKKKKKK.....................",
    "..............KKKjHITTOOOHHjKKKKKK......................",
    ".............KKKjHITTTOOHHjKKK..........................",
    "............KKKjHITTTOOOHjKKK...........................",
    "...........KKKjHITTTOOOHjKKK............................",
    "..........KKKjHITTTOOOHjKKK.............................",
    ".........KKKjHITTTOOOHjKKK..............................",
    "........KKKjHITTTOOOHjKKK...............................",
    ".......KKKjHTTTTOOOHjKKK................................",
    "......KKKjHTTTTOOOHjKKK.................................",
    ".....KKKjHTTTTOOOHjKKK..................................",
    "....KKKjHTTTTOOOHjKKK...................................",
    "...KKKjHTTTTOOOHjKKK....................................",
    "..KKKBHTTTTOOOHjKKK.....................................",
    ".KKKBABTTTOOOHjKKK......................................",
    "KKKBAWWBTOOOHjKKK.......................................",
    "KKBAWWWABOOHjKKK........................................",
    "KKBAWWAAABHjKKK.........................................",
    "KKKBAAAAAABKKK..........................................",
    ".KKBAAAAABKKK...........................................",
    ".KKBBAABBKKK............................................",
    ".KKKKBBBKKK.............................................",
    "..KKKKKKKK..............................................",
    "....KKKKK..............................................."
  ] };

  const ties = { x: 2, y: 9, rows: [
    ".......K..................",
    "......KMK.................",
    "......KMMK................",
    "......KMEMK...............",
    "......KMREMKKKK...........",
    ".....KMMRREMMMMKKKKK......",
    ".....KMERRREEEEMMMMMK.....",
    ".....KMERRRPPPPPPREMMK....",
    "......KMEERRRRRRRRREMMK...",
    ".......KMMEERRRREEERREMK..",
    "....KKKKMMMMEEEMMMMERREMK.",
    "...KMMMMRRRMMMMKKKMMMMREMK",
    "..KMMRRRRRRRRMMKKKKMMMMMK.",
    "..KMRRRRRRRRRRRMMMMRRRMMK.",
    ".KMRRRRMMMRRRRRRRRRRRMMK..",
    "KMMMMMKKKKMMRRRRRRRRRMK...",
    ".KKKKK....KMMRRRRRRRMK....",
    "...........KKMMRRRMMMK....",
    ".............KMMMMKKK.....",
    "..............KKKK........"
  ] };

  const knot = { x: 21, y: 17, rows: [
    "...KKK...",
    "..KRRRK..",
    ".KPPPRRK.",
    "KMPPPRRMK",
    "KMPPPRRMK",
    "KMMRRRMMK",
    ".KMMMMMK.",
    "..KMMMK..",
    "...KKK..."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 13, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 40;
    const thrust = pulse(t, 8, 11, 14, 24);
    const d = Math.round(4 * thrust - pulse(t, 3, 6, 7, 9));
    const flutter = .20 * pulse(t, 9, 14, 16, 22) - .16 * pulse(t, 15, 21, 22, 31);
    tilt(ties, 24, 21, flutter + .04 * Math.sin(t * Math.PI / 10), d, -d);
    paint(staff, d, -d);
    paint(knot, d, -d);
    return canvas;
  };
})();
return spear_16bit;
},
scissors: function(){
const scissors_16bit = (() => {
  // 切り取り　12fps・48コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 78;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#59587b", A: "#acbfe0",
    C: "#daeaff", W: "#fffefd", c: "#258ee8", d: "#64ceff",
    m: "#981859", r: "#de4180", p: "#ff90b5", u: "#ffcedc"
  };

  const band = { x: 37, y: 1, rows: [
    "..KKKKKKKKK..",
    ".KrmmmmmmmrK.",
    "KruuuuuuuuurK",
    "KrppppppppmrK",
    "KrppppppppmrK",
    "KrppppppppmrK",
    "KrppppppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrpuupppppmrK",
    "KrruummmmmrrK",
    ".KrrrrrrrrrK.",
    "..KKKKKKKKK.."
  ] };

  const top = { x: -1, y: 1, rows: [
    ".........KKKKK...........................................",
    "......KKKBBBBBKKK........................................",
    ".....KBBBcccccBBBK.......................................",
    "....KBBccdddddccBBK......................................",
    "...KBccdddddddddccBK.....................................",
    "..KBcddddcccccddddcBK....................................",
    ".KBccddcccKKKcccddccBK...................................",
    ".KBcddccKK...KKccddcBK...................................",
    "KBccddcK.......KcddccBK..................................",
    "KBcddcK.........KcddcBK..................................",
    "KBcddcK.........KcddcBK..................................",
    "KBcddcK.........KcddcBK..................................",
    "KBccddcK.......KcddccBK..................................",
    ".KBcddccKK...KKccddcBBBK.................................",
    ".KBccddcccKKKcccddBBBBBBK................................",
    "..KBcddddcccccddBBAAAAABBK...............................",
    "...KBccdddddddddcBBAAAAABBK..............................",
    "....KBBccdddddccBBBBAAAAABK..............................",
    ".....KBBBcccccBBBKBBBAAAAABK.............................",
    "......KKKBBBBBKKK.KBBBAAAABBKK...........................",
    ".........KKKKK.....KBBBAAAABBBKKK........................",
    "....................KBBAAAAAABBBBKKK.....................",
    "....................KBBBAAAAWWAABBBBKKK..................",
    ".....................KBBBAAAAAWWWAABBBBKKK...............",
    "......................KBBBAAAAAAAWWWAABBBBKKK............",
    ".......................KKBBAAAAAAAAAWWWAAABBBKKK.........",
    ".........................KKBBAAAAAAAAAAWWWWAABBBKKK......",
    "...........................KKKBBBAAAAAAAAAAWWWAABBBKKK...",
    "..............................KKKKBBBAAAAAAAAAWWWAABBBKK.",
    "..................................KKKKBBBAAAAAAAAWWAABBBK",
    "......................................KKKBBBBAAAAAAAAABBK",
    ".........................................KKKKBBBBAAAAABBK",
    ".............................................KKKKBBBBAAK.",
    ".................................................KKKKBBK.",
    ".....................................................KK.."
  ] };

  const bottom = { x: -1, y: 9, rows: [
    ".....................................................KK..",
    "..................................................KKKBBK.",
    "..............................................KKKKBBBCCK.",
    "...........................................KKKBBBBCCCCBBK",
    "........................................KKKBBBCCWWCCBBBBK",
    "....................................KKKKBBBCCWWWCCBBBBBBK",
    ".................................KKKBBBBCCWWWCCCBBBBBBKK.",
    "..............................KKKBBBBCCWWWCCCCBBBBBBKK...",
    "..........................KKKKBBBBCWWWWCCCCCBBBBBBKK.....",
    "........................KKBBBBCCWWWCCCCCCCBBBBBBKK.......",
    ".......................KBBBCCWWWCCCCCCCCBBBBBKKK.........",
    "......................KBBCCWWCCCCCCCCCBBBBBKK............",
    ".....................KBBCCCCCCCCCCCCBBBBBKK..............",
    "....................KBBCCCCCCCCCCCBBBBKKK................",
    ".........KKKKK.....KBCCCCCCCCCCCBBBBKK...................",
    "......KKKBBBBBKKK.KBCCCCCCCCCCBBBBKK.....................",
    ".....KBBBcccccBBBKBCCCCCCCCCBBBBKK.......................",
    "....KBBccdddddccBBCCCCCCCCBBBBKK.........................",
    "...KBccdddddddddBBBCCCCCCBBBKK...........................",
    "..KBcddddcccccdddBBBBCCBBBBK.............................",
    ".KBccddcccKKKcccddcBBBBBBKK..............................",
    ".KBcddccKK...KKccddcBBBKK................................",
    "KBccddcK.......KcddccBK..................................",
    "KBcddcK.........KcddcBK..................................",
    "KBcddcK.........KcddcBK..................................",
    "KBcddcK.........KcddcBK..................................",
    "KBccddcK.......KcddccBK..................................",
    ".KBcddccKK...KKccddcBK...................................",
    ".KBccddcccKKKcccddccBK...................................",
    "..KBcddddcccccddddcBK....................................",
    "...KBccdddddddddccBK.....................................",
    "....KBBccdddddccBBK......................................",
    ".....KBBBcccccBBBK.......................................",
    "......KKKBBBBBKKK........................................",
    ".........KKKKK..........................................."
  ] };

  const rivet = { x: 21, y: 17, rows: [
    "....KKK....",
    "...KAAAK...",
    "..KCCCAAK..",
    ".KCCCCCAAK.",
    "KDACCCAAADK",
    "KDAAAAAAADK",
    "KDDAAAAADDK",
    ".KDDAAADDK.",
    "..KDDDDDK..",
    "...KDDDK...",
    "....KKK...."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 12, y + 12, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 48;
    const angle = t < 40 ? 0.34 * Math.max(0, Math.sin(t * Math.PI / 10)) : 0;
    const cut = Math.max(0, Math.min(10, t - 25));
    band.rows.forEach((row, j) => {
      const dy = j > 21 ? cut : 0;
      for (let i = 0; i < row.length; i++) dot(band.x + i, band.y + j + dy, row[i]);
    });
    tilt(top, 26, 22, -angle);
    tilt(bottom, 26, 22, angle);
    paint(rivet);
    return canvas;
  };
})();
return scissors_16bit;
},
axe: function(){
const axe_16bit = (() => {
  // 斧　12fps・40コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 74;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#40435e", S: "#677e9b",
    A: "#9eb8d2", C: "#daeeff", W: "#fffefd", j: "#482333",
    H: "#733828", J: "#aa5128", O: "#ca7026", T: "#ea9647",
    I: "#ffdf9e"
  };

  const axe = { x: -2, y: -2, rows: [
    "........................................KKK.............",
    ".........................KKK...........KKKKKK...........",
    "........................KKKKKK........KKKjKKKKK.........",
    ".......................KKKDKKKK......KKKjHjjKKKK........",
    "......................KKKDBDDKKK.....KKjHHJHjjKKK.......",
    "......................KKDBCBDDKKKK..KKKHHJJJJHjKK.......",
    ".....................KKKBCCCBBDKKKKKKKjHJJJJHjKKK.......",
    "....................KKKDBCCCCBBDDKKKKjHJJJJJHjKK........",
    "...................KKKDBCCCCAAABDDKKjHHJJJJHjKKK........",
    "..................KKKDBCCCCCAAAABDDjHHJJJJHjjKK.........",
    "..................KKDBCCCCCAAAAAADBDDJJJJJHjKKK.........",
    ".................KKKDBCCCCAAAAAADDAADDJJJHjKKK..........",
    "................KKKDBCCCCAAAAAADDAAADDDJJHjKK...........",
    "................KKDBCCCCCAAAAAADWAASSSDJHjKKK...........",
    "................KKDDBCCCAAAAAADWAASSSSSDjjKK............",
    "................KKKDBBCAAAAAADWAASSSSSDDjKKK........KKK.",
    ".................KKDDBSAAAAADDWWWASSSDDDDKK........KKKKK",
    ".................KKKDBBSSAADDWDDADDSSDBDDKKK.....KKKKDKK",
    "..................KKDDBBSSADWAADDDSSDBBBDDKKKKKKKKKKDDKK",
    "..................KKKDDBBBDAAASSDSSDSSBBDDDKKKKKKKDDADKK",
    "...................KKKKDDDSAASSSSSDDSSSSBBDDDDDKKDDBADKK",
    "....................KKKKDDDSSSSSSSDSSSSSSBBBDDDDDBBAADKK",
    "......................KKKjDDDSSSSDSSSSSSSSSBBBDDBBSAADKK",
    ".....................KKKjHODDDDSDSSSSSSSSSSSSBBBSSACADKK",
    "....................KKKjHOOOJDDDDSSSSSSSSSSSSSSSSSCCADKK",
    "...................KKKjHOOOJJDDDSSSSSSSSSSSSSSSSSACCADKK",
    "..................KKKjHIOOJJJJDBBSSSSSSSSSSSSSSSSCCAADKK",
    ".................KKKjHIOOOJJJJDDBSSSSSSSSSSSSSSSACCAADKK",
    "................KKKjHIOOOJJJHjjDBBSSSSSSSSSSSSSACCCAADKK",
    "...............KKKjHIOOOJJJHjjKDDBSSSSSSSSSSSSAAWWCADKKK",
    ".............KKKKjOIOOOJJJHjjKKKDBBSSSSSSSSSSSAWWWAADKK.",
    "............KKKKjOIOOOJJJHjjKKKKDBBSSSSSSSSSSACWWCADKKK.",
    "...........KKKjHOIOOOJJJHjKKKKKKDBBSSSSSSSSSACWWWADDKK..",
    "..........KKKjHOOOOOJJHHjKKKK.KKDBBSSSSSSSSACWWWABDKKK..",
    ".........KKKjHOOOOJJJHjjKKK..KKKBBBSSSSSSACCCWWAADDKK...",
    "........KKKjOOOOOJJJHjKKKK...KKDBBSSSSSSACCWWCAADDKKK...",
    ".......KKKjOOOOOJJJHjKKKK....KKDBBSSSSSACCWWWAADDKKK....",
    "......KKKjOTHOOJJJHjKKK.....KKKDBBSSSSACWWWWADDDKKK.....",
    ".....KKKjOTTTHJJJJjKKK.....KKKDBBBSSAACWWWWADDKKKK......",
    "....KKKjHTTTOHJJJHjKK.....KKKDBBBBAACCWWWAADDKKKK.......",
    "....KKjHOTTOOJHJHjKKK....KKKDDBBAACCCCWWADDDKKK.........",
    "...KKKjOTTTOJJJHjKKK....KKKDDBBACCCAAAADDDKKKK..........",
    "..KKKjOTTTOJJJHjKKK.....KKDDBBBBAAADDDDKKKKKK...........",
    ".KKKjHHTTOOJJHjjKK......KKKKKDDDDDKKKKKKKKK.............",
    "KKKjHOOHOOJJJjjKKK.......KKKKKKKKKKKKKKK................",
    "KKjHOOOOHJJJHjKKK...........KKKKKKK.....................",
    "KKKjHOOOJHJHjKKK........................................",
    ".KKKjOOOJJHjjKK.........................................",
    "..KKjHOJHHjjKKK.........................................",
    "..KKKjHHjjjKKK..........................................",
    "...KKKjjjKKKK...........................................",
    "....KKKKKKKK............................................",
    ".....KKKKK.............................................."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 9, y + 14, 1, 1);
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 40;
    const lift = pulse(t, 3, 10, 12, 17);
    const chop = pulse(t, 12, 17, 19, 29);
    tilt(axe, 6, 42, .21 * chop - .105 * lift);
    return canvas;
  };
})();
return axe_16bit;
},
herb: function(){
const herb_16bit = (() => {
  // 薬草　12fps・64コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 74;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", Y: "#ebff96", I: "#ffdf9e", V: "#103e30",
    N: "#13703a", U: "#39ae38", L: "#96e044"
  };

  const stalk = { x: 16, y: 30, rows: [
    "..........KKKK.",
    "........KKKKKKK",
    "......KKKKKVVKK",
    "....KKKKKVVVVKK",
    "..KKKKKVVVVVVKK",
    ".KKKKVVVVNNVVKK",
    ".KKVVVVNNNNVVKK",
    ".KKKVNNNNNNVVKK",
    "..KKVNNNNNNVKKK",
    "..KKKVNNNLLVKK.",
    "...KKVNNNLLVKK.",
    "...KKKVNLLLVKK.",
    "...KKKVNLLNVKK.",
    "...KKVNLLLNVKK.",
    "..KKKVNLLNNVKK.",
    "..KKVNLLLNVKKK.",
    ".KKKVNLLNNVKK..",
    ".KKVNLLLNVVKK..",
    "KKKVNLLNNVKKK..",
    "KKVIIIIIVVKK...",
    "KKKKVNNNVKKK...",
    ".KKKKKKVVKK....",
    "...KKKKKKKK....",
    "......KKKK....."
  ] };

  const middle = { x: 10, y: -2, rows: [
    "..................KKK......",
    ".................KKKKK.....",
    "...............KKKKVKK.....",
    "..............KKKKVVKK.....",
    ".............KKKVVNVKKK....",
    "...........KKKKVVNUVVKK....",
    "..........KKKKVVNULNVKK....",
    ".........KKKVVNNULLNVKK....",
    "........KKKVVNNULLUNVKKK...",
    ".......KKKVVNULLLLUUVVKK...",
    "......KKKVVNULLYLLUUNVKK...",
    ".....KKKVVNULLYLLUUUNVKKK..",
    "....KKKVVNULYYYLLUUUNVVKK..",
    "...KKKVVNULYYYLLVUUUUNVKKK.",
    "...KKVVNNUYYYYLLVUULUNVVKK.",
    "..KKKVNNULYYYLLVVUULUUNVKKK",
    "..KKVVNULNNYLLUVUULLUUNVVKK",
    "..KKVNNULNNLLLVVUULLLUUNVKK",
    ".KKKVNULLNNNLUVVULLLLUUNVKK",
    ".KKVVNULYYNNUVVVULLLLUUNVKK",
    ".KKVNNULYLNNNVVULLLLLUUNVKK",
    "KKKVNNULLLUNNVVULLLLUUUNVKK",
    "KKVNNNLLLUUNNNVULLLLNNNVKKK",
    "KKVNNULLUUUVNNVULLLNNNNVKK.",
    "KKVNNULUUUUVLNUULNNNNUNVKK.",
    "KKVVNUUUUUVVLVUUNNNNUNNVKK.",
    "KKKVNUUUUUVVLVUNNNUUUNNVKK.",
    ".KKVNNUUUUVVLNNNNUUUNNVVKK.",
    ".KKVVNUUUUVVLNNNUUUNNNVKKK.",
    ".KKVVNNUUUVLNNNUUUNNNVVKK..",
    ".KKKVNNNUUVLVVNUUUNNNVKKK..",
    "..KKVVNNNUVLVVNUUNNNVVKK...",
    "..KKVVNNNUULVVNUNNNNVKKK...",
    "..KKKVVNNNULVVNNNNNVVKK....",
    "...KKKVVNNNVVVNNNNVVKKK....",
    "....KKVVNNNNVVNNNNVVKK.....",
    "....KKKVVNNNVVNNNVVKKK.....",
    ".....KKKVVNNVVNNNVVKK......",
    "......KKKVVNVVNNVVKKK......",
    ".......KKKVNNVNVVKKK.......",
    "........KKKVNVNVKKK........",
    ".........KKVVNVVKK.........",
    ".........KKKVVVKKK.........",
    "..........KKKVKKK..........",
    "...........KKKKK...........",
    "............KKK............"
  ] };

  const left = { x: -2, y: 20, rows: [
    ".KKKKKKKKKKKKKK..............",
    "KKKKKKKKKKKKKKKKK............",
    "KKVVVVVVVVVVVVKKKKKK.........",
    "KKVNUUUUUNNNNNNVKKKKKK.......",
    "KKKNUUUUUUUUUUUNNVVKKKK......",
    ".KKVNUULLYYYYLLLUNNVVKKK.....",
    ".KKVNUUULYYYYYYYLLNNNVKK.....",
    ".KKVNNUUUULLYYYYLLLLNNKKK....",
    ".KKKVNUUUVUULLLLLVLLUNVKKK...",
    "..KKVNUUUUVVUULLLVLLLNNVKK...",
    "..KKVNNUUUUVVVUULVVLLNNVKKK..",
    "..KKVNNUUUUUUVVVUVVLLLNNVKK..",
    "..KKKVNNUUUUUUVVVVVVLLNNVKK..",
    "...KKVNNUUUUUUUVVVVVLLNNVKKK.",
    "...KKVVNNUUUUUUUVVVVVLLNNVKK.",
    "...KKKVNNNUUUUUUUVVVVVLNNVKK.",
    "....KKKVNNNUNNNNNNNNVVUNNVKK.",
    ".....KKVNNNNUUUUUUUUVVVNNVKK.",
    ".....KKKVNNNNNNNNNNNNVVVNVKK.",
    "......KKKVVNNNNNNNNNNNVVVNKKK",
    ".......KKKKVVNNNNNNNNNNNVNVKK",
    "........KKKKKVVNNNNNNNNNNVVKK",
    "..........KKKKKVVVVVVVVVVVVKK",
    "............KKKKKKKKKKKKKKKKK",
    "..............KKKKKKKKKKKKKK."
  ] };

  const right = { x: 21, y: 15, rows: [
    ".........................KKKKK.",
    "....................KKKKKKKKKKK",
    ".................KKKKKKKKKVVVKK",
    "...............KKKKKKVVVVVNNVKK",
    ".............KKKKKVVVVNNNUUNVKK",
    "...........KKKKKVVVNNNUULLUNKKK",
    "..........KKKKVVVNNUUULLLUNVKK.",
    ".........KKKVVVNUUULLLLLUUNVKK.",
    "........KKKVVNUUULYYLLLUUUNVKK.",
    ".......KKKVNNUUULYYYLUVUUNNVKK.",
    ".......KKVNNUULYYYYLUVUUUNNVKK.",
    "......KKKVNUULYYYYLVVUUUNNVKKK.",
    ".....KKKVNNUNNYYLLVVUUUUNNVKK..",
    "....KKKVNNULNNYLLVVVUUUNNNVKK..",
    "....KKVNNUULNNLVVVVUUUUNNVKKK..",
    "...KKKVNUULLNNVVVVUUUUNNNVKK...",
    "..KKKVNUUULLNNVVVUVVVNNNVKKK...",
    "..KKVNNUULLVNNVVVVVVNNNNVKK....",
    "..KKVNUUULVVNNVVVVLLNNNVKKK....",
    ".KKKVNUULVVVVVLLLLUNNNNVKK.....",
    ".KKVNNUUVVVLLLUUUUNNNNVKKK.....",
    ".KKVNNUUVVVVUUUUNNNNNVKKK......",
    ".KKVNUUVVVVUUUNNNNNVVKKK.......",
    ".KKVNUVVVVUUNNNNNNVKKKK........",
    "KKKNNVVVNNNNNNNNVVKKKK.........",
    "KKVNNVVNNNNNNVVVVKKK...........",
    "KKVNVVNVVVVVVVVKKKK............",
    "KKVVVVVVVKKKKKKKKK.............",
    "KKKKKKKKKKKKKKKK...............",
    ".KKKKKKKKK....................."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 12, y + 12, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const w = part.rows[0].length, h = part.rows.length;
    const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
    const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
    const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
    const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
    for (let y = y0 - ry; y <= y0 + ry; y++) {
      for (let x = x0 - rx; x <= x0 + rx; x++) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
      }
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 64;
    const wind = t * Math.PI / 32;
    paint(stalk);
    tilt(middle, 23, 41, -.125 * pulse(t, 9, 25, 28, 44));
    tilt(left, 23, 41, .13 * Math.sin(wind));
    tilt(right, 24, 41, .115 * Math.sin(wind - 1.4));
    return canvas;
  };
})();
return herb_16bit;
},
fountain: function(){
const fountain_16bit = (() => {
  // 広場の噴水　12fps・36コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 71;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", B: "#59587b", S: "#8893b6", A: "#acbfe0",
    C: "#daeaff", W: "#fffefd", b: "#2a56ae", c: "#258ee8",
    d: "#64ceff", n: "#bcf4ff"
  };

  const stone = { x: -2, y: 7, rows: [
    "..........................KKKKK..........................",
    ".......................KKKKKKKKKK........................",
    "......................KKKKKSSSKKKK.......................",
    "......................KKAAAAAAASKKK......................",
    ".....................KKKACWWCCASSKK......................",
    "...............KKKKKKKKAACWWCCAASKKKKKKKKK...............",
    "...........KKKKKKKKKKKKAACCCCCAASBKKKKKKKKKKKK...........",
    "..........KKKKKKCCCCCCCAAAAAAAAASBCCCCCCCKKKKKK..........",
    ".........KKKCCCCccnnnnnBAAAAAAASSBnnnnnccCCCCKKK.........",
    "........KKKCCccccnnnnnnnAAAAAAASBnnnnnnnccccCCKKK........",
    "........KKCCccccccnnnnnnBBBSSSBBBnnnnnnccccccCCKK........",
    "........KKBCCcccccccccccnBBBBBBBncccccccccccCCBKK........",
    "........KKKBCCCCcccccccccccBBBcccccccccccCCCCBKKK........",
    ".........KKKBBAACCCCCCCcccccccccccCCCCCCCABBBKKK.........",
    "..........KKKKBAAAAAAAACCCCCCCCCCCAAAAAABBBBKKK..........",
    "...........KKKKBBAAAAAAAAAAAAAAAAAAAAAABBBBKKK...........",
    ".............KKKBBAAAAAAAAAAAAAAAAAAAABBBKKKK............",
    "..............KKKBBBAAAAAAAAAAAAAAAABBBBKKKK.............",
    "...............KKKKBBBBBBBBBBBBBBBBBBBBKKK...............",
    "................KKKKBBBBBBBBBBBBBBBBBBKKK................",
    "............KKKKKKKKBAABAAAAAAASBASBKKKKKKKKK............",
    ".......KKKKKKKKKKKKKBACBAAAAAAASBCCBKKKKKKKKKKKKKK.......",
    ".....KKKKKKKKCCCCCCCCCCBAAAAAAASBCCCCCCCCCCCKKKKKKKK.....",
    "...KKKKKCCCCCCCCCCCCdddBAAAAAAASBddddCCCCCCCCCCCCKKKKK...",
    "..KKKKCCCCCddddddddddddBAAAAAAASBdddddddddddddCCCCCKKKK..",
    ".KKKCCCddddddddddddddddBSAAAAASSBdddddddddddddddddCCCKKK.",
    "KKKCCCddddddddddddddddddBSSSSSSBdddddddddddddddddddCCCKKK",
    "KKCCCbbddddddddddddddddddBBBBBBdddddddddddddddddddbbCCCKK",
    "KKKCCCbbbbbdddddddddddddddddddddddddddddddddddbbbbbCCCKKK",
    ".KKBCCCCbbbbbbbbbbbbdddddddddddddddddbbbbbbbbbbbbCCCCKKK.",
    ".KKKBBCCCCCCbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbCCCCCCKKKK..",
    "..KKKBBSCCCCCCCCCCCCCbbbbbbbbbbbbbbbCCCCCCCCCCCCCBKKKK...",
    "...KKKBBBSSSSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCSSSBBBKK.....",
    "....KKBBBBSSSSSAAAAAAACCCCCCCCCCCCCAAAAASSSSSSBBBKKK.....",
    "....KKKBBBBSSSSSSAAAAAAAAAAAAAAAAAAAAAASSSSSSBBBKKK......",
    ".....KKKBBBBSSSSSSSAAAAAAAAAAAAAAAAAAASSSSSSBBBKKK.......",
    "......KKKKBBBBBSSSSSSSSSSSSSSSSSSSSSSSSSSBBBBBKKK........",
    ".......KKKKKBBBBBBBSSSSSSSSSSSSSSSSBBBBBBBBBKKKK.........",
    ".........KKKKKBBBBBBBBBSSSSSSBBBBBBBBBBBBKKKKKK..........",
    "...........KKKSSBBBBBBBBBBBBBBBBBBBBBBSSSSKKK............",
    "..........KKKSWWWWWWWBSSSBBBBBBBBBBCCCCCCCSKKK...........",
    ".........KKKSAAAAAAAAABBBBBBBBBBBBAAAAAAAASSKKK..........",
    ".........KKBSAAAAAAAAAAAAAAAAAAAAAAAAAAAAASSBKK..........",
    ".........KKKBSAAAAAAAAAAAAAAAAAAAAAAAAAAASSBKKK..........",
    "..........KKKBSSSSSSSSSSSSSSSSSSSSSSSSSSSSBKKK...........",
    "...........KKKBBBBBBBBBBBBBBBBBBBBBBBBBBBBKKK............",
    "............KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.............",
    ".............KKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.............."
  ] };

  const jet = { x: 4, y: 1, rows: [
    ".........bbbb............",
    ".....bbbbccccbbbb........",
    "....bcccccdddccccbb......",
    "...bccccdddddddccccb.....",
    "..bcccdddddcdddddcccb....",
    ".bccdddddcccccddnndcb....",
    "bcccdddbbbbbccccnnnccb...",
    "bcccccb.....bbcccnncccb..",
    "bccccb........bbcnnncccb.",
    ".bccb...........bcnnnccb.",
    ".bccb...........bccnnnccb",
    ".bcb.............bccnnccb",
    "..b..............bccnnncb",
    "..................bccnncb",
    "..................bcccccb",
    "...................bccccb",
    "....................bbbb."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 9, y + 8, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function span(x, y, width, color) {
    for (let i = 0; i < width; i++) dot(x + i, y, color);
  }

  function disk(x, y, radius, color) {
    for (let j = -radius; j <= radius; j++) {
      const span = Math.floor(Math.sqrt(radius * radius + radius / 2 - j * j));
      for (let i = -span; i <= span; i++) dot(x + i, y + j, color);
    }
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 36;
    paint(stone);
    const rise = Math.round(Math.sin(t * Math.PI / 9));
    paint(jet, 0, rise);
    jet.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(52 - jet.x - i, jet.y + j - rise, row[i]);
    });
    for (const x of [12, 17, 35, 40]) {
      for (let y = 18; y < 35; y++) {
        const dx = Math.round((x < 25 ? -1 : 1) * (y - 18) / 5);
        span(x + dx, y, 3, "c");
        span(x + dx, y, 2, (t + x - y) % 6 === 0 ? "W" : "d");
      }
    }
    for (const x of [6, 46]) disk(x, 11 + (t + x) % 9, 1, "d");
    return canvas;
  };
})();
return fountain_16bit;
},
heart: function(){
const heart_16bit = (() => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 66;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", W: "#fffefd", R: "#ff404c", E: "#b61736",
    P: "#ff8980", T: "#d01c45"
  };

  const heart = { x: 8, y: 12, rows: [
    "........KKKKKKKKKKK..........KKKKKKKKKKK........",
    ".......KKKKKKKKKKKKK........KKKKKKKKKKKKK.......",
    ".....KKKKRRRRRRRRRKKKK....KKKKRRRRRRRRRKKKK.....",
    "...KKKKKKRRRRRRRRRKKKKK..KKKKKRRRRRRRRRKKKKKK...",
    "..KKKKRRRRRRRRRRRRRRRKKKKKKRRRRRRRRRRRRRRRKKKK..",
    "..KKRRRRRRWWWWWWRRRRRRKKKKRRRRPPPPRRRRRRRRRRKK..",
    ".KKKRRRRRRWWWWWWRRRRRRKKKKRRRRPPPPRRRRRRRRRRKKK.",
    ".KKRRRRRRRWWWWWWRRRRRRRKKRRRRRPPPPRRRRRRRRRRRKK.",
    "KKKRRRWWWWWWWWWWRRRRRRRKKRRPPPRRRRRRRRRRRRRRRKKK",
    "KKRRRRWWWWWWWWWWRRRRRRRKKRRPPPRRRRRRRRRRRRRREEKK",
    "KKRRRRWWWWWWWWWWRRRRRRRRRRRPPPRRRRRRRRRRRRRREEKK",
    "KKRRRRWWWWWWRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEKK",
    "KKRRRRWWWWWWRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEKK",
    "KKRRRRWWWWWWRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEKK",
    "KKRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEKK",
    "KKRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEKK",
    "KKEEEEWWWWRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEKK",
    "KKEEEEWWWWRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEKK",
    "KKEEEEWWWWRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEKK",
    "KKEEEEWWWWRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEKK",
    "KKEEEEEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEETTKK",
    "KKKEEEEEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEETKKK",
    ".KKEEEEEEERRRRRRRRRRRRRRRRRRRRRRRRRRRREEETTTTKK.",
    ".KKEEEEEEEERRRRRRRRRRRRRRRRRRRRRRRRRREEEETTTTKK.",
    ".KKKEEEEEEEEERRRRRRRRRRRRRRRRRRRRRREEEETTTTTKKK.",
    "..KKEEEEEEEEEERRRRRRRRRRRRRRRRRRRREEEEETTTTTKK..",
    "..KKKKEEEEEEEEERRRRRRRRRRRRRRRRRREEEETTTTTKKKK..",
    "...KKKEEEEEEEEEEERRRRRRRRRRRRRREEEEEETTTTTKKK...",
    "....KKKKEEEEEEEEEEEEEEEEEEEEEEEEEEETTTTTKKKK....",
    ".....KKKEEEEEEEEEEEEEEEEEEEEEEEEEEETTTTTKKK.....",
    "......KKKKEEEEEEEEEEEEEEEEEEEEEETTTTTTKKKK......",
    ".......KKKEEEEEEEEEEEEEEEEEEEEEETTTTTTKKK.......",
    "........KKKKKEEEEEEEEEEEEEEEEETTTTTKKKKK........",
    ".........KKKKEEEEEEEEEEEEEEEEETTTTTKKKK.........",
    "...........KKKKKEEEEEEEEEEEETTTTKKKKK...........",
    "............KKKKEEEEEEEEEEEETTTTKKKK............",
    "..............KKKKKEEEEEEETTTKKKKK..............",
    "...............KKKKEEEEEEETTTKKKK...............",
    ".................KKKKKEETTKKKKK.................",
    "..................KKKKEETTKKKK..................",
    "....................KKKKKKKK....................",
    ".....................KKKKKK....................."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x, y, 1, 1);
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const beat = [0,1,2,2,1,0,0,1,1,0][frame % 24] || 0;
    const width = heart.rows[0].length + 2 + beat * 2;
    const height = heart.rows.length + beat * 2;
    for (let y = 0; y < height; y++) {
      const row = heart.rows[Math.floor((y + 0.5) * heart.rows.length / height)];
      for (let x = 0; x < width; x++) {
        const color = row[Math.floor((x + 0.5) * row.length / width)];
        dot(heart.x + x - beat, heart.y + y - beat, color);
      }
    }
    return canvas;
  };
})();
return heart_16bit;
},
window: function(){
const window_16bit = (() => {
  // 窓　12fps・72コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 68;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", C: "#daeaff", W: "#fffefd",
    j: "#482333", H: "#733828", J: "#ad5026", O: "#d17638",
    T: "#efa754", I: "#ffe395", b: "#3877ad", c: "#5aa9e6",
    d: "#80d3ff", n: "#bbf2ff"
  };

  const outer = { x: -2, y: -2, rows: [
    "....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK....",
    "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
    "..KKKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKKK..",
    ".KKKHTIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIITTTTTHKKK.",
    ".KKjOHOTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTHHjKK.",
    ".KKjOOHTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTHTHjKK.",
    ".KKjTOOHJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJHHHHjKK.",
    ".KKjTOOHHHHHHHHHHHHHHHHHHHHKKKKKKKKKKKKKKKKKKHKHOHjKK.",
    ".KKjTOOHOOOOOOOOOOOOOOOOOOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjjjjjjjjjjjjjjjTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbbbbbbbbbbbbbbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbnnnnnnWWCCCCCTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbnnnnnWWWCCCCbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbnnnnWWWCCCCnbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbnnnWWWCCCCnnbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbnnWWWCCCCnnnbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbnWWWCCCCnnnnbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbWWWCCCCdddddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbWWCCCCddddddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbCCCCCdddddddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjCCCCCddddddddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjCCCCdddddddddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjCCCddddddddddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjCCcccccccccccbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHHHHHHHHHHHHHHHHHHHHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOTTTTTTTTTTTTTTTTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOOOOOOOOOOOOOOOOOOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOOOOOOOOOOOOOOOOOOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHHHHHHHHHHHHHHHHHHHHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbnnnnnnnnnnnnbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbnnnnnnnnnnnnbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbnnnnnnnnnnnnbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbnnnnnnnnnnnnbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbddddddddddddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbdddddddddddCCTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbddddddddddCCCTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbdddddddddCCCbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbddddddddCCCdbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbdddddddCCCddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbddddddCCCdddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbdddddCCCddddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjTOOHOjbdddddCCdddddbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjOOOHOjbbbbbbbbbbbbbbTOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjOOOHOjjjjjjjjjjjjjjjjOHDDDDDDDDDDDDDDDDDDDKHOHjKK.",
    ".KKjOOOHOOOOOOOOOOOOOOOOOOHDDDDDDDDDDDDDDDDDDDKHHHjKK.",
    "KKKHJJJHHHHHHHHHHHHHHHHHHHHJJJJJJJJJJJJJJJJJJJJJJJHKKK",
    "KKHTIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIIITHKK",
    "KKHOOTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTOOJHKK",
    "KKHOOTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTOOJHKK",
    "KKHJOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOJJHKK",
    "KKHHJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJHHKK",
    "KKKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKKK",
    ".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.",
    "..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.."
  ] };

  const right = { x: 24, y: 5, rows: [
    "jjjjjjjjjjjjjjjjjjjjj",
    "jTTOOOOOOOOOOOOOOOOHj",
    "jITjjjjjjjjjjjjjjjjHj",
    "jITjbbbbbbbbbbbbbbjHj",
    "jITjbnnnnnnnnnnnnbjHj",
    "jITjbnnnnnnnnnnnnbjHj",
    "jITjbnnnnnnnnnnnnCjDD",
    "jITjbnnnnnnnnnnnCCjDD",
    "jITjbnnnnnnnnnnCCCjDD",
    "jITjbnnnnnnnnnCCCCjDD",
    "jITjbddddddddCCCCbjDD",
    "jITjbdddddddCCCCdbjHj",
    "jITjbddddddCCCCddbjHj",
    "jITjbdddddCCCCdddbjHj",
    "jITjbddddCCCCddddbjHj",
    "jITjbdddCCCCdddddbjHj",
    "jITjbccCCCCccccccbjHj",
    "jHHHHHHHHHHHHHHHHHHHj",
    "jHTTTTTTTTTTTTTTTTTOj",
    "jHOOOOOOOOOOOOOOOOOOj",
    "jHOOOOOOOOOOOOOOOOOOj",
    "jHHHHHHHHHHHHHHHHHHHj",
    "jITjbnnnnnnnCCCCCCjHj",
    "jITjbnnnnnnCCCCCCbjHj",
    "jITjbnnnnnCCCCCCnbjHj",
    "jITjbnnnnCCCCCCnnbjHj",
    "jITjbdddCCCCCCddWbjHj",
    "jITjbddCCCCCCddWdbjHj",
    "jITjbdCCCCCCddWddbjHj",
    "jITjbCCCCCCddWdddbjDD",
    "jTTjCCCCCCddWddddbjDD",
    "jTTjCCCCCddWdddddbjDD",
    "jTTjCCCCccWccccccbjDD",
    "jTTjCCCccccccccccbjDD",
    "jTTjCCcccccccccccbjHj",
    "jTTjCbbbbbbbbbbbbbjHj",
    "jTTjjjjjjjjjjjjjjjjHj",
    "jHHHHHHHHHHHHHHHHHHHj",
    "jjjjjjjjjjjjjjjjjjjjj"
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 9, y + 9, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function span(x, y, width, color) {
    for (let i = 0; i < width; i++) dot(x + i, y, color);
  }

  function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
    if (sx <= 0 || sy <= 0) return;
    const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
    const x = cx + dx + Math.round((part.x - cx) * sx);
    const y = cy + dy + Math.round((part.y - cy) * sy);
    for (let j = 0; j < h; j++) {
      const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
      for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
    }
  }

  function pulse(t, start, peak, release, end) {
    return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 72;
    const open = pulse(t, 12, 25, 36, 56);
    paint(outer);
    stretch(right, 44, 24, 1 - open * .39, 1);
    if (t >= 10 && t <= 48) {
      for (let y = 9; y <= 39; y++) {
        if (y > 21 && y < 27) continue;
        const x = t - Math.round(y / 2);
        if ((x >= 9 && x <= 19) || (x > 28 + Math.round(6 * open) && x < 40)) {
          span(x, y, 2, "W");
        }
      }
    }
    return canvas;
  };
})();
return window_16bit;
},
ruler: function(){
const ruler_16bit = (() => {
  // 定規　12fps・60コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 73;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#2b1626", W: "#fffeff", H: "#78311a", J: "#b44b15",
    O: "#db7510", T: "#ef9516", G: "#ffbd19", Y: "#ffeb67",
    I: "#fff0a1", F: "#fff8cd"
  };

  const rule = { x: -2, y: -2, rows: [
    "........................................KKKK............",
    ".......................................KKKKKK...........",
    "......................................KKKHJKKK..........",
    ".....................................KKKHYHJKKK.........",
    "....................................KKKHYFFHJKKK........",
    "...................................KKKHYFFFFHJKKK.......",
    "..................................KKKHYHFFFFYHJKK.......",
    ".................................KKKHYFFHFFYYYHKKK......",
    "................................KKKHYFFFFFYYYYYHKKK.....",
    "..............................KKKKHYHFFFFYYYYYYYHKKK....",
    ".............................KKKKHYFFHFFYYYYYYYYYHKKK...",
    "............................KKKHHYFFFFHYYYYYYYYYYIHKKK..",
    "...........................KKKHYFHFFFFYYYYYYYYYYIGGHKKK.",
    "..........................KKKHYFFFHFFYYYYYYYYYYIGGGGHKKK",
    ".........................KKKHHJFFFFFYYYYYYYYYYIGGGGTTHKK",
    "........................KKKHYFHJFFYYYYYYYYYYYIGGGGTHJHKK",
    ".......................KKKHYFFFHJYYYYYYYYYYYIGGGGTHJJHKK",
    "......................KKKHHFFFFFHJYYYYYYYYYIGGGGTHJJHHKK",
    ".....................KKKHYFHFFFYYHJYYYYYYYIGGGGTHJJHHKKK",
    "....................KKKHYFFFHFYYYYHYYYYYYIGGGGTHJJHHKKK.",
    "...................KKKHHFFFFFYYYYYYYYYYIIGGGGTHJJHHKKK..",
    "..................KKKHYFHFFFYYYYYYYYYYIGGGGGTHJJHHKKK...",
    ".................KKKHYFFFHFYYYYYYYYYYIGGGGGTHJJHHKKK....",
    "................KKKHHFFFFFHYYYYYYYYYIGGGGTTHJHHHKKK.....",
    "...............KKKHYFHFFFYYYYYYYYYYIGGGGTHHJHHKKKK......",
    "..............KKKHYFFFHFYYYYYYYYYYIGGGGTHJJHHKKKK.......",
    ".............KKKHHJFFFFYYYYYYYYYYIGGGGTHJJHHKKK.........",
    "............KKKHYFHJFFYYYYYYYYYYIGGGGTHJJHHKKK..........",
    "..........KKKKHYFFFHJYYYYYYYYYYIGGGGTHJJHHKKK...........",
    ".........KKKKHHFFFFFHJYYYYYYYYIGGGGTHJJHHKKK............",
    "........KKKHYFFHFFFYYHJYYYYYYIGGGGTHJJHHKKK.............",
    ".......KKKHYFFFFHFYYYYHYYYYYIGGGGTHJJHHKKK..............",
    "......KKKHYHFFFFFYYYYYYYYYYIGGGGTHJJHHKKK...............",
    ".....KKKHYFFHFFYYYYYYYYYYYIGGGGTHJJHHKKK................",
    "....KKKHYFFFFHYYYYYYYYYYYIGGGGTHJJHHKKK.................",
    "...KKKHYFFFFFYHYYYYYYYYYIGGGGTHJHHHKKK..................",
    "..KKKHYFFFFFYYYYYYYYYYYIGGGGTHJHHKKKK...................",
    ".KKKHYFFFFFHHHYYYYYYYYIGGGGTHJHHKKKK....................",
    "KKKHYFFFFFHOOOHYYYYYIIGGGGTHJHHKKK......................",
    "KKHYFFFFFHOO.OOHYYYIGGGGGTHJHHKKK.......................",
    "KKHJYFFFHOO...OOHYIGGGGGTHJHHKKK........................",
    "KKHJJYFYHO.....OHIGGGGTHHJHHKKK.........................",
    "KKHJJJYYHOO...OOHGGGGTHOJHHKKK..........................",
    "KKHHJJJYYHOO.OOHGGGGTHJJHHKKK...........................",
    "KKKHHJJJYYHOOOHGGGGTHJJHHKKK............................",
    ".KKKHHJJJYYHHHGGGGTHJJHHKKK.............................",
    "..KKKHHJJOYYIGGGGTHJJHHKKK..............................",
    "...KKKHHJJOIGGGGTHJHHHKKK...............................",
    "....KKKHHJJOGGGTHJHHKKKK................................",
    ".....KKKHHJJOGTHJHHKKKK.................................",
    "......KKKHHJOOHJHHKKK...................................",
    ".......KKKHHJOJHHKKK....................................",
    "........KKKHHJHHKKK.....................................",
    ".........KKKHHHKKK......................................",
    "..........KKKKKKK.......................................",
    "...........KKKKK........................................"
  ] };

  const shineEdge = { x: 14, y: 10, rows: [
    "................................II",
    "...............................III",
    "..............................IIY.",
    ".............................IIY..",
    "............................IIY...",
    "...........................IIY....",
    "..........................IIY.....",
    ".........................IIY......",
    ".......................IIIY.......",
    "......................IIIY........",
    ".....................IIYY.........",
    "....................IIY...........",
    "...................IIY............",
    "..................IIY.............",
    ".................IIY..............",
    "................IIY...............",
    "...............IIY................",
    "..............IIY.................",
    ".............IIY..................",
    "............IIY...................",
    "...........IIY....................",
    "..........IIY.....................",
    ".........IIY......................",
    ".......IIIY.......................",
    "......IWIY........................",
    ".....IWYY.........................",
    "....IWY...........................",
    "...IWY............................",
    "..IWY.............................",
    ".IWY..............................",
    "IWY...............................",
    "WY................................",
    "Y................................."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 11, 1, 1);
  }



  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 60;
    const slope = .088 * Math.sin(t * Math.PI / 30);
    for (const part of [rule, shineEdge]) {
      part.rows.forEach((row, i) => {
        const y = part.y + i;
        for (let j = 0; j < row.length; j++) {
          const x = part.x + j;
          const flash = part === shineEdge && t <= 28 && Math.abs(x - 8 - t * 1.5) < 3;
          dot(x, y + Math.round((x - 25) * slope), flash && row[j] !== "." ? "W" : row[j]);
        }
      });
    }
    return canvas;
  };
})();
return ruler_16bit;
},
mirror: function(){
const mirror_16bit = (() => {
  // 鏡　12fps・60コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 71;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#281725", D: "#453049", B: "#365480", S: "#719eca",
    A: "#8fc3ee", C: "#cfedff", W: "#fcffff", H: "#703422",
    J: "#9c4926", O: "#c36b32", T: "#e99147", I: "#ffc779",
    F: "#ffe6a9", n: "#a6d8fa"
  };

  const rim = { x: -2, y: -2, rows: [
    "..................KKKKKKKK...................",
    "...............KKKKKKKKKKKKKKK...............",
    ".............KKKKKKTTTTTOKKKKKKK.............",
    "...........KKKKKTTIIIIITTTTOJKKKK............",
    "..........KKKKTIIIIIOOOOOITTTOJKKKK..........",
    ".........KKKTIIIIOOOOOOOOOOOTTTOKKKK.........",
    "........KKKTIIIOOOOOHHHHHOOOOOTTOJKKK........",
    ".......KKKIIIIOFFHHHHHHHHHHHOOOTTOJKKK.......",
    "......KKKIIIIOFFFHHHHHHHHHHHHHOOTTOJKKK......",
    "......KKJIIIOFFFHHHHHHHHHHHHHHHOOTOOJKK......",
    ".....KKKIIIOFFFHHHHHHHHHHHHHHHHHOOTOOKKK.....",
    "....KKKIIIOFFFHHHHHHHHHHHHHHHHHHHOOTOJKKK....",
    "....KKJIIOFFFHHHHHHHHHHHHHHHHHHHHHOOOOJKK....",
    "...KKKIIIFFFHHHHHHHHHHHHHHHHHHHHHHOOTOOKKK...",
    "...KKJIIFFFHHHHHHHHHHHHHHHHHHHHHHHHOOOOJKK...",
    "..KKKIIIFFHHHHHHHHHHHHHHHHHHHHHHHHHHOTOJKKK..",
    "..KKJIIIIIHHHHHHHHHHHHHHHHHHHHHHHHHHOOOOJKK..",
    "..KKIIIIIHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOOJKK..",
    ".KKKIIIIIHHHHHHHHHHHHHHHHHHHHHHHHHHHHOTOJKKK.",
    ".KKJIIIIHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOOOJKK.",
    ".KKJIIIIHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOOJKK.",
    ".KKJIIIHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOJOJKK.",
    ".KKIIIIHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOJOJKK.",
    "KKKIIIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOJOJKKK",
    "KKJIIOOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOJOOJKK",
    "KKJIIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHJOOJKK",
    "KKJIIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHJOOJKK",
    "KKJIIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOJOJKK",
    "KKJIIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOJOJKK",
    "KKJTIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOJOJKK",
    "KKJOIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOJOJKK",
    "KKHJIIHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOJJHKK",
    "KKHJIIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOJJHKK",
    "KKKJIIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOOJKKK",
    ".KKJTIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOOJKK.",
    ".KKJOIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOOJKK.",
    ".KKHJTIHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOJHKK.",
    ".KKHJTIOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOOJHKK.",
    ".KKKJOTOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOOJKKK.",
    "..KKHJTIHHHHHHHHHHHHHHHHHHHHHHHHHHHHHOOJHKK..",
    "..KKKJOTOHHHHHHHHHHHHHHHHHHHHHHHHHHHOOOJKKK..",
    "...KKHOTTHHHHHHHHHHHHHHHHHHHHHHHHHHHOOOHKK...",
    "...KKHJOTOHHHHHHHHHHHHHHHHHHHHHHHHHOOOJHKK...",
    "...KKKHJOTOHHHHHHHHHHHHHHHHHHHHHHHOOOJHKKK...",
    "....KKHHOTTHHHHHHHHHHHHHHHHHHHHHHHOOOHHKK....",
    "....KKKHJOTTHHHHHHHHHHHHHHHHHHHHHOOOJHKKK....",
    ".....KKKHJOTTHHHHHHHHHHHHHHHHHHHOOTTHKKK.....",
    "......KKKHJOTTHHHHHHHHHHHHHHHHHOOTTTKKK......",
    ".......KKHHJOOTHHHHHHHHHHHHHHHOOTTTHKK.......",
    ".......KKKHHHOOOTHHHHHHHHHHHOOTTTTHKKK.......",
    "........KKKHHHJOOOOTHHHHHOOOOTTTTHKKK........",
    ".........KKKKHHHJOOOOOOOOOOOTTTHKKKK.........",
    "..........KKKKHHHHHHOOOOOHHHTTHKKKK..........",
    "............KKKKHHHHHHHHHHHHHKKKK............",
    ".............KKKKKKKHHHHHKKKKKKK.............",
    "...............KKKKKKKKKKKKKKK...............",
    "...................KKKKKKK..................."
  ] };

  const glass = { x: 4, y: 4, rows: [
    "..............KKKKK..............",
    "...........KKKBBBBBKKK...........",
    "..........KBBBBBBBBBBBK..........",
    "........KKBBBBSSSSSBBBBKK........",
    ".......KBBBSSSAAAAASSSBBBK.......",
    "......KBBBSSAAAAAAAAASSBBBK......",
    ".....KBBSSAAAAnnCCCCAAASSBBK.....",
    ".....KBSSAAnCCCCCCCCCCAASSBK.....",
    "....KBSSAAnCWWWWWCCCCCCAASSBK....",
    "...KBBSAnCCWWWWWCCCCCCCCCASBBK...",
    "...KBSAnCWWWWWWWCCCCCCCCCCASBK...",
    "..KBSAACWWWWWWWCCCCCCCCCCnAASBK..",
    "..KBSAnCWWWWWWCCCCCCCCCCnnnASBK..",
    "..KSAnCWWWWWWCCCCCCCCCCnnnnnASK..",
    ".KBSAnCWWWWWWCCCCCCCCCnnnnnnASBK.",
    ".KBSnCWWWWWWCCCCCCCCCnnnnnCnnSBK.",
    ".KSAnCWWWWWCCCCCCCCCCnnnnCCCnASK.",
    ".KSnCWWWWWCCCCCCCCCCnnnnCCCCCnSK.",
    ".KSnCWWWWWCCCCCCCCCnnnnnCCCCCnSK.",
    "KBSCWWWWWCCCCCCCCCnnnnnCCCCCCCSBK",
    "KSACWWWWCCCCCCCCCnnnnnCCCCCCCCASK",
    "KSnCWWWCCCCCCCCCnnnnnCCCCCCCCCnSK",
    "KSnCWWWCCCCCCCCnnnnnCCCCCCCCCnnSK",
    "KSnCWWCCCCCCCCnnnnnnCCCCCCCCCnnSK",
    "KSnCWCCCCCCCCnnnnnnCCCCCCCCCnnnSK",
    "KSnCCCCCCCCCnnnnnnCCCCCCCCCnnnnSK",
    "KSnCCCCCCCCnnnnnnCCCCCCCCCCnnnnSK",
    ".KnCCCCCCCCnnnnnCCCCCCCCCCnnnnnK.",
    ".KSCCCCCCCnnnnnCCCCCCCCCCnnnnnSK.",
    ".KSnCCCCCnnnnnnCCCCCCCCCnnnnnnSK.",
    ".KSnCCCCnnnnnnCCCCCCCCCnnnnnnnSK.",
    "..KnnCCnnnnnnCCCCCCCCCnnnnnnnnK..",
    "..KSnCnnnnnnCCCCCCCCCCnnCCnnnSK..",
    "..KSnnnnnnnCCCCCCCCCCnnCCWWnnSK..",
    "...KSnnnnnnCCCCCCCCCnnCCWWWnSK...",
    "...KSnnnnnCCCCCCCCCnnCCWWWnnSK...",
    "....KSnnnCCCCCCCCCnnCCWWWnnSK....",
    ".....KSnnnCCCCCCCnnCCWWWnnSK.....",
    ".....KSnnnnCCCCCCnCCWWWnnnSK.....",
    "......KSnnnnnCCCnCCCWWnnnSK......",
    ".......KSSnnnnCnnCCnnnnSSK.......",
    "........KKSnnnnnnnnnnnSKK........",
    "..........KSSSnnnnnSSSK..........",
    "...........KKKSSSSSKKK...........",
    "..............KKKKK.............."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 15, y + 9, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function reflect(part, lineX, dy = 0) {
    part.rows.forEach((row, j) => {
      const y = part.y + j;
      for (let i = 0; i < row.length; i++) {
        const x = part.x + i;
        const d = x + Math.round(y / 2) - lineX;
        const c = row[i];
        if (c === "." || c === "K" || c === "D") continue;
        if (d >= 0 && d <= 2) dot(x, y + dy, d === 2 ? "C" : "W");
      }
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 60;
    paint(rim);
    paint(glass);
    if (t >= 5 && t < 38) {
      const stripe = Math.round(6 + 1.62 * (t - 5));
      reflect(glass, stripe);
      reflect(glass, stripe + 6);
    }
    return canvas;
  };
})();
return mirror_16bit;
},
};
for (const k in SPRITES) SPRITES[k] = SPRITES[k]();
