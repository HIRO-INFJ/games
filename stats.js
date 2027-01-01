// アクセス数の計測（Vercel Web Analytics）。公開サイトの上でだけ動く。
// URL の ? と # のあとは送らない。記録を受け取る move/ には入れない。
(function () {
  if (location.hostname !== 'hirogames.vercel.app') return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va('beforeSend', function (e) { e.url = e.url.split(/[?#]/)[0]; return e; });
  var s = document.createElement('script');
  s.defer = true; s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);
})();
