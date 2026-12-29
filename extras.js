// Vibes, envelope, card flip-in and ticket stub
var VIBES = {
  first: { label: 'First date', color: '#8fb8ff', note: 'No pressure. Pick what sounds fun.', times: ['thu7', 'sat3'] },
  anniversary: { label: 'Anniversary', color: '#ff8fab', note: 'Another one with you. You pick how we celebrate.', times: ['fri7', 'sat8'] },
  cheap: { label: 'Cheap and fun', color: '#ffd166', note: 'Big fun, small bill. Your call.', times: ['satb', 'sun3'] }
};
function vibeColor(v) { return (VIBES[v] || {}).color || '#e9ddff'; }

(function () {
  var s = document.createElement('style');
  s.textContent =
    '.remove-btn{padding:7px 12px!important}' +
    '.section-label{font:400 21px Fraunces,serif!important;text-transform:none!important;letter-spacing:0!important}' +
    'button.continue-btn.continue-btn{background:#12121c!important;border-color:rgba(255,255,255,.3)!important;color:#fff!important;opacity:.7}' +
    'button.continue-btn.continue-btn.active{opacity:1}' +
    '.top-btn{font:500 13px "Plus Jakarta Sans",sans-serif;padding:9px 16px}' +
    'button:not(.scene),.action-btn{color:#fff!important;border:1px solid rgba(255,255,255,.3)!important;border-radius:999px!important;background:linear-gradient(160deg,rgba(255,255,255,.26),rgba(255,255,255,.04) 45%,rgba(255,255,255,.14))!important;-webkit-backdrop-filter:blur(10px) saturate(180%);backdrop-filter:blur(10px) saturate(180%);box-shadow:inset 0 1px 1px rgba(255,255,255,.6),inset 0 -6px 12px rgba(255,255,255,.06),0 6px 18px rgba(0,0,0,.25);transition:transform .15s}' +
    'button:not(.scene):active{transform:scale(.96)}' +
    '.tag-pill.active{background:#fff!important;color:#12121c!important}' +
    '.preview-close,.stub button{background:#12121c!important}' +
    '@keyframes flipin{from{opacity:0;transform:perspective(900px) rotateY(-80deg)}}' +
    '.venue-card{animation:flipin .6s ease backwards}.venue-card:nth-child(2){animation-delay:.3s}.venue-card:nth-child(3){animation-delay:.6s}.venue-card:nth-child(4){animation-delay:.9s}' +
    '.stub{margin:16px 0;padding:18px;border-radius:14px;background:#f3ead9;color:#222;text-align:center;border-top:6px solid}' +
    '.stub h3{font:400 24px "Playfair Display",serif}.stub p{margin:6px 0;font-size:14px}.stub hr{border:0;border-top:2px dashed #999;margin:12px 0}' +
    '.stub button{padding:11px 20px;border:0;border-radius:50px;background:#12121c;color:#fff;cursor:pointer;font:inherit}';
  // Dashboard and admin are light pages: keep their own button colors, add only the shape and shine
  if (/^\/(dashboard|admin)/.test(location.pathname)) {
    s.textContent = 'button{border-radius:999px!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.5),0 4px 12px rgba(0,0,0,.12)}';
  }
  document.head.appendChild(s);
})();

var GRAIN = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.8' numOctaves='3'/%3E%3CfeColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .12 0'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E";

(function () {
  var g = 'url("' + GRAIN + '"),';
  var s = document.createElement('style');
  s.textContent = [
    '.env-stage{position:fixed;inset:0;z-index:1500;background:#fff;overflow:hidden;text-align:center}',
    '.env-stage .layer{position:absolute;box-sizing:border-box}',
    '.env-back{z-index:1;border-radius:8px;background:' + g + '#5c1128;box-shadow:0 28px 45px rgba(42,0,16,.2)}',
    '.env-flap{z-index:6;transform-origin:50% 0;filter:drop-shadow(0 4px 5px rgba(42,0,16,.33))}',
    '.env-stage svg{position:absolute;left:0;top:0;width:100%;height:100%;overflow:visible;fill:none;stroke:rgba(255,217,208,.22)}',
    '.env-pocket{z-index:4;pointer-events:none;filter:drop-shadow(0 -2px 3px rgba(0,0,0,.25))}',
    '.env-pocket i{position:absolute;inset:0;border-radius:8px}',
    '.env-pocket .l{background:' + g + 'linear-gradient(90deg,#96405a,#88304a);-webkit-clip-path:polygon(0 0,52% 56%,0 100%);clip-path:polygon(0 0,52% 56%,0 100%)}',
    '.env-pocket .r{background:' + g + 'linear-gradient(270deg,#8d2d48,#83283f);-webkit-clip-path:polygon(100% 0,100% 100%,48% 56%);clip-path:polygon(100% 0,100% 100%,48% 56%)}',
    '.env-pocket .b{background:' + g + 'linear-gradient(#86304a,#74203b);-webkit-clip-path:polygon(0 100%,50% 46%,100% 100%);clip-path:polygon(0 100%,50% 46%,100% 100%)}',
    '.env-to{z-index:5;color:#f3dcc8;font:italic 600 24px Fraunces,serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}',
    '.env-card{z-index:3;overflow:hidden;border-radius:18px;background:#12121c;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.25)}',
    '.env-card::after{content:"";position:absolute;inset:5px;border:1px solid rgba(216,188,140,.35);border-radius:inherit;pointer-events:none}',
    '.env-inner{position:absolute;left:50%;top:0;transform-origin:50% 0}',
    '.env-inner *{animation:none!important;transition:none!important}',
    '.env-inner .fade-up{opacity:1!important}',
    '.env-seal{z-index:7;width:68px;height:68px;padding:0;border:0;background:none;cursor:pointer;animation:beat 1.2s ease-in-out infinite}',
    '.env-seal span{position:absolute;inset:0;border-radius:47% 53% 50% 50%/52% 47% 53% 48%;background:radial-gradient(circle at 35% 30%,#e3c48a,#b98e4c);box-shadow:inset 0 0 0 7px rgba(0,0,0,.07),0 4px 8px rgba(0,0,0,.33);font:28px/68px Fraunces,serif;color:#fff8e8}',
    '.env-seal .h{opacity:0}',
    '.env-seal .a{-webkit-clip-path:polygon(0 0,54% 0,44% 35%,57% 58%,47% 100%,0 100%);clip-path:polygon(0 0,54% 0,44% 35%,57% 58%,47% 100%,0 100%)}',
    '.env-seal .b{-webkit-clip-path:polygon(54% 0,100% 0,100% 100%,47% 100%,57% 58%,44% 35%);clip-path:polygon(54% 0,100% 0,100% 100%,47% 100%,57% 58%,44% 35%)}',
    '.env-hint{position:absolute;left:0;width:100%;margin:0;color:#741731;font:600 14px "Plus Jakarta Sans",sans-serif}',
    '@keyframes beat{15%{transform:scale(1.15)}30%{transform:scale(1)}45%{transform:scale(1.08)}}',
    // invitation stationery: gold bezel on every step, gold and ivory greeting
    '.card,.venue-card,.slot,.stub{position:relative}',
    '#date-page.card::after,#datecard-page.card::after,body .venue-card::after,body .slot::after,.stub::after{content:"";position:absolute;inset:5px;border:1px solid rgba(216,188,140,.35);border-radius:inherit;pointer-events:none;z-index:4}',
    '.step-back{display:block;margin:14px auto 0;padding:10px 16px;background:none;border:0;cursor:pointer;color:#6d665e;font:500 14px "Plus Jakarta Sans",sans-serif;text-decoration:underline}',
    '#date-inner .date-label{color:#b89c70!important}',
    '#date-inner .date-hero{color:#FDF9EF!important}',
    '#date-inner .date-hero .name{color:#E6BD9C!important}',
    '#date-inner .date-note{color:#FDF9EF!important;font-style:italic}'
  ].join('');
  document.head.appendChild(s);
  if (/\/(confirm|datecard)/.test(location.pathname)) {
    var c = document.createElement('style');
    c.textContent = '.card::after{content:"";position:absolute;inset:5px;border:1px solid rgba(216,188,140,.35);border-radius:inherit;pointer-events:none}';
    document.head.appendChild(c);
  }
})();

function showEnvelope(box, name) {
  var who = String(name || 'you');
  who = who.charAt(0).toUpperCase() + who.slice(1);
  var real = box.closest('.card') || box;
  var stage = document.createElement('div');
  stage.className = 'env-stage';
  var vw = window.innerWidth, vh = window.innerHeight;
  var W = Math.min(360, vw - 40), H = Math.round(W * 0.62), x = (vw - W) / 2, y = Math.round(Math.max(H, (vh - H) / 2));
  function add(tag, cls, l, t, w, h, html) {
    var e = document.createElement(tag);
    e.className = 'layer ' + cls;
    e.style.cssText = 'left:' + l + 'px;top:' + t + 'px;width:' + w + 'px;height:' + h + 'px';
    e.innerHTML = html || '';
    stage.appendChild(e);
    return e;
  }
  var back = add('div', 'env-back', x, y, W, H);
  var cw = W - 24, ch = H - 16, cx = x + 12, cy = y + 8;
  var card = add('div', 'env-card', cx, cy, cw, ch);
  var pocket = add('div', 'env-pocket', x, y, W, H, '<i class="l"></i><i class="r"></i><i class="b"></i><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path vector-effect="non-scaling-stroke" d="M0 100L50 46L100 100"/></svg>');
  var fh = Math.round(H * 0.6), mid = W / 2;
  var shape = 'M0 9Q0 0 9 0H' + (W - 9) + 'Q' + W + ' 0 ' + W + ' 9L' + (mid + 18) + ' ' + (fh - 11) + 'Q' + mid + ' ' + (fh + 3) + ' ' + (mid - 18) + ' ' + (fh - 11) + 'Z';
  var flap = add('div', 'env-flap', x, y, W, fh, '<svg viewBox="0 0 ' + W + ' ' + fh + '"><defs><linearGradient id="fg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a03d59"/><stop offset="1" stop-color="#711630"/></linearGradient><pattern id="gr" width="120" height="120" patternUnits="userSpaceOnUse"><image width="120" height="120" href="' + GRAIN.replace(/'/g, '%27') + '"/></pattern></defs><path d="' + shape + '" style="fill:url(#fg)"/><path d="' + shape + '" style="fill:url(#gr)"/></svg>');
  var to = add('div', 'env-to', x + 12, y + H - 42, W - 24, 32);
  to.textContent = 'for ' + who;
  // "scene" keeps the site button style off the seal
  var seal = add('button', 'env-seal scene', vw / 2 - 34, y + H * 0.6 - 38, 68, 68, '<span class="w">♥</span><span class="h a">♥</span><span class="h b">♥</span>');
  seal.type = 'button';
  seal.setAttribute('aria-label', 'Open your invitation, ' + who);
  var hint = add('p', 'env-hint', 0, y + H + 26, vw, 20);
  hint.textContent = 'Tap the seal';
  document.body.appendChild(stage);
  var overflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';

  // a copy of the real greeting rides inside the card
  var at = box.getBoundingClientRect();
  var inner = box.cloneNode(true);
  inner.classList.add('env-inner');
  inner.style.width = at.width + 'px';
  inner.style.margin = '0';
  card.appendChild(inner);
  var go = inner.querySelector('button');
  var textH = go ? go.offsetTop : inner.offsetHeight;
  var scale = Math.min(1, cw / at.width, (ch - 24) / textH);
  var small = 'translateX(-50%) translateY(' + (ch - textH * scale) / 2 + 'px) scale(' + scale + ')';
  inner.style.transform = small;
  if (go) { go.classList.remove('fade-up'); go.style.opacity = '0'; go.tabIndex = -1; }

  function finish() {
    stage.remove();
    document.body.style.overflow = overflow;
  }
  function move(el, frames, delay, duration, easing) {
    return el.animate(frames, { delay: delay, duration: duration, easing: easing || 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' });
  }
  seal.onclick = function () {
    seal.onclick = null;
    seal.style.animation = 'none';
    hint.style.visibility = 'hidden';
    if (!seal.animate) return finish();
    var p = seal.children;
    p[0].style.display = 'none';
    p[1].style.opacity = p[2].style.opacity = '1';
    move(p[1], [{ transform: 'none', opacity: 1 }, { transform: 'translate(-16px,8px) rotate(-18deg)', opacity: 0 }], 0, 190);
    move(p[2], [{ transform: 'none', opacity: 1 }, { transform: 'translate(16px,8px) rotate(18deg)', opacity: 0 }], 0, 190);
    move(flap, [{ transform: 'scaleY(1)' }, { transform: 'scaleY(-1)' }], 70, 250);
    setTimeout(function () { flap.style.zIndex = 2; }, 195);
    var rise = ch + 16;
    move(card, [{ transform: 'translateY(0)' }, { transform: 'translateY(' + -rise + 'px)' }], 320, 410);
    [back, pocket, flap, to].forEach(function (e) {
      var start = e === flap ? 'scaleY(-1)' : 'translateY(0)';
      var end = e === flap ? 'translateY(110px) scaleY(-1)' : 'translateY(110px)';
      move(e, [{ transform: start, opacity: 1 }, { transform: end, opacity: 0 }], 740, 240, 'ease-in');
    });
    var end = real.getBoundingClientRect(), now = box.getBoundingClientRect();
    card.style.background = getComputedStyle(real).background;
    var radius = getComputedStyle(real).borderRadius;
    move(stage, [{ backgroundColor: '#fff' }, { backgroundColor: getComputedStyle(document.body).backgroundColor }], 850, 370);
    move(card, [
      { left: cx + 'px', top: cy + 'px', width: cw + 'px', height: ch + 'px', transform: 'translateY(' + -rise + 'px)', borderRadius: '18px' },
      { left: end.left + 'px', top: end.top + 'px', width: end.width + 'px', height: end.height + 'px', transform: 'translateY(0)', borderRadius: radius }
    ], 850, 370);
    move(inner, [{ transform: small }, { transform: 'translateX(-50%) translateY(' + (now.top - end.top) + 'px) scale(1)' }], 850, 370);
    if (go) move(go, [{ opacity: 0 }, { opacity: 1 }], 1050, 180);
    setTimeout(function () {
      move(stage, [{ opacity: 1 }, { opacity: 0 }], 0, 140).onfinish = finish;
    }, 1240);
  };
}

// Slide up between the steps of an invite
function slideTo(url) {
  try { sessionStorage.setItem('slide', '1'); } catch (e) {}
  var parts = Array.from(document.body.children).filter(function (c) { return c.tagName !== 'SCRIPT'; });
  if (!document.body.animate) { window.location.href = url; return; }
  parts.forEach(function (c) {
    c.animate([{ transform: 'translateY(0)', opacity: 1 }, { transform: 'translateY(-35vh)', opacity: 0 }], { duration: 380, easing: 'ease-in', fill: 'forwards' });
  });
  setTimeout(function () { window.location.href = url; }, 380);
}
function slideBack() { history.back(); }

(function () {
  var arriving = false;
  try { arriving = sessionStorage.getItem('slide') === '1'; sessionStorage.removeItem('slide'); } catch (e) {}
  // coming back with the browser button: undo the exit animation
  window.addEventListener('pageshow', function (e) {
    if (e.persisted && document.getAnimations) document.getAnimations().forEach(function (a) { a.cancel(); });
  });
  if (!arriving || !document.documentElement.animate) return;
  var hide = document.createElement('style');
  hide.textContent = 'body>*{visibility:hidden}';
  document.head.appendChild(hide);
  var started = Date.now();
  document.addEventListener('DOMContentLoaded', function wait() {
    if (!document.querySelector('.venue-card,.slot,.summary,.date-hero') && Date.now() - started < 2000) return setTimeout(wait, 40);
    hide.remove();
    Array.from(document.body.children).forEach(function (c) {
      if (c.tagName !== 'SCRIPT') c.animate([{ transform: 'translateY(45vh)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 650, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' });
    });
  });
})();

function slotTime(slot) {
  var d = new Date((slot.date || '') + ', ' + new Date().getFullYear());
  var t = /(\d+):(\d+) (AM|PM)/.exec(slot.time || '');
  if (isNaN(d) || !t) return null;
  d.setHours((+t[1] % 12) + (t[3] === 'PM' ? 12 : 0), +t[2]);
  if (Date.now() - d > 180 * 864e5) d.setFullYear(d.getFullYear() + 1);
  return d;
}

function addTicket(parent, venue, slot) {
  if (!parent || !venue.name || parent.querySelector('.stub')) return;
  var el = document.createElement('div');
  el.className = 'stub';
  el.style.borderColor = vibeColor(venue.vibe);
  el.innerHTML = '<h3></h3><p></p><hr><p></p><button type="button">Save image</button><p>pickourdate.co</p>';
  var p = el.querySelectorAll('p'), when = slot.day + ', ' + slot.date + ' at ' + slot.time;
  el.querySelector('h3').textContent = venue.name;
  p[0].textContent = when;
  var target = slotTime(slot);
  function tick() {
    if (!target) return;
    var m = Math.floor((target - Date.now()) / 60000);
    p[1].textContent = m <= 0 ? 'Enjoy your date' : Math.floor(m / 1440) + ' days, ' + Math.floor(m / 60) % 24 + ' hours, ' + m % 60 + ' minutes to go';
  }
  tick(); setInterval(tick, 30000);
  el.querySelector('button').onclick = function () {
    var c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
    var x = c.getContext('2d');
    x.fillStyle = '#12121c'; x.fillRect(0, 0, 1080, 1350);
    x.fillStyle = '#f3ead9'; x.fillRect(90, 190, 900, 970);
    x.fillStyle = vibeColor(venue.vibe); x.fillRect(90, 190, 900, 30);
    x.fillStyle = '#222'; x.textAlign = 'center';
    function line(text, y, size) { x.font = size + 'px Georgia, serif'; x.fillText(text, 540, y, 820); }
    line("It's a date.", 420, 100); line(venue.name, 640, 64); line(when, 750, 44);
    x.setLineDash([18, 14]); x.beginPath(); x.moveTo(130, 880); x.lineTo(950, 880); x.stroke();
    line('Admit two', 990, 48); line('pickourdate.co', 1090, 36);
    c.toBlob(function (blob) {
      var file = new File([blob], 'our-date.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file] }).catch(function () {}); return; }
      var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'our-date.png'; a.click();
    });
  };
  var summary = parent.querySelector('.summary');
  if (summary) summary.parentElement.insertBefore(el, summary);
  else parent.appendChild(el);
}
