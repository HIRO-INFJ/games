// 全ページ共通の部品：オフラインの準備と、アクセス数の計測。
// 1. オフラインの準備：一覧のスイッチ（hgOffline.set）を入れた人だけ、sw.js が一覧と9本を端末に保存する。はじめは何も保存しない。
//    公開サイトと、確認用の ○○.localhost でだけ動く。
(function () {
  if (!('serviceWorker' in navigator) || !window.caches || !/^hirogames\.vercel\.app$|\.localhost$/.test(location.hostname)) return;
  var KEY = 'hg.offline', sw = navigator.serviceWorker;
  function isOn() { try { return localStorage.getItem(KEY) === '1'; } catch (_) { return false; } }
  function save() {
    return sw.register('/sw.js').then(function () { return sw.ready; }).then(function (r) { r.active.postMessage('save'); });
  }
  function wipe() {
    return caches.keys().then(function (ns) {
      return Promise.all(ns.filter(function (n) { return n.indexOf('hg-') === 0; }).map(function (n) { return caches.delete(n); }));
    });
  }
  function remove() {
    return sw.getRegistration('/').then(function (r) {
      if (r) [r.installing, r.waiting, r.active].forEach(function (w) { if (w) w.postMessage('off'); });
      return wipe().then(function () { return r && r.unregister(); });
    }).then(function () {
      // 保存の途中で切ったときの残りも消す
      setTimeout(function () { if (!isOn()) wipe().catch(function () {}); }, 4000);
    });
  }
  window.hgOffline = {
    isOn: isOn,
    set: function (v) {
      try { if (v) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) { return Promise.reject(e); }
      return v ? save() : remove();
    }
  };
  // 入れた人は開くたびに見直す。入れていない人に前の保存が残っていれば消す
  addEventListener('load', function () { (isOn() ? save() : remove()).catch(function () {}); });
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
