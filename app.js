(function () {
  'use strict';
  var CASES = window.CASES, SOURCES = window.SOURCES, ART = window.ART;
  var plate = document.getElementById('plate');
  var sheet = document.getElementById('sheet');
  var page = document.getElementById('casePage');
  var scroller = document.getElementById('sheetScroll');
  var current = -1, opener = null;

  document.body.insertAdjacentHTML('afterbegin', window.ART_DEFS);

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function svg(id, extra, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 240 180" role="img" aria-label="' + esc(CASES.find(function (c) { return c.id === id; }).name) + ' 단면 그림">' + ART[id].base + (extra || '') + '</svg>';
  }

  /* ---------- 도판 ---------- */
  plate.innerHTML = CASES.map(function (c, i) {
    return '<button class="case" type="button" data-i="' + i + '" aria-haspopup="dialog">' +
      '<span class="no">' + pad(i + 1) + '</span>' +
      '<span class="pic" aria-hidden="true"><img src="img/generated/' + esc(c.id) + '-thumbnail.jpg?v=20261129b" alt="" width="800" height="600" loading="eager" decoding="async"></span>' +
      '<span class="name">' + esc(c.name) + '</span>' +
      '<span class="keep">' + esc(c.keep) + ' 지켜요</span>' +
      '<span class="plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>' +
      '</button>';
  }).join('');
  plate.addEventListener('click', function (e) {
    var b = e.target.closest('.case');
    if (b) { opener = b; open(+b.dataset.i); }
  });

  /* ---------- 상세 ---------- */
  var MODE_CLASS = { '전도': 'm-cond', '대류': 'm-conv', '복사': 'm-rad' };
  var ICON = {
    where: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    keep: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v6c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/></svg>',
    how: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h9"/><path d="M10 8l4 4-4 4"/><path d="M18 5v14"/></svg>',
    words: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/></svg>',
    note: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/></svg>'
  };
  var LEGEND =
    '<div class="legend" aria-hidden="true">' +
    '<span><svg viewBox="0 0 30 12"><path class="f-cond" d="M2 6H26" style="animation:none"/></svg>전도</span>' +
    '<span><svg viewBox="0 0 30 12"><path class="f-conv" d="M2 10C8 0 22 0 26 8" style="animation:none"/></svg>대류</span>' +
    '<span><svg viewBox="0 0 30 12"><path class="f-rad" d="M2 6Q5.5 1 9 6T16 6T23 6T28 6" style="animation:none"/></svg>복사</span>' +
    '<span><svg viewBox="0 0 30 12"><path class="f-block" d="M15 0V12"/></svg>막는 곳</span>' +
    '</div>';

  function modes(m) {
    return '<span class="modes">' + m.split('·').map(function (x) {
      return '<span class="mode ' + (MODE_CLASS[x] || '') + '">' + esc(x) + '</span>';
    }).join('') + '</span>';
  }
  function credit(p) {
    return '<span class="credit">사진: ' + esc(p.author) + ' · <a href="' + esc(p.page) + '" target="_blank" rel="noopener">' + esc(p.lic) + ' · 원본</a></span>';
  }
  function photos(list) {
    return '<div class="photos' + (list.length > 1 ? ' two' : '') + '">' + list.map(function (p) {
      return '<figure class="photo"><img src="' + esc(p.src) + '" alt="' + esc(p.alt) + '" loading="lazy" onerror="this.outerHTML=\'<div class=&quot;fallback&quot;>사진을 불러오지 못했어요</div>\'">' +
        '<figcaption>' + esc(p.cap) + credit(p) + '</figcaption></figure>';
    }).join('') + '</div>';
  }
  function fact(fc) {
    if (!fc) return '';
    var h = '<aside class="fact" aria-label="' + esc(fc.label) + '"><div class="fact-label">' + esc(fc.label) + '</div>';
    if (fc.big) h += '<div class="fact-big">' + esc(fc.big) + (fc.unit ? '<small>' + esc(fc.unit) + '</small>' : '') + '</div>';
    if (fc.pair) h += '<div class="fact-pair">' + fc.pair.map(function (p) { return '<div><span>' + esc(p[0]) + '</span><b>' + esc(p[1]) + '</b></div>'; }).join('') + '</div>';
    if (fc.img) h += '<figure><img src="' + esc(fc.img) + '" alt="' + esc(fc.imgAlt || '') + '" loading="lazy"><span class="credit">사진: ' + esc(fc.credit.author) + ' · <a href="' + esc(fc.credit.page) + '" target="_blank" rel="noopener">' + esc(fc.credit.lic) + ' · 원본</a></span></figure>';
    return h + '<p>' + esc(fc.text) + '</p></aside>';
  }

  function render(i) {
    var c = CASES[i];
    var pins = c.how.map(function (h, k) {
      return '<g class="pin" transform="translate(' + h[2] + ' ' + h[3] + ')"><circle r="8"/><text>' + (k + 1) + '</text></g>';
    }).join('');
    var how = '<ol class="how">' + c.how.map(function (h, k) {
      return '<li><span class="num">' + (k + 1) + '</span>' + modes(h[0]) + '<p>' + esc(h[1]) + '</p></li>';
    }).join('') + '</ol>';
    var words = c.words && c.words.length ? '<section class="sec"><h3 class="q">' + ICON.words + '낱말 풀이</h3><dl class="words">' +
      c.words.map(function (w) { return '<div><dt>' + esc(w[0]) + '</dt><dd>' + esc(w[1]) + '</dd></div>'; }).join('') + '</dl></section>' : '';
    var src = '<details class="src"><summary>이 사례의 자료 출처</summary><ul>' + c.src.map(function (k) {
      var s = SOURCES[k]; return '<li><a href="' + esc(s[1]) + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a></li>';
    }).join('') + '</ul></details>';

    page.innerHTML =
      '<header class="cp-head"><span class="cp-no" aria-hidden="true">' + pad(i + 1) + '</span><h2 class="cp-title" id="sheetTitle" tabindex="-1">' + esc(c.name) + '</h2><span class="cp-place">' + esc(c.place) + '</span></header>' +
      '<div class="cp-grid">' +
        '<div class="cp-col">' + photos(c.photos) +
          '<section class="sec"><h3 class="q">' + ICON.where + '어디에 쓰나요?</h3><p>' + esc(c.where) + '</p></section>' +
          '<section class="sec"><h3 class="q">' + ICON.keep + '무엇을 지키나요?</h3><p>' + esc(c.keepText) + '</p></section>' +
          words +
        '</div>' +
        '<div class="cp-col">' +
          '<section class="sec"><h3 class="q">' + ICON.how + '어떤 열의 이동을 막나요?</h3>' +
            '<div class="diagram">' + svg(c.id, '<g class="flows">' + ART[c.id].flow + '</g>' + pins, 'big') + (c.lens ? '<p class="lens">' + esc(c.lens) + '</p>' : '') + LEGEND + '</div>' +
            how + (c.note ? '<p class="note">' + ICON.note + '<span>' + esc(c.note) + '</span></p>' : '') +
          '</section>' +
          fact(c.fact) +
        '</div>' +
      '</div>' + src;

    var prev = CASES[(i + CASES.length - 1) % CASES.length], next = CASES[(i + 1) % CASES.length];
    document.getElementById('prevName').textContent = prev.name;
    document.getElementById('nextName').textContent = next.name;
    document.getElementById('prevBtn').setAttribute('aria-label', '이전 사례: ' + prev.name);
    document.getElementById('nextBtn').setAttribute('aria-label', '다음 사례: ' + next.name);
  }

  function open(i, fromHash) {
    current = (i + CASES.length) % CASES.length;
    render(current);
    scroller.scrollTop = 0;
    if (!sheet.open) sheet.showModal();
    var h = '#case=' + CASES[current].id;
    if (!fromHash && location.hash !== h) history.replaceState(null, '', h);
    document.getElementById('sheetTitle').focus({ preventScroll: true });
  }
  function close() {
    if (sheet.open) sheet.close();
  }
  sheet.addEventListener('close', function () {
    current = -1;
    if (location.hash) history.replaceState(null, '', location.pathname + location.search);
    if (opener) { opener.focus(); opener = null; }
  });
  sheet.addEventListener('click', function (e) { if (e.target === sheet) close(); });
  document.getElementById('closeBtn').addEventListener('click', close);
  document.getElementById('prevBtn').addEventListener('click', function () { open(current - 1); });
  document.getElementById('nextBtn').addEventListener('click', function () { open(current + 1); });
  sheet.addEventListener('keydown', function (e) {
    if (e.target.closest('a, summary')) return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); open(current - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); open(current + 1); }
  });

  function fromHash() {
    var m = location.hash.match(/^#case=([a-z]+)$/);
    var i = m ? CASES.findIndex(function (c) { return c.id === m[1]; }) : -1;
    if (i >= 0) {
      if (!opener) opener = plate.querySelector('[data-i="' + i + '"]');
      open(i, true);
    } else if (sheet.open) close();
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();

  /* ---------- 출처·사진 저작권 ---------- */
  var seen = {}, srcItems = [], photoItems = [];
  CASES.forEach(function (c) {
    c.src.forEach(function (k) {
      if (seen[k]) return; seen[k] = 1;
      srcItems.push('<li><a href="' + esc(SOURCES[k][1]) + '" target="_blank" rel="noopener">' + esc(SOURCES[k][0]) + '</a></li>');
    });
    c.photos.concat(c.fact && c.fact.credit ? [{ cap: c.name + ' 열화상 사진', author: c.fact.credit.author, lic: c.fact.credit.lic, page: c.fact.credit.page }] : []).forEach(function (p) {
      photoItems.push('<li>' + esc(c.name) + ' — ' + esc(p.author) + ', <a href="' + esc(p.page) + '" target="_blank" rel="noopener">' + esc(p.lic) + '</a></li>');
    });
  });
  document.getElementById('credits').innerHTML =
    '<h3>자료 출처</h3><ul>' + srcItems.join('') + '</ul>' +
    '<h3>사진 저작권 (위키미디어 공용)</h3><ul>' + photoItems.join('') + '</ul>' +
    '<p>사례 썸네일은 AI로 생성한 이미지예요.</p><p>단면 그림은 이 사이트에서 직접 그렸어요. 실제 크기와 모양을 간단하게 바꿔 그렸어요.</p>';
})();
