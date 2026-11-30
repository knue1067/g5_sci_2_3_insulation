/* 단면 그림: 모든 그림은 240 × 180 좌표.
   ART[id].base = 물건 단면, ART[id].flow = 열의 이동 화살표(상세 화면에서만) */
(function () {
  var INK = '#23263A';

  /* 여러 그림이 함께 쓰는 색·무늬 */
  var DEFS =
    '<svg class="defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="g-hot" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE38A"/><stop offset=".45" stop-color="#FFB13D"/><stop offset="1" stop-color="#EE5A2C"/></linearGradient>' +
    '<radialGradient id="r-hot" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#FFF4BF"/><stop offset=".45" stop-color="#FFC24A"/><stop offset="1" stop-color="#EF5F2D"/></radialGradient>' +
    '<linearGradient id="g-cold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D3ECFB"/><stop offset=".55" stop-color="#7DB4E6"/><stop offset="1" stop-color="#3E5CAB"/></linearGradient>' +
    '<radialGradient id="r-warmair" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FFB45C" stop-opacity=".55"/><stop offset="1" stop-color="#FFB45C" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="r-coldair" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#6E9BE0" stop-opacity=".45"/><stop offset="1" stop-color="#6E9BE0" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="r-fire" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#FF8A3D" stop-opacity=".7"/><stop offset="1" stop-color="#FF8A3D" stop-opacity="0"/></radialGradient>' +
    '<linearGradient id="g-silver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6F8FA"/><stop offset=".35" stop-color="#C3CBD3"/><stop offset=".6" stop-color="#EEF1F4"/><stop offset="1" stop-color="#9EA8B3"/></linearGradient>' +
    '<linearGradient id="g-foil" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F8F9FB"/><stop offset=".3" stop-color="#BFC6CF"/><stop offset=".55" stop-color="#F3E7C4"/><stop offset=".8" stop-color="#C9CFD7"/><stop offset="1" stop-color="#EEF1F4"/></linearGradient>' +
    '<linearGradient id="g-winter" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B9D3EF"/><stop offset=".7" stop-color="#E4EEF8"/><stop offset="1" stop-color="#FFFFFF"/></linearGradient>' +
    '<linearGradient id="g-summer" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE7B3"/><stop offset="1" stop-color="#FFF6E2"/></linearGradient>' +
    '<pattern id="p-foam" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#F8F2E7"/><circle cx="2" cy="2" r="1.3" fill="#DCCDB3"/><circle cx="6" cy="6" r="1.3" fill="#DCCDB3"/></pattern>' +
    '<pattern id="p-vac" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#FFFFFF"/><line x1="0" y1="0" x2="0" y2="5" stroke="#CAD3DC" stroke-width="1.2"/></pattern>' +
    '<pattern id="p-gas" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#F4FAFD"/><circle cx="3" cy="3" r=".9" fill="#A9C8D8"/></pattern>' +
    '<pattern id="p-quilt" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="10" height="10" fill="#F2E3C6"/><path d="M0 0H10M0 0V10" stroke="#C9AE7E" stroke-width="1" stroke-dasharray="2 2"/></pattern>' +
    '<pattern id="p-earth" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#A87D55"/><circle cx="3" cy="4" r="1.1" fill="#8C6643"/><circle cx="9" cy="9" r="1.4" fill="#BF946A"/></pattern>' +
    '<pattern id="p-soil" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#B48A62"/><circle cx="4" cy="3" r="1.2" fill="#9A7350"/><circle cx="10" cy="9" r="1" fill="#C9A47D"/></pattern>' +
    '<pattern id="p-stone" width="16" height="10" patternUnits="userSpaceOnUse"><rect width="16" height="10" fill="#C7BFB1"/><path d="M0 9.5H16M8 0V5M0 5H16M4 5V10M12 5V10" stroke="#968C7C" stroke-width="1"/></pattern>' +
    '<pattern id="p-concrete" width="10" height="10" patternUnits="userSpaceOnUse"><rect width="10" height="10" fill="#C3C6CB"/><circle cx="3" cy="3" r=".9" fill="#9EA3AA"/><circle cx="7.5" cy="7" r="1.1" fill="#ADB2B8"/></pattern>' +
    '<pattern id="p-wool" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#F5DD95"/><path d="M0 4.5q2.2-3 4.5 0t4.5 0" fill="none" stroke="#D8B85A" stroke-width="1"/></pattern>' +
    '<pattern id="p-rag" width="14" height="14" patternUnits="userSpaceOnUse"><rect width="14" height="14" fill="#D9CDBB"/><path d="M0 4q4-3 7 0t7 0M0 11q4-3 7 0t7 0" fill="none" stroke="#B9A88F" stroke-width="1.2"/></pattern>' +
    '<pattern id="p-straw" width="10" height="6" patternUnits="userSpaceOnUse"><rect width="10" height="6" fill="#D7B575"/><path d="M0 3q2.5-3 5 0t5 0" fill="none" stroke="#A9834A" stroke-width="1"/></pattern>' +
    /* 확대경 속 겹 무늬 (물건 크기에 맞춰 늘어남) */
    '<pattern id="p-firelayers" patternContentUnits="objectBoundingBox" width="1" height="1"><rect width=".38" height="1" fill="#D9DFE5"/><rect x=".07" width=".05" height="1" fill="#FFFFFF" opacity=".8"/><rect x=".38" width=".3" height="1" fill="#E9D7AE"/><rect x=".68" width=".32" height="1" fill="#F6EEDC"/><path d="M.7 .15H1M.7 .35H1M.7 .55H1M.7 .75H1" stroke="#CDBB93" stroke-width=".02"/></pattern>' +
    '<pattern id="p-clothlayers" patternContentUnits="objectBoundingBox" width="1" height="1"><rect width=".2" height="1" fill="#F3C9A2"/><rect x=".2" width=".1" height="1" fill="#F7B8C4"/><rect x=".3" width=".12" height="1" fill="#FFFFFF"/><rect x=".42" width=".2" height="1" fill="#6FA36A"/><path d="M.42 .2l.1.06.1-.06M.42 .45l.1.06.1-.06M.42 .7l.1.06.1-.06" fill="none" stroke="#4F7F4C" stroke-width=".025"/><rect x=".62" width=".1" height="1" fill="#FFFFFF"/><rect x=".72" width=".28" height="1" fill="#33507E"/><circle cx=".86" cy=".25" r=".05" fill="#EEF2F8"/><circle cx=".82" cy=".55" r=".05" fill="#EEF2F8"/><circle cx=".9" cy=".78" r=".05" fill="#EEF2F8"/></pattern>' +
    '<pattern id="p-glazing" patternContentUnits="objectBoundingBox" width="1" height="1"><rect width="1" height="1" fill="#FBEBD3"/><rect x="0" width=".2" height="1" fill="#DDE8F5"/><rect x=".2" width=".14" height="1" fill="#BFE0EE"/><rect x=".34" width=".3" height="1" fill="#F2F8FB"/><circle cx=".42" cy=".3" r=".025" fill="#A9C8D8"/><circle cx=".55" cy=".55" r=".025" fill="#A9C8D8"/><circle cx=".45" cy=".8" r=".025" fill="#A9C8D8"/><rect x=".64" width=".14" height="1" fill="#BFE0EE"/><rect x=".635" width=".02" height="1" fill="#D4A62A"/></pattern>' +
    '<marker id="ah" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#E4572E"/></marker>' +
    '<marker id="ah-c" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#3E6FC2"/></marker>' +
    '</defs></svg>';

  /* ---------- 열의 이동 화살표 도우미 ---------- */
  function f(n) { return Math.round(n * 10) / 10; }
  function wavePath(x1, y1, x2, y2, amp, wl) {
    amp = amp || 3; wl = wl || 9;
    var dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    var n = Math.max(2, Math.round(L / wl)), d = 'M' + f(x1) + ' ' + f(y1);
    for (var i = 1; i <= n; i++) {
      var tm = (i - 0.5) / n, t1 = i / n, s = (i % 2 ? 1 : -1) * amp * 2;
      d += ' Q' + f(x1 + dx * tm + nx * s) + ' ' + f(y1 + dy * tm + ny * s) + ' ' + f(x1 + dx * t1) + ' ' + f(y1 + dy * t1);
    }
    return d;
  }
  /* 막힘 표시: (x, y)에서 흐름 방향(dx, dy)에 수직인 짧은 막대 */
  function block(x, y, dx, dy) {
    var L = Math.hypot(dx, dy), nx = -dy / L * 7, ny = dx / L * 7;
    return '<path class="f-block" d="M' + f(x - nx) + ' ' + f(y - ny) + 'L' + f(x + nx) + ' ' + f(y + ny) + '"/>';
  }
  /* 복사: 물결 화살표. stop이 있으면 거기서 막힘, back이 있으면 되돌아오는 물결 */
  function rad(x1, y1, x2, y2, opt) {
    opt = opt || {};
    var s = '<path class="f-rad' + (opt.cold ? ' cold' : '') + '" d="' + wavePath(x1, y1, x2, y2, 2.6, 8) + '" marker-end="url(#' + (opt.cold ? 'ah-c' : 'ah') + ')"/>';
    if (opt.back) s += '<path class="f-rad back" d="' + wavePath(x2, y2, opt.back[0], opt.back[1], 2.6, 8) + '" marker-end="url(#ah)"/>';
    if (opt.stop) s += block(x2, y2, x2 - x1, y2 - y1);
    return s;
  }
  /* 전도: 점이 줄지어 이동, 끝에서 막힘 */
  function cond(x1, y1, x2, y2, opt) {
    opt = opt || {};
    return '<path class="f-cond' + (opt.cold ? ' cold' : '') + '" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"/>' + block(x2, y2, x2 - x1, y2 - y1);
  }
  /* 대류: 굽은 화살표 경로 d, 끝점 방향으로 막힘(blockAt = [x, y, dx, dy]) */
  function conv(d, opt) {
    opt = opt || {};
    var s = '<path class="f-conv' + (opt.cold ? ' cold' : '') + '" d="' + d + '" marker-end="url(#' + (opt.cold ? 'ah-c' : 'ah') + ')"/>';
    if (opt.blockAt) s += block.apply(null, opt.blockAt);
    return s;
  }
  function sun(cx, cy, r) {
    var rays = '';
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4, c = Math.cos(a), s = Math.sin(a);
      rays += 'M' + f(cx + c * (r + 4)) + ' ' + f(cy + s * (r + 4)) + 'L' + f(cx + c * (r + 9)) + ' ' + f(cy + s * (r + 9));
    }
    return '<path d="' + rays + '" stroke="#F2A31B" stroke-width="2.4" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#FFC845" stroke="' + INK + '" stroke-width="1.6"/>';
  }
  function flake(x, y, r) {
    r = r || 3;
    return '<path d="M' + (x - r) + ' ' + y + 'H' + (x + r) + 'M' + x + ' ' + (y - r) + 'V' + (y + r) + 'M' + (x - r * .7) + ' ' + (y - r * .7) + 'L' + (x + r * .7) + ' ' + (y + r * .7) + 'M' + (x + r * .7) + ' ' + (y - r * .7) + 'L' + (x - r * .7) + ' ' + (y + r * .7) + '" stroke="#FFFFFF" stroke-width="1.3" stroke-linecap="round"/>';
  }
  function S(attrs) { return ' stroke="' + INK + '" stroke-width="' + (attrs || 1.8) + '" stroke-linejoin="round"'; }

  var ART = {};

  /* 1 보온병 */
  ART.flask = {
    base:
      '<ellipse cx="120" cy="171" rx="46" ry="5" fill="#23263A" opacity=".12"/>' +
      '<rect x="98" y="8" width="44" height="26" rx="6" fill="#2B3047"' + S() + '/>' +
      '<rect x="104" y="30" width="32" height="18" fill="#2F6F62"' + S() + '/>' +
      '<path d="M156 70h9a9 9 0 0 1 9 9v52a9 9 0 0 1-9 9h-9" fill="none" stroke="#2B3047" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="82" y="44" width="76" height="124" rx="15" fill="#2F6F62"' + S(2) + '/>' +
      '<rect x="89" y="51" width="62" height="110" rx="10" fill="url(#p-vac)"/>' +
      '<rect x="95" y="57" width="50" height="98" rx="8" fill="url(#g-silver)" stroke="#8E98A3" stroke-width="1.2"/>' +
      '<rect x="99" y="72" width="42" height="79" rx="5" fill="url(#g-hot)"/>' +
      '<path d="M99 76q10-4 21 0t21 0" fill="none" stroke="#FFF0B8" stroke-width="1.6"/>' +
      '<rect x="107" y="34" width="26" height="30" rx="4" fill="#B48D63"' + S(1.6) + '/>' +
      '<path d="M112 40v18M120 40v18M128 40v18" stroke="#93704B" stroke-width="1"/>' +
      '<path d="M87 62v92" stroke="#FFFFFF" stroke-opacity=".35" stroke-width="2.4" stroke-linecap="round"/>',
    flow:
      rad(118, 122, 142, 112, { back: [120, 98] }) +
      cond(101, 138, 92, 138) +
      cond(139, 146, 148, 146) +
      cond(120, 70, 120, 40)
  };

  /* 2 아이스박스 */
  ART.icebox = {
    base:
      '<rect width="240" height="180" fill="url(#r-warmair)" opacity=".7"/>' +
      sun(28, 26, 11) +
      '<ellipse cx="120" cy="167" rx="92" ry="6" fill="#23263A" opacity=".12"/>' +
      '<rect x="36" y="60" width="168" height="104" rx="9" fill="url(#p-foam)"' + S(2) + '/>' +
      '<rect x="52" y="62" width="136" height="86" rx="4" fill="url(#g-cold)" stroke="#8FA6BE" stroke-width="1.2"/>' +
      '<rect x="64" y="100" width="20" height="46" rx="3" fill="#E4572E"' + S(1.5) + '/><rect x="64" y="108" width="20" height="8" fill="#FFF3E6" opacity=".9"/>' +
      '<rect x="90" y="106" width="20" height="40" rx="3" fill="#3B8C6E"' + S(1.5) + '/><rect x="90" y="113" width="20" height="7" fill="#EAF6EF" opacity=".9"/>' +
      '<g fill="#E3F6FF" stroke="#7FB2D6" stroke-width="1.2"><rect x="118" y="128" width="16" height="16" rx="3"/><rect x="136" y="122" width="16" height="16" rx="3" transform="rotate(10 144 130)"/><rect x="156" y="128" width="16" height="16" rx="3"/><rect x="146" y="110" width="15" height="15" rx="3" transform="rotate(-12 153 117)"/><rect x="124" y="110" width="14" height="14" rx="3" transform="rotate(8 131 117)"/></g>' +
      '<path d="M122 131l4 4M140 125l4 4M160 131l4 4" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>' +
      '<rect x="30" y="46" width="180" height="18" rx="6" fill="url(#p-foam)"' + S(2) + '/>' +
      '<rect x="102" y="37" width="36" height="11" rx="4" fill="#E9E1D0"' + S(1.6) + '/>',
    flow:
      cond(12, 120, 42, 120) +
      cond(228, 104, 198, 104) +
      conv('M200 20C222 22 226 40 214 50', { blockAt: [212, 52, -1, 1] }) +
      rad(42, 38, 64, 48, { stop: true })
  };

  /* 3 소방 보호 장비 (방열복) */
  ART.firegear = {
    base:
      '<rect x="-20" y="40" width="150" height="150" fill="url(#r-fire)"/>' +
      '<path d="M10 168C2 142 22 130 18 104C32 118 38 96 34 78C54 98 62 122 52 140C62 132 66 118 64 106C80 128 78 156 68 168Z" fill="#F38A2B"' + S(1.6) + '/>' +
      '<path d="M26 168C22 152 32 146 32 132C40 142 46 132 46 122C56 138 58 156 52 168Z" fill="#FFD25A"/>' +
      '<ellipse cx="170" cy="171" rx="44" ry="5" fill="#23263A" opacity=".12"/>' +
      '<path d="M150 134h18l-2 34h-17zM176 134h18l1 34h-17z" fill="url(#g-silver)"' + S(1.6) + '/>' +
      '<path d="M140 66q30-10 60 0l10 76q-40 8-80 0z" fill="url(#g-silver)"' + S(1.8) + '/>' +
      '<path d="M146 100q-2 20 0 40M196 100q2 20 0 40" fill="none" stroke="#FFFFFF" stroke-opacity=".75" stroke-width="2"/>' +
      '<rect x="138" y="118" width="74" height="6" fill="#E9C84E" opacity=".9"/>' +
      '<path d="M202 72q14 4 14 22v28" fill="none" stroke="#B9C2CB" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M202 72q14 4 14 22v28" fill="none"' + S(1.6) + ' stroke-opacity=".0"/>' +
      '<circle cx="216" cy="126" r="8" fill="url(#g-silver)"' + S(1.4) + '/>' +
      '<path d="M146 76q-22 8-34 24" fill="none" stroke="#B9C2CB" stroke-width="15" stroke-linecap="round"/>' +
      '<path d="M88 96l26 4 2 10-26-4z" fill="#3B4560"' + S(1.4) + '/>' +
      '<circle cx="112" cy="104" r="8" fill="url(#g-silver)"' + S(1.4) + '/>' +
      '<path d="M146 22q24-12 48 0q8 18 8 40q-32 10-64 0q0-22 8-40z" fill="url(#g-silver)"' + S(1.8) + '/>' +
      '<path d="M154 32q16-6 32 0v20q-16 5-32 0z" fill="#D9A93A"' + S(1.4) + '/>' +
      '<path d="M160 36l8 12M170 35l6 9" stroke="#FFF1C4" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="172" cy="96" r="21" fill="url(#p-firelayers)"' + S(2.2) + '/>',
    flow:
      rad(58, 116, 124, 116, { back: [92, 136] }) +
      rad(60, 90, 140, 84, { back: [96, 70] }) +
      cond(153, 96, 182, 96) +
      '<path class="f-drop" d="M222 100q-5 8 0 11q5-3 0-11z"/>'
  };

  /* 4 겹쳐 입은 옷 */
  ART.layers = {
    base:
      '<rect x="-40" y="10" width="170" height="170" fill="url(#r-coldair)"/>' +
      flake(22, 30) + flake(46, 60) + flake(18, 104) + flake(60, 132) + flake(30, 156) +
      '<ellipse cx="150" cy="172" rx="44" ry="5" fill="#23263A" opacity=".12"/>' +
      '<rect x="132" y="146" width="16" height="24" rx="3" fill="#3A3F5C"' + S(1.5) + '/><rect x="152" y="146" width="16" height="24" rx="3" fill="#3A3F5C"' + S(1.5) + '/>' +
      '<rect x="104" y="76" width="22" height="62" rx="10" fill="#33507E"' + S(1.6) + '/>' +
      '<rect x="174" y="76" width="22" height="62" rx="10" fill="#33507E"' + S(1.6) + '/>' +
      '<path d="M118 70q32-10 64 0l4 82q-36 8-72 0z" fill="#3F5F92"' + S(1.8) + '/>' +
      '<path d="M117 92q33 7 66 0M116 112q34 7 68 0M115 132q35 7 70 0" fill="none" stroke="#2A4370" stroke-width="1.6"/>' +
      '<path d="M150 72v78" stroke="#2A4370" stroke-width="1.4"/>' +
      '<rect x="130" y="62" width="40" height="12" rx="6" fill="#D84B3C"' + S(1.5) + '/>' +
      '<circle cx="150" cy="44" r="18" fill="#F3C9A2"' + S(1.7) + '/>' +
      '<path d="M132 40q2-22 18-22t18 22q-18-6-36 0z" fill="#D84B3C"' + S(1.6) + '/><circle cx="150" cy="16" r="5" fill="#FFFFFF"' + S(1.3) + '/>' +
      '<circle cx="144" cy="47" r="1.8" fill="' + INK + '"/><circle cx="156" cy="47" r="1.8" fill="' + INK + '"/><path d="M146 54q4 3 8 0" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round"/>' +
      '<circle cx="150" cy="110" r="24" fill="url(#p-clothlayers)"' + S(2.2) + '/>',
    flow:
      conv('M20 76C48 70 70 74 100 80', { cold: true, blockAt: [104, 81, 1, 0.2] }) +
      conv('M24 118C52 112 76 116 100 118', { cold: true, blockAt: [104, 118, 1, 0] }) +
      cond(130, 104, 158, 104)
  };

  /* 5 주방 장갑과 냄비 받침대 */
  ART.kitchen = {
    base:
      '<rect x="0" y="146" width="240" height="34" fill="#D9B27C"/><path d="M0 146H240" stroke="' + INK + '" stroke-width="1.8"/>' +
      '<path d="M10 160h60M90 170h70M170 158h60" stroke="#B88E57" stroke-width="1.2"/>' +
      '<ellipse cx="120" cy="146" rx="58" ry="9" fill="url(#p-straw)"' + S(1.6) + '/>' +
      '<path d="M68 82h104v44a14 14 0 0 1-14 14h-76a14 14 0 0 1-14-14z" fill="#9AA3AD"' + S(2) + '/>' +
      '<path d="M75 88h90v36a9 9 0 0 1-9 9h-72a9 9 0 0 1-9-9z" fill="url(#g-hot)"/>' +
      '<circle cx="98" cy="108" r="3" fill="#FFF1C2" opacity=".85"/><circle cx="130" cy="116" r="4" fill="#FFF1C2" opacity=".85"/><circle cx="148" cy="102" r="2.5" fill="#FFF1C2" opacity=".85"/>' +
      '<rect x="62" y="76" width="116" height="9" rx="4" fill="#B9C1CA"' + S(1.6) + '/>' +
      '<path d="M100 64q-6-8 0-16M120 60q-6-8 0-16M140 64q-6-8 0-16" fill="none" stroke="#B9C1CA" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M24 112V76q0-18 18-18t18 18v8l8-6q8-4 10 4t-6 12l-12 10v8z" fill="url(#p-quilt)"' + S(1.8) + '/>' +
      '<path d="M216 112V76q0-18-18-18t-18 18v8l-8-6q-8-4-10 4t6 12l12 10v8z" fill="url(#p-quilt)"' + S(1.8) + '/>' +
      '<rect x="20" y="108" width="44" height="12" rx="5" fill="#D9604A"' + S(1.5) + '/><rect x="176" y="108" width="44" height="12" rx="5" fill="#D9604A"' + S(1.5) + '/>',
    flow:
      cond(70, 92, 48, 92) +
      cond(170, 92, 192, 92) +
      cond(120, 136, 120, 150)
  };

  /* 6 창문과 이중창 */
  ART.window = {
    base:
      '<rect width="240" height="180" fill="#FBEAD2"/>' +
      '<rect x="0" y="0" width="240" height="180" fill="url(#r-warmair)" opacity=".5"/>' +
      '<rect x="40" y="18" width="136" height="132" rx="4" fill="#FFFFFF"' + S(2) + '/>' +
      '<rect x="48" y="26" width="58" height="116" fill="url(#g-winter)"' + S(1.4) + '/>' +
      '<rect x="110" y="26" width="58" height="116" fill="url(#g-winter)"' + S(1.4) + '/>' +
      '<path d="M48 120q20-14 40-6t18 4v24H48zM110 116q24-12 40-2t18 2v26h-58z" fill="#FFFFFF"/>' +
      '<path d="M60 112l6-14 6 14zM132 108l7-16 7 16z" fill="#7FA38A"/>' +
      flake(70, 48, 2.6) + flake(92, 70, 2.2) + flake(130, 44, 2.4) + flake(152, 72, 2.6) +
      '<path d="M107 26v116" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="32" y="146" width="152" height="9" rx="2" fill="#E9DCC6"' + S(1.6) + '/>' +
      '<path d="M8 10h30v150q-14 6-30 0z" fill="#C8553D"' + S(1.6) + '/>' +
      '<path d="M16 14v142M26 14v146" stroke="#A9412D" stroke-width="1.2"/>' +
      '<path d="M170 140L186 126" stroke="' + INK + '" stroke-width="1.2" stroke-dasharray="3 3"/>' +
      '<circle cx="205" cy="104" r="30" fill="url(#p-glazing)"' + S(2.2) + '/>',
    flow:
      conv('M64 176C60 166 64 158 76 150', { blockAt: [80, 147, 0.6, -1] }) +
      conv('M140 176C136 166 140 158 152 150', { blockAt: [156, 147, 0.6, -1] }) +
      cond(232, 118, 205, 118) +
      rad(234, 98, 216, 100, { back: [231, 86] })
  };

  /* 7 양산 */
  ART.parasol = {
    base:
      '<rect width="240" height="180" fill="url(#g-summer)"/>' +
      sun(36, 32, 15) +
      '<rect x="0" y="150" width="240" height="30" fill="#E7C489"/><path d="M0 150H240" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<path d="M8 162h40M80 172h50M180 164h48" stroke="#D2AA66" stroke-width="1.4"/>' +
      '<ellipse cx="152" cy="156" rx="50" ry="7" fill="#23263A" opacity=".22"/>' +
      '<rect x="140" y="128" width="9" height="26" rx="3" fill="#3A3F5C"' + S(1.4) + '/><rect x="154" y="128" width="9" height="26" rx="3" fill="#3A3F5C"' + S(1.4) + '/>' +
      '<path d="M136 98h32l2 34h-36z" fill="#F2B84B"' + S(1.6) + '/>' +
      '<circle cx="152" cy="86" r="13" fill="#F3C9A2"' + S(1.6) + '/>' +
      '<path d="M139 84q2-14 13-14t13 14q-13-5-26 0z" fill="#3A2E2A"/>' +
      '<path d="M162 104l8 8" stroke="#F3C9A2" stroke-width="6" stroke-linecap="round"/>' +
      '<path d="M170 46V116q0 8-7 8" fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<path d="M104 62Q170 6 236 62z" fill="#2F4A73"' + S(2) + '/>' +
      '<path d="M104 62q11 7 22 0t22 0 22 0 22 0 22 0 22 0" fill="#2F4A73"' + S(1.6) + '/>' +
      '<path d="M170 20L126 60M170 20L170 62M170 20L214 60" stroke="#5574A6" stroke-width="1.2"/>' +
      '<path d="M170 20V12" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"/>',
    flow:
      rad(52, 44, 124, 50, { stop: true }) +
      rad(54, 56, 134, 62, { stop: true }) +
      rad(50, 66, 96, 142)
  };

  /* 8 벽 속 단열재 (집 단면) */
  ART.wall = {
    base:
      '<rect width="240" height="180" fill="#DCE6F5"/>' +
      flake(20, 30) + flake(42, 70) + flake(16, 120) + flake(222, 40) + flake(206, 96) + flake(226, 140) +
      '<rect x="0" y="162" width="240" height="18" fill="#F4F7FB"/><path d="M0 162H240" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<path d="M48 76L120 22L192 76z" fill="#8A5A44"' + S(2) + '/>' +
      '<path d="M66 76L120 36L174 76z" fill="url(#p-wool)" stroke="#B9953F" stroke-width="1.2"/>' +
      '<path d="M44 76q-4-6 4-8L120 16l72 52q8 2 4 8" fill="none" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>' +
      '<rect x="62" y="76" width="116" height="86" fill="#FFF0D8"/>' +
      '<rect x="62" y="76" width="116" height="86" fill="url(#r-warmair)"/>' +
      '<rect x="56" y="76" width="4" height="86" fill="#E8E1D6"' + S(1.2) + '/>' +
      '<rect x="60" y="76" width="12" height="86" fill="url(#p-foam)" stroke="#BDAE95" stroke-width="1"/>' +
      '<rect x="72" y="76" width="8" height="86" fill="url(#p-concrete)" stroke="#8C9198" stroke-width="1"/>' +
      '<rect x="180" y="76" width="4" height="86" fill="#E8E1D6"' + S(1.2) + '/>' +
      '<rect x="168" y="76" width="12" height="86" fill="url(#p-foam)" stroke="#BDAE95" stroke-width="1"/>' +
      '<rect x="160" y="76" width="8" height="86" fill="url(#p-concrete)" stroke="#8C9198" stroke-width="1"/>' +
      '<rect x="56" y="154" width="128" height="8" fill="url(#p-foam)" stroke="#BDAE95" stroke-width="1"/>' +
      '<path d="M56 76H184V162H56z" fill="none"' + S(2) + '/>' +
      '<rect x="98" y="122" width="44" height="22" rx="5" fill="#D9604A"' + S(1.5) + '/><rect x="94" y="114" width="12" height="30" rx="4" fill="#C8483A"' + S(1.4) + '/><rect x="134" y="114" width="12" height="30" rx="4" fill="#C8483A"' + S(1.4) + '/>' +
      '<path d="M146 88v24M140 112h12" stroke="' + INK + '" stroke-width="1.6"/><path d="M138 88h16l-4-10h-8z" fill="#FFD25A"' + S(1.4) + '/>',
    flow:
      cond(96, 108, 66, 108) +
      cond(144, 100, 174, 100) +
      cond(120, 68, 120, 46)
  };

  /* 9 하얀 옥상 */
  ART.coolroof = {
    base:
      '<rect width="240" height="180" fill="url(#g-summer)"/>' +
      sun(34, 30, 14) +
      '<rect x="0" y="166" width="240" height="14" fill="#CDBB9A"/><path d="M0 166H240" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<rect x="10" y="104" width="50" height="62" fill="#D8CDBD"' + S(1.6) + '/>' +
      '<rect x="6" y="96" width="58" height="9" fill="#3E3F4D"' + S(1.6) + '/>' +
      '<path d="M18 116h10v12H18zM40 116h10v12H40zM18 140h10v12H18zM40 140h10v12H40z" fill="#9FC1DB"' + S(1) + '/>' +
      '<rect x="88" y="70" width="128" height="96" fill="#E9E4DC"' + S(1.8) + '/>' +
      '<rect x="82" y="62" width="140" height="10" fill="#FFFFFF"' + S(1.8) + '/>' +
      '<rect x="186" y="50" width="20" height="12" fill="#F4F1EC"' + S(1.4) + '/>' +
      '<g fill="#9FC1DB" stroke="' + INK + '" stroke-width="1"><rect x="100" y="84" width="18" height="14"/><rect x="128" y="84" width="18" height="14"/><rect x="156" y="84" width="18" height="14"/><rect x="184" y="84" width="18" height="14"/><rect x="100" y="112" width="18" height="14"/><rect x="128" y="112" width="18" height="14"/><rect x="156" y="112" width="18" height="14"/><rect x="184" y="112" width="18" height="14"/><rect x="100" y="140" width="18" height="14"/><rect x="128" y="140" width="18" height="14"/><rect x="184" y="140" width="18" height="14"/></g>' +
      '<rect x="156" y="140" width="18" height="26" fill="#8A6A4F"' + S(1) + '/>',
    flow:
      rad(50, 42, 120, 60, { back: [146, 20] }) +
      rad(48, 50, 166, 60, { back: [200, 28] }) +
      rad(30, 50, 34, 94) +
      '<path class="f-shimmer" d="M20 90q3-6 0-12t0-12M34 90q3-6 0-12t0-12M48 90q3-6 0-12t0-12"/>'
  };

  /* 10 은박 보온 담요 */
  ART.blanket = {
    base:
      '<rect width="240" height="180" fill="#E4ECF6"/>' +
      '<rect x="0" y="146" width="240" height="34" fill="#C9634A"/><path d="M0 146H240" stroke="' + INK + '" stroke-width="1.4"/>' +
      '<path d="M0 160H240M0 172H240" stroke="#F3E8E2" stroke-width="1.4"/>' +
      '<ellipse cx="120" cy="150" rx="50" ry="5" fill="#23263A" opacity=".18"/>' +
      '<rect x="104" y="128" width="12" height="22" rx="3" fill="#3A3F5C"' + S(1.4) + '/><rect x="124" y="128" width="12" height="22" rx="3" fill="#3A3F5C"' + S(1.4) + '/>' +
      '<path d="M120 60C96 60 84 72 80 92L72 136Q120 146 168 136L160 92C156 72 144 60 120 60z" fill="url(#g-foil)"' + S(2) + '/>' +
      '<path d="M120 76q-26 10-30 52M120 76q26 10 30 52M92 98l12 8-6 10M150 96l-12 10 8 8M110 126l10-8 10 8" fill="none" stroke="#FFFFFF" stroke-width="1.3" opacity=".9"/>' +
      '<path d="M96 110l8-4M140 120l10 2M118 92l6 6" stroke="#9AA4B1" stroke-width="1.2"/>' +
      '<ellipse cx="120" cy="104" rx="22" ry="24" fill="url(#r-warmair)"/>' +
      '<circle cx="120" cy="44" r="16" fill="#F3C9A2"' + S(1.7) + '/>' +
      '<path d="M104 40q1-17 16-17t16 17q-16-6-32 0z" fill="#2D7B9A"' + S(1.4) + '/>' +
      '<path d="M134 40h10" stroke="#2D7B9A" stroke-width="4" stroke-linecap="round"/>' +
      '<circle cx="114" cy="46" r="1.7" fill="' + INK + '"/><circle cx="126" cy="46" r="1.7" fill="' + INK + '"/><path d="M116 53q4 3 8 0" fill="none" stroke="' + INK + '" stroke-width="1.4" stroke-linecap="round"/>' +
      '<path d="M198 58q12-4 24 0M190 82q16-4 32 0M198 106q12-4 24 0" fill="none" stroke="#8FB0DA" stroke-width="2" stroke-linecap="round"/>',
    flow:
      rad(120, 104, 146, 98, { back: [126, 86] }) +
      rad(120, 112, 96, 118, { back: [114, 128] }) +
      conv('M232 70C214 70 190 72 172 78', { cold: true, blockAt: [168, 79, -1, 0.2] })
  };

  /* 11 석빙고 */
  ART.seokbinggo = {
    base:
      '<rect width="240" height="180" fill="url(#g-summer)"/>' +
      sun(28, 24, 12) +
      '<rect x="0" y="108" width="240" height="72" fill="url(#p-soil)"/>' +
      '<path d="M18 110Q120 10 222 110z" fill="url(#p-earth)"' + S(2) + '/>' +
      '<path d="M18 110Q120 10 222 110" fill="none" stroke="#7DB35B" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M40 92l-3-6M62 74l-2-7M90 60l-1-7M150 60l1-7M178 74l2-7M200 92l3-6" stroke="#5E9443" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M54 166V112Q120 34 186 112V166z" fill="url(#p-stone)"' + S(1.8) + '/>' +
      '<path d="M66 166V114Q120 52 174 114V166z" fill="url(#g-cold)"' + S(1.6) + '/>' +
      '<path d="M66 156L174 166H66z" fill="#8E8576"/>' +
      '<g fill="#E8F7FF" stroke="#79AFD6" stroke-width="1.2"><rect x="74" y="128" width="22" height="16" rx="2"/><rect x="98" y="128" width="22" height="16" rx="2"/><rect x="122" y="128" width="22" height="16" rx="2"/><rect x="146" y="130" width="22" height="16" rx="2"/><rect x="86" y="112" width="22" height="16" rx="2"/><rect x="110" y="112" width="22" height="16" rx="2"/><rect x="134" y="114" width="22" height="16" rx="2"/></g>' +
      '<path d="M78 138h8M102 138h8M126 138h8" stroke="#FFFFFF" stroke-width="1.3"/>' +
      '<g fill="#BDB4A5"' + S(1.4) + '><rect x="84" y="40" width="12" height="22"/><rect x="114" y="22" width="12" height="18"/><rect x="144" y="40" width="12" height="22"/></g>' +
      '<g fill="#8E8576"' + S(1.3) + '><rect x="80" y="34" width="20" height="7" rx="2"/><rect x="110" y="16" width="20" height="7" rx="2"/><rect x="140" y="34" width="20" height="7" rx="2"/></g>' +
      '<path d="M90 62V100M120 40V60M150 62V100" stroke="#6E6556" stroke-width="2" stroke-dasharray="3 3"/>',
    flow:
      rad(40, 34, 64, 60, { stop: true }) +
      rad(60, 24, 94, 46, { stop: true }) +
      conv('M150 96C150 80 152 66 150 46', { }) +
      conv('M120 76C120 64 122 52 120 30', { })
  };

  /* 12 수도 계량기 보온 */
  ART.meter = {
    base:
      '<rect width="240" height="76" fill="#DCE6F5"/>' +
      flake(24, 22) + flake(60, 44) + flake(110, 18) + flake(160, 40) + flake(216, 20) +
      '<rect x="196" y="22" width="10" height="40" rx="5" fill="#FFFFFF"' + S(1.4) + '/><circle cx="201" cy="64" r="7" fill="#4C7DD1"' + S(1.4) + '/><rect x="199" y="44" width="4" height="18" fill="#4C7DD1"/>' +
      '<rect x="0" y="76" width="240" height="104" fill="url(#p-soil)"/>' +
      '<path d="M0 72q30-5 60 0t60 0 60 0 60 0V80H0z" fill="#FFFFFF"' + S(1.2) + '/>' +
      '<rect x="0" y="120" width="70" height="10" fill="#6E7C8C"' + S(1.4) + '/><rect x="170" y="120" width="70" height="10" fill="#6E7C8C"' + S(1.4) + '/>' +
      '<rect x="60" y="82" width="120" height="86" rx="4" fill="#D0C8BB"' + S(2) + '/>' +
      '<rect x="68" y="86" width="104" height="76" fill="url(#p-rag)"/>' +
      '<path d="M70 100q18-8 34 2M76 150q20-10 38 0M130 96q18-6 38 4M128 152q18-8 40-2" fill="none" stroke="#A99377" stroke-width="2"/>' +
      '<g fill="#F2F7FB" stroke="#9FB6C9" stroke-width="1"><circle cx="146" cy="138" r="5"/><circle cx="157" cy="138" r="5"/><circle cx="146" cy="149" r="5"/><circle cx="157" cy="149" r="5"/><circle cx="168" cy="144" r="5"/></g>' +
      '<rect x="66" y="120" width="34" height="10" fill="#6E7C8C"/><rect x="140" y="120" width="34" height="10" fill="#6E7C8C"/>' +
      '<rect x="100" y="114" width="40" height="22" rx="6" fill="#C9A23B"' + S(1.5) + '/>' +
      '<circle cx="120" cy="114" r="15" fill="#FFFFFF"' + S(1.7) + '/>' +
      '<path d="M120 114l7-6" stroke="#D84B3C" stroke-width="2" stroke-linecap="round"/><circle cx="120" cy="114" r="2" fill="' + INK + '"/>' +
      '<path d="M110 106h4M126 106h4M108 120h4" stroke="' + INK + '" stroke-width="1"/>' +
      '<rect x="54" y="74" width="132" height="10" rx="2" fill="#8F8A80"' + S(1.8) + '/>' +
      '<path d="M50 70h140v6H50z" fill="#FFFFFF" fill-opacity=".7" stroke="#9FB6C9" stroke-width="1"/>',
    flow:
      cond(104, 126, 76, 140) +
      cond(136, 106, 164, 98) +
      conv('M228 52C210 58 198 64 190 72', { cold: true, blockAt: [188, 74, -1, 0.6] })
  };

  window.ART = ART;
  window.ART_DEFS = DEFS;
})();
