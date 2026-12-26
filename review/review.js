// 新しい画面（K-PICSアプリの中）へ案内する。元に戻すときは、このかたまりを消す。
(function(){
  var m = location.pathname.match(/ch(\d\d)_(input|quiz)/);
  location.replace('https://kpics-tech.github.io/kpics-app/pocus-loop.html' + (m ? '#/' + (+m[1]) + (m[2] === 'quiz' ? '/quiz' : '') : ''));
})();
// 照合の状態と「要確認」マークを、全ページ共通で表示する。
(function(){
  if (window.__plReview) return; window.__plReview = true;
  var me = document.currentScript, base = me ? me.src.replace(/review\.js.*$/, '') : 'review/';
  var css = document.createElement('style');
  css.textContent =
    '.yk{display:inline-block;margin:0 .25em;padding:.1em .55em;border:1.5px solid #8a5a00;border-radius:5px;background:#fff3cd;color:#5c3c00;font:700 .82em/1.6 sans-serif;cursor:pointer;vertical-align:baseline;white-space:nowrap}' +
    '.yk:focus-visible{outline:3px solid #2e7de8;outline-offset:2px}' +
    '.yk-note{display:block;margin:.4em 0 .6em;padding:.7em .9em;border-left:3px solid #8a5a00;background:#fff8e6;color:#2b2100;font:400 .95em/1.8 sans-serif;white-space:normal}' +
    '.pl-status{max-width:860px;margin:16px auto 0;padding:.8em 1em;border:1px solid #999;border-radius:8px;background:#fff;color:#1a1814;font:400 15px/1.8 sans-serif;box-sizing:border-box;width:calc(100% - 32px)}';
  document.head.appendChild(css);

  // 「要確認」を押すと、理由がすぐ下に開く
  document.addEventListener('click', function(e){
    var b = e.target.closest && e.target.closest('.yk'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var n = b.nextElementSibling;
    if (n && n.classList.contains('yk-note')) { n.remove(); b.setAttribute('aria-expanded', 'false'); return; }
    n = document.createElement('span'); n.className = 'yk-note'; n.setAttribute('role', 'note');
    n.textContent = b.getAttribute('data-note') || '資料によって食い違うか、まだ確認できていない内容です。';
    b.insertAdjacentElement('afterend', n); b.setAttribute('aria-expanded', 'true');
  }, true);

  function run(){
    fetch(base + 'status.json?t=' + Date.now()).then(function(r){ return r.json(); }).then(function(s){
      var done = s.done || {};
      var m = location.pathname.match(/ch(\d\d)_(input|quiz)/);
      if (m) {
        var d = done[m[1]], box = document.createElement('div');
        box.className = 'pl-status';
        box.textContent = d
          ? '⚠️ 指導医の監修はまだ受けていません。この章はClaude（AI）が資料と照合済みです（' + d.replace(/-/g, '/') + '）。「要確認」を押すと理由が見られます。'
          : '⚠️ 指導医の監修はまだ受けていません。この章は、資料との照合もまだです。';
        var at = document.querySelector('main') || document.querySelector('.content');
        if (at) at.parentNode.insertBefore(box, at);
      }
      var c = document.getElementById('reviewCount');
      if (c) c.textContent = '24章中' + Object.keys(done).length + '章が完了';
    }).catch(function(){});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
