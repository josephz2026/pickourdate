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
    '.env-stage{position:fixed;inset:0;z-index:1500;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:48px 20px 0}' +
    '.scene{display:block;flex:none;position:relative;width:100%;max-width:330px;aspect-ratio:10/7;margin:0;padding:0;border:0;background:none;cursor:pointer;perspective:900px}' +
    '.scene>*{position:absolute;display:block}' +
    '.back{inset:0;background:#5e0f26;border-radius:10px;box-shadow:0 26px 40px rgba(0,0,0,.2)}' +
    '.letter{left:6%;right:6%;top:6%;bottom:6%;background:#12121c;border-radius:10px;z-index:1;transition:transform .4s cubic-bezier(.4,0,.2,1) .12s}' +
    '.pocket{inset:0;z-index:2;border-radius:10px;background:linear-gradient(#86203c,#741731);clip-path:polygon(0 0,50% 58%,100% 0,100% 100%,0 100%)}' +
    '.flap{left:0;right:0;top:0;height:62%;z-index:3;background:linear-gradient(#5e0f26,#86203c);clip-path:polygon(0 0,100% 0,54% 96%,50% 100%,46% 96%);transform-origin:top;transition:transform .28s,z-index 0s .14s}' +
    '.seal{z-index:4;width:70px;height:70px;left:calc(50% - 35px);top:calc(62% - 39px);border-radius:47% 53% 50% 50%/52% 47% 53% 48%;background:#c9a15a;box-shadow:0 5px 10px rgba(0,0,0,.3),inset 0 0 0 7px rgba(0,0,0,.12),inset 2px 3px 8px 8px rgba(0,0,0,.12);font:30px/70px Fraunces,serif;color:#fff;text-align:center;transition:opacity .2s;animation:beat 1.1s ease-in-out infinite}' +
    '.seal::before{content:"";position:absolute;inset:-4px;border-radius:50%;border:3px solid #c9a15a;animation:ring 1.1s ease-out infinite}' +
    '@keyframes beat{0%,100%{transform:scale(1)}15%{transform:scale(1.18)}30%{transform:scale(1)}45%{transform:scale(1.12)}}' +
    '@keyframes ring{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(1.7)}}' +
    '.to{z-index:2;left:0;right:0;bottom:8%;text-align:center;color:#fbe9e4;font:italic 400 24px Fraunces,serif}' +
    '.env-hint{margin-top:30px;color:#741731;font:600 15px "Plus Jakarta Sans",sans-serif}' +
    '.open .flap{transform:rotateX(180deg);z-index:0}.open .seal{opacity:0;animation:none}.open .seal::before{animation:none}.open .letter{transform:translateY(-70%)}' +
    '.env-page{position:fixed;left:0;top:0;z-index:1600;overflow:hidden;transform-origin:0 0;pointer-events:none}' +
    '.env-page *{animation:none!important;transition:none!important}' +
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

function showEnvelope(box, name) {
  var who = String(name || 'you');
  who = who.charAt(0).toUpperCase() + who.slice(1);
  var stage = document.createElement('div');
  stage.className = 'env-stage';
  stage.innerHTML = '<button type="button" class="scene"><span class="back"></span><span class="letter"></span><span class="pocket"></span><span class="to"></span><span class="flap"></span><span class="seal">♥</span></button><p class="env-hint">Tap the heart 👆</p>';
  var b = stage.querySelector('.scene'), hint = stage.querySelector('.env-hint');
  b.querySelector('.to').textContent = 'for ' + who;
  b.setAttribute('aria-label', 'Open your invitation, ' + who);
  document.body.appendChild(stage);
  var overflow = document.body.style.overflow;
  document.body.style.overflow = 'hidden';
  function finish(page) {
    stage.remove();
    if (page) page.remove();
    document.body.style.overflow = overflow;
  }
  b.onclick = function () {
    b.disabled = true;
    b.classList.add('open');
    hint.style.visibility = 'hidden';
    setTimeout(function () {
      // a copy of the real page grows out of the letter, then the real one takes its place
      var card = box.closest('.card') || box;
      var at = card.getBoundingClientRect(), from = b.querySelector('.letter').getBoundingClientRect();
      var page = document.createElement('div');
      page.className = 'env-page';
      var w = window.innerWidth, h = window.innerHeight, k = from.width / w;
      page.style.width = w + 'px';
      page.style.height = h + 'px';
      page.style.background = getComputedStyle(document.body).backgroundColor;
      var copy = card.cloneNode(true);
      copy.style.cssText += ';position:absolute;margin:0;box-sizing:border-box;left:' + at.left + 'px;top:' + at.top + 'px;width:' + at.width + 'px;height:' + at.height + 'px';
      page.appendChild(copy);
      document.body.appendChild(page);
      if (!page.animate) return finish(page);
      page.animate([
        { transform: 'translate(' + from.left + 'px,' + from.top + 'px) scale(' + k + ')', clipPath: 'inset(0 0 ' + Math.max(0, h - from.height / k) + 'px 0 round ' + 10 / k + 'px)' },
        { transform: 'translate(0px,0px) scale(1)', clipPath: 'inset(0 0 0px 0 round 0px)' }
      ], { duration: 650, easing: 'cubic-bezier(.6,0,.2,1)', fill: 'both' }).onfinish = function () { finish(page); };
    }, 480);
  };
}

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
  parent.prepend(el);
}
