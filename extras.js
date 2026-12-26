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
    '.scene{transition:opacity .4s ease,translate .4s ease,scale .4s ease}.scene.leave{opacity:0;translate:0 -24px;scale:1.06}' +
    '@keyframes arrive{from{opacity:0;transform:translateY(18px)}}' +
    '.arrive{animation:arrive .6s ease backwards!important}' +
    '.top-btn{font:500 13px "Plus Jakarta Sans",sans-serif;padding:9px 16px}' +
    'button:not(.scene),.action-btn{color:#fff!important;border:1px solid rgba(255,255,255,.3)!important;border-radius:999px!important;background:linear-gradient(160deg,rgba(255,255,255,.26),rgba(255,255,255,.04) 45%,rgba(255,255,255,.14))!important;-webkit-backdrop-filter:blur(10px) saturate(180%);backdrop-filter:blur(10px) saturate(180%);box-shadow:inset 0 1px 1px rgba(255,255,255,.6),inset 0 -6px 12px rgba(255,255,255,.06),0 6px 18px rgba(0,0,0,.25);transition:transform .15s}' +
    'button:not(.scene):active{transform:scale(.96)}' +
    '.tag-pill.active{background:#fff!important;color:#12121c!important}' +
    '.preview-close,.stub button{background:#12121c!important}' +
    '.scene{display:block;position:relative;width:100%;max-width:320px;aspect-ratio:10/7;margin:130px auto 40px;padding:0;border:0;background:none;cursor:pointer;perspective:900px;animation:float 3.5s ease-in-out infinite}' +
    '.scene>*{position:absolute;display:block}' +
    '.back{inset:0;background:#d9c6a8;border-radius:8px;box-shadow:0 24px 40px rgba(0,0,0,.55)}' +
    '.letter{left:6%;right:6%;top:6%;bottom:6%;background:#fffaf2;color:#3a1230;border-radius:8px;padding:18px;font:400 22px Fraunces,serif;z-index:1;transition:transform .65s .2s cubic-bezier(.3,1.2,.5,1)}' +
    '.pocket{inset:0;z-index:2;border-radius:8px;background:linear-gradient(#f7ecd9,#ecdcc0);clip-path:polygon(0 0,50% 58%,100% 0,100% 100%,0 100%)}' +
    '.flap{left:0;right:0;top:0;height:62%;z-index:3;background:linear-gradient(#e6d3b2,#f3e5cc);clip-path:polygon(0 0,100% 0,54% 96%,50% 100%,46% 96%);transform-origin:top;transition:transform .4s ease,z-index 0s .2s}' +
    '.seal{z-index:4;width:70px;height:70px;left:calc(50% - 35px);top:calc(62% - 39px);border-radius:47% 53% 50% 50%/52% 47% 53% 48%;background:radial-gradient(circle at 35% 30%,#ff6b7d,#b3143a 55%,#7d0a26);box-shadow:0 5px 10px rgba(0,0,0,.4),inset 0 0 0 7px #a80f34,inset 2px 3px 8px 8px rgba(0,0,0,.25);font:30px/68px Fraunces,serif;color:#ffd0d6;text-align:center;transition:opacity .2s,transform .2s}' +
    '.to{z-index:2;left:0;right:0;bottom:7%;text-align:center;color:#6b3a4d;font:italic 400 24px Fraunces,serif}' +
    '.scene.open{animation:none}.open .flap{transform:rotateX(180deg);z-index:0}.open .seal{opacity:0;transform:scale(1.5) rotate(20deg)}.open .letter{transform:translateY(-60%)}' +
    '@keyframes float{50%{transform:translateY(-9px) rotate(-1.5deg)}}' +
    '.heart{position:fixed;bottom:-30px;z-index:2000;font-size:24px;pointer-events:none;animation:rise 2.2s ease-in forwards}' +
    '@keyframes rise{to{transform:translateY(-105vh) rotate(40deg);opacity:0}}' +
    '@media (prefers-reduced-motion:reduce){.scene{animation:none}.heart{display:none}}' +
    '@keyframes flipin{from{opacity:0;transform:perspective(900px) rotateY(-80deg)}}' +
    '.venue-card{animation:flipin .6s ease backwards}.venue-card:nth-child(2){animation-delay:.3s}.venue-card:nth-child(3){animation-delay:.6s}.venue-card:nth-child(4){animation-delay:.9s}' +
    '.stub{margin:16px 0;padding:18px;border-radius:14px;background:#f3ead9;color:#222;text-align:center;border-top:6px solid}' +
    '.stub h3{font:400 24px "Playfair Display",serif}.stub p{margin:6px 0;font-size:14px}.stub hr{border:0;border-top:2px dashed #999;margin:12px 0}' +
    '.stub button{padding:11px 20px;border:0;border-radius:50px;background:#12121c;color:#fff;cursor:pointer;font:inherit}' +
    '@media (prefers-reduced-motion:reduce){.venue-card{animation:none}.scene *{transition:none}}';
  // Dashboard and admin are light pages: keep their own button colors, add only the shape and shine
  if (/^\/(dashboard|admin)/.test(location.pathname)) {
    s.textContent = 'button{border-radius:999px!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.5),0 4px 12px rgba(0,0,0,.12)}';
  }
  document.head.appendChild(s);
})();

function showEnvelope(box, name) {
  var content = Array.from(box.children);
  content.forEach(function (c) { c.style.display = 'none'; });
  var who = String(name || 'you');
  who = who.charAt(0).toUpperCase() + who.slice(1);
  var b = document.createElement('button');
  b.type = 'button';
  b.className = 'scene';
  b.innerHTML = '<span class="back"></span><span class="letter">So, are you free?</span><span class="pocket"></span><span class="to"></span><span class="flap"></span><span class="seal">♥</span>';
  b.querySelector('.to').textContent = 'for ' + who;
  b.setAttribute('aria-label', 'Open your invitation, ' + who);
  box.appendChild(b);
  b.onclick = function () {
    b.disabled = true;
    b.classList.add('open');
    for (var i = 0; i < 16; i++) {
      var h = document.createElement('span');
      h.className = 'heart';
      h.textContent = ['💗', '✨', '💌'][i % 3];
      h.style.left = Math.random() * 95 + 'vw';
      h.style.animationDelay = Math.random() + 's';
      document.body.appendChild(h);
      setTimeout(h.remove.bind(h), 3300);
    }
    setTimeout(function () { b.classList.add('leave'); }, 850);
    setTimeout(function () {
      b.remove();
      content.forEach(function (c, i) {
        c.style.display = '';
        c.classList.add('arrive');
        c.style.setProperty('animation-delay', i * 0.08 + 's', 'important');
      });
    }, 1250);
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
