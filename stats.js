// 全ページ共通の部品：オフラインの準備と、アクセス数の計測。
// 1. オフラインの準備：sw.js が、一覧と9本のゲームを端末に保存する。公開サイトと、確認用の ○○.localhost でだけ動く。
(function () {
  if (!('serviceWorker' in navigator) || !/^hirogames\.vercel\.app$|\.localhost$/.test(location.hostname)) return;
  addEventListener('load', function () {
    navigator.serviceWorker.register('/sw.js').then(function () { return navigator.serviceWorker.ready; })
      .then(function (r) { r.active.postMessage('save'); }).catch(function () {});
  });
})();
// 2. アクセス数の計測（Vercel Web Analytics）。公開サイトの上でだけ動く。
// URL の ? と # のあとは送らない。記録を受け取る move/ には入れない。
(function () {
  if (location.hostname !== 'hirogames.vercel.app') return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va('beforeSend', function (e) { e.url = e.url.split(/[?#]/)[0]; return e; });
  var s = document.createElement('script');
  s.defer = true; s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
})();
