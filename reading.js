/* 상세 화면의 본문을 기존 사진·그림보다 먼저 읽을 수 있게 배치해요. */
(function () {
  'use strict';
  var config = window.STUDY_READING;
  if (!config || !config.entries.length) return;
  document.body.dataset.readingSite = config.site;
  var entries = config.entries;
  var scheduled = false;
  var normalize = function (s) {
    return String(s || '').normalize('NFC').replace(/[\s\p{P}\p{S}]/gu, '').toLowerCase();
  };
  function visible(el) {
    if (!el || el.closest('[hidden]')) return false;
    var dialog = el.closest('dialog');
    if (dialog && !dialog.open) return false;
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
  }
  function fromRoute() {
    var hash;
    try { hash = decodeURIComponent(location.hash); } catch (_) { hash = location.hash; }
    var exact = entries.find(function (e) { return e.route === hash; });
    if (exact) return exact;
    if (config.site === 'g3-eng-y-s6-world-weather') {
      return entries.find(function (e) { return hash.split('/')[0] === e.route; });
    }
    var tokens = hash.slice(1).split(/[=&/]/);
    return entries.find(function (e) {
      return e.id && tokens.includes(e.id) && !/[&]/.test(e.route);
    });
  }
  function matchHeading(heading, entry) {
    var text = normalize(heading.textContent);
    return entry.aliases.reduce(function (score, alias) {
      var a = normalize(alias);
      if (a.length < 2) return score;
      if (text === a) return Math.max(score, 1000 + a.length);
      if (text.startsWith(a) || text.endsWith(a)) return Math.max(score, a.length);
      return score;
    }, 0);
  }
  function findView() {
    var routed = fromRoute();
    if (!routed) return null;
    var headings = Array.from(document.querySelectorAll('h1, h2'))
      .filter(function (h) {
        return !h.closest('.v2-reading, .term-pop, .gloss-pop, footer') && visible(h);
      });
    var best = null;
    headings.forEach(function (heading) {
      (routed ? [routed] : entries).forEach(function (entry) {
        var score = matchHeading(heading, entry);
        if (score && (!best || score > best.score)) best = { heading: heading, entry: entry, score: score };
      });
    });
    if (!best && routed) {
      var active = Array.from(document.querySelectorAll('dialog[open], [role="dialog"][aria-modal="true"]'))
        .find(visible);
      var heading = active && (document.getElementById(active.getAttribute('aria-labelledby')) || active.querySelector('h1, h2'));
      if (heading) best = { heading: heading, entry: routed };
    }
    if (!best) return null;
    var h = best.heading;
    var root = h.closest('.paper, .report, .dossier') || h.closest('dialog, [role="dialog"][aria-modal="true"]') ||
      h.closest('[id^="view-"], #itemView, #item-view, #itemView') || h.closest('article') || h.parentElement.parentElement;
    if (!root || root === document.body || root === document.documentElement) return null;
    return { root: root, heading: h, entry: best.entry };
  }
  function textOnlyBlock(el, heading) {
    if (el.contains(heading) || el.closest('.v2-reading')) return false;
    if (el.querySelector('img, figure, svg, canvas, table, a, button, input, details, audio, video, .big, .num, .stat, .chart, .meter')) return false;
    return true;
  }
  function absorbRepeatedText(root, article, heading, entry) {
    var all = normalize(entry.paragraphs.join(' '));
    root.querySelectorAll('section, .note-block, .text-block, .d-text > div, .qa').forEach(function (block) {
      if (!textOnlyBlock(block, heading) || block.hidden || block.contains(article)) return;
      var texts = Array.from(block.querySelectorAll('p, li'))
        .filter(function (p) { return !p.closest('.sr-only, .sr, .credit, .photo-credit'); })
        .map(function (p) { return normalize(p.textContent); }).filter(Boolean);
      if (texts.length && texts.every(function (s) { return s.length > 6 && all.includes(s); })) {
        block.setAttribute('data-v2-absorbed', '');
        block.hidden = true;
      }
    });
  }
  function insertion(view, article) {
    var root = view.root, heading = view.heading;
    if (config.site === 'g4-soc-2-1-resident-autonomy' || config.site === 'g4-soc-2-2-local-problems') {
      var paper = root.matches('.paper') ? root : root.querySelector('.paper');
      if (paper) {
        var paperBar = paper.querySelector('.sh-bar');
        if (paperBar) paperBar.insertAdjacentElement('afterend', article);
        else paper.prepend(article);
        var paperTitle = document.createElement('h2');
        paperTitle.className = 'v2-reading-title';
        paperTitle.textContent = view.entry.title;
        article.firstElementChild.prepend(paperTitle);
        heading.setAttribute('data-v2-original-heading', '');
        article.dataset.promoted = 'true';
        return;
      }
    }
    if (config.site === 'g3-sci-2-4-disease-risks') {
      var riskBody = root.querySelector('.d-scroll');
      if (riskBody) {
        riskBody.prepend(article);
        if (riskBody.contains(heading)) {
          var riskTitle = document.createElement('h2');
          riskTitle.className = 'v2-reading-title';
          riskTitle.textContent = view.entry.title;
          article.firstElementChild.prepend(riskTitle);
          heading.setAttribute('data-v2-original-heading', '');
        }
        article.dataset.promoted = 'true';
        return;
      }
    }
    if (config.site === 'g6-sci-2-4-my-career-tech') {
      var panelBody = root.querySelector('.panel-body');
      if (panelBody) {
        panelBody.prepend(article);
        article.dataset.promoted = 'true';
        return;
      }
    }
    if (config.site === 'g4-eng-y-sp6-famous-jobs' || config.site === 'g4-soc-2-2-pride-promotion-efforts') {
      var pages = root.querySelector(config.site === 'g4-eng-y-sp6-famous-jobs' ? '.pages' : '.sheet');
      if (pages) {
        pages.prepend(article);
        var title = document.createElement('h2');
        title.className = 'v2-reading-title';
        title.textContent = view.entry.title;
        article.firstElementChild.prepend(title);
        heading.setAttribute('data-v2-original-heading', '');
        article.dataset.promoted = 'true';
        if (config.site === 'g4-soc-2-2-pride-promotion-efforts') {
          var close = root.querySelector('button[aria-label="닫기"], .d-close');
          if (close) {
            var bar = document.createElement('div');
            bar.className = 'v2-reading-heading';
            bar.appendChild(title);
            var button = document.createElement('button');
            button.type = 'button';
            button.className = 'v2-reading-close';
            button.setAttribute('aria-label', '상세 닫기');
            button.textContent = '×';
            button.addEventListener('click', function () { close.click(); });
            bar.appendChild(button);
            article.firstElementChild.prepend(bar);
            close.setAttribute('data-v2-original-close', '');
          }
        }
        return;
      }
    }
    // Keep the new prose inside the existing full-width scroll body.
    // Putting it beside a flex scroller can squeeze that scroller to zero height.
    var rootWidth = root.getBoundingClientRect().width;
    var scrollBody = Array.from(root.querySelectorAll('*')).find(function (el) {
      if (el.closest('.v2-reading') || !/(auto|scroll)/.test(getComputedStyle(el).overflowY)) return false;
      var r = el.getBoundingClientRect();
      return r.width >= rootWidth * 0.68 && el.querySelector('img, figure, canvas, table, svg[role="img"]');
    });
    if (scrollBody) {
      scrollBody.prepend(article);
      if (scrollBody.contains(heading)) {
        var readingTitle = document.createElement('h2');
        readingTitle.className = 'v2-reading-title';
        readingTitle.textContent = view.entry.title;
        article.firstElementChild.prepend(readingTitle);
        heading.setAttribute('data-v2-original-heading', '');
      }
      article.dataset.promoted = 'true';
      return;
    }
    var header = heading.closest('header, .sheet-head, .d-head, .detail-head, .reader-head, .case-head, .log-head, .record-head, .item-head, .person-head, .page-head, .head');
    if (header && root.contains(header) && header !== root && !header.querySelector('figure, img, canvas, table')) {
      var parent = header.parentElement;
      var style = getComputedStyle(parent);
      if (style.display !== 'grid' || style.gridTemplateAreas === 'none') {
        header.insertAdjacentElement('afterend', article);
        return;
      }
    }
    var anchor = heading;
    while (anchor.parentElement && anchor.parentElement !== root) {
      var candidate = anchor.parentElement;
      if (candidate.querySelector('figure, img, canvas, table, svg[role="img"]') ||
          candidate.querySelectorAll('h1, h2').length > 1) break;
      anchor = candidate;
    }
    var parent = anchor.parentElement;
    var style = getComputedStyle(parent);
    if ((style.display === 'grid' && style.gridTemplateAreas !== 'none') ||
        (parent.querySelector('figure, img') && anchor !== heading && !anchor.matches('header'))) {
      var band = parent;
      if (band !== root && band.parentElement && root.contains(band.parentElement)) {
        band.insertAdjacentElement('beforebegin', article);
        var title = document.createElement('h2');
        title.className = 'v2-reading-title';
        title.textContent = view.entry.title;
        article.firstElementChild.prepend(title);
        return;
      }
    }
    anchor.insertAdjacentElement('afterend', article);
  }
  function promoteReading(view, article) {
    if (article.dataset.promoted) return;
    var root = view.root, heading = view.heading;
    var rect = article.getBoundingClientRect();
    var rootRect = root.getBoundingClientRect();
    var media = Array.from(root.querySelectorAll('img, svg[role="img"], table')).find(function (el) {
      var r = el.getBoundingClientRect();
      return visible(el) && r.width > 100 && r.height > 80;
    }) || root.querySelector('figure img, .photo img, [class*="photo"] img, svg[role="img"], table');
    var mediaFirst = media && ((media.compareDocumentPosition(article) & Node.DOCUMENT_POSITION_FOLLOWING) ||
      media.getBoundingClientRect().top < rect.top - 12);
    if (rect.width >= rootRect.width * 0.68 && !mediaFirst && rect.top < innerHeight * 0.65) return;
    var band = heading;
    while (band !== root && band.parentElement) {
      band = band.parentElement;
      if (band.getBoundingClientRect().width >= rootRect.width * 0.72 &&
          (media ? band.contains(media) : band.querySelector('figure, img, svg[role="img"], table'))) break;
    }
    if (band === article || !band.parentElement) return;
    if (band === root) {
      root.prepend(article);
      root.setAttribute('data-v2-reading-stack', '');
    } else {
      var frame = document.createElement('div');
      frame.className = 'v2-reading-frame';
      band.parentElement.insertBefore(frame, band);
      frame.appendChild(article);
      frame.appendChild(band);
    }
    article.dataset.promoted = 'true';
    var bar = document.createElement('div');
    bar.className = 'v2-reading-heading';
    var title = document.createElement('h2');
    title.className = 'v2-reading-title';
    title.textContent = view.entry.title;
    bar.appendChild(title);
    article.querySelectorAll('.v2-reading-title').forEach(function (el) { el.remove(); });
    article.firstElementChild.prepend(bar);
    heading.setAttribute('data-v2-original-heading', '');
    var close = root.querySelector('button[aria-label="닫기"], button[data-close], #closeBtn, #dClose, .close, .close-btn');
    if (close && !close.closest('.v2-reading') && band.contains(close)) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'v2-reading-close';
      button.setAttribute('aria-label', '상세 닫기');
      button.textContent = '×';
      button.addEventListener('click', function () { close.click(); });
      bar.appendChild(button);
      close.setAttribute('data-v2-original-close', '');
    }
  }
  function clearReading(root) {
    root.querySelectorAll('.v2-reading').forEach(function (el) { el.remove(); });
    root.querySelectorAll('.v2-reading-frame').forEach(function (frame) {
      frame.replaceWith.apply(frame, Array.from(frame.childNodes));
    });
    root.querySelectorAll('[data-v2-original-heading], [data-v2-original-close]').forEach(function (el) {
      el.removeAttribute('data-v2-original-heading');
      el.removeAttribute('data-v2-original-close');
    });
  }
  function repairOverflow(root) {
    // Recheck after resizing and image loading, when content height can change.
    root.querySelectorAll('.v2-reading-frame').forEach(function (frame) {
      frame.toggleAttribute('data-v2-scroll-frame', frame.scrollHeight > frame.clientHeight + 48);
    });
    root.querySelectorAll('*').forEach(function (el) {
      if (el.clientHeight < 80 || !/(auto|scroll)/.test(getComputedStyle(el).overflowY)) return;
      el.toggleAttribute('data-v2-pass-scroll', el.scrollHeight <= el.clientHeight + 4);
    });
    root.querySelectorAll('*').forEach(function (el) {
      if (el.clientHeight < 80 || !/(auto|scroll)/.test(getComputedStyle(el).overflowY)) return;
      el.toggleAttribute('data-v2-pass-scroll', el.scrollHeight <= el.clientHeight + 4);
    });
    root.removeAttribute('data-v2-repair-overflow');
    if (root.clientHeight > 100 && root.scrollHeight > root.clientHeight + 8 &&
        /hidden|clip|visible/.test(getComputedStyle(root).overflowY)) {
      root.setAttribute('data-v2-repair-overflow', '');
    }
  }
  function update() {
    scheduled = false;
    var view = findView();
    if (!view) return;
    var root = view.root, entry = view.entry;
    root.setAttribute('data-v2-reading-root', '');
    var old = root.querySelector('.v2-reading');
    if (old && old.dataset.readingKey === entry.route) { promoteReading(view, old); repairOverflow(root); return; }
    root.querySelectorAll('[data-v2-absorbed]').forEach(function (el) {
      el.hidden = false;
      el.removeAttribute('data-v2-absorbed');
    });
    clearReading(root);
    var article = document.createElement('article');
    article.className = 'v2-reading';
    article.dataset.readingId = entry.id;
    article.dataset.readingKey = entry.route;
    article.setAttribute('aria-label', entry.title + ' 자세한 설명');
    var copy = document.createElement('div');
    copy.className = 'v2-reading-copy';
    entry.paragraphs.forEach(function (paragraph) {
      var p = document.createElement('p');
      p.textContent = paragraph;
      if (/^[\x00-\x7F]+$/.test(paragraph)) p.lang = 'en';
      copy.appendChild(p);
    });
    article.appendChild(copy);
    insertion(view, article);
    promoteReading(view, article);
    repairOverflow(root);
    var color = getComputedStyle(view.heading).color;
    article.style.setProperty('--v2-reading-color', getComputedStyle(root).color);
    article.style.setProperty('--v2-reading-accent', color);
    absorbRepeatedText(root, article, view.heading, entry);
    root.querySelectorAll('details').forEach(function (details) {
      var summary = details.querySelector('summary');
      if (summary && /계산/.test(summary.textContent)) details.open = true;
    });
    requestAnimationFrame(function () {
      if (!article.isConnected) return;
      var parent = article.parentElement;
      while (parent && parent !== document.body) {
        if (/(auto|scroll)/.test(getComputedStyle(parent).overflowY)) parent.scrollTop = 0;
        parent = parent.parentElement;
      }
      if (!root.closest('dialog, [role="dialog"][aria-modal="true"]')) window.scrollTo(0, 0);
    });
  }
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  }
  new MutationObserver(function (mutations) {
    if (mutations.some(function (m) {
      var target = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (!target || target.closest('svg, .v2-reading, [data-v2-absorbed]')) return false;
      if (m.type === 'childList' && Array.from(m.addedNodes).concat(Array.from(m.removedNodes)).every(function (n) {
        return n.nodeType === 1 && n.matches('.v2-reading');
      })) return false;
      return true;
    })) schedule();
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'open', 'class'] });
  window.addEventListener('hashchange', schedule);
  window.addEventListener('popstate', schedule);
  window.addEventListener('resize', schedule);
  document.addEventListener('load', schedule, true);
  schedule();
})();
