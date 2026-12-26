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
    '.env{display:block;width:100%;max-width:300px;aspect-ratio:3/2;margin:32px auto;position:relative;background:#f3ead9;border:0;border-radius:10px;cursor:pointer;perspective:800px;color:#222;font:italic 24px "Playfair Display",serif}' +
    '.env i{position:absolute;inset:0 0 40% 0;background:#e4d6bb;clip-path:polygon(0 0,100% 0,50% 100%);transform-origin:top;transition:transform .7s}' +
    '.env b{position:absolute;left:50%;top:60%;width:34px;height:34px;margin:-17px;border-radius:50%;transition:opacity .2s}' +
    '.env span{position:absolute;left:0;right:0;bottom:12%}.env.open i{transform:rotateX(180deg)}.env.open b{opacity:0}' +
    '@keyframes flipin{from{opacity:0;transform:perspective(900px) rotateY(-80deg)}}' +
    '.venue-card{animation:flipin .6s ease backwards}.venue-card:nth-child(2){animation-delay:.3s}.venue-card:nth-child(3){animation-delay:.6s}.venue-card:nth-child(4){animation-delay:.9s}' +
    '.stub{margin:16px 0;padding:18px;border-radius:14px;background:#f3ead9;color:#222;text-align:center;border-top:6px solid}' +
    '.stub h3{font:400 24px "Playfair Display",serif}.stub p{margin:6px 0;font-size:14px}.stub hr{border:0;border-top:2px dashed #999;margin:12px 0}' +
    '.stub button{padding:11px 20px;border:0;border-radius:50px;background:#12121c;color:#fff;cursor:pointer;font:inherit}' +
    '@media (prefers-reduced-motion:reduce){.venue-card{animation:none}.env i{transition:none}}';
  document.head.appendChild(s);
})();

function showEnvelope(box, name, vibe) {
  var content = Array.from(box.children);
  content.forEach(function (c) { c.style.display = 'none'; });
  var b = document.createElement('button');
  b.className = 'env';
  b.innerHTML = '<i></i><b></b><span></span>';
  b.querySelector('b').style.background = vibeColor(vibe);
  b.querySelector('span').textContent = 'For ' + name;
  b.setAttribute('aria-label', 'Open your invitation, ' + name);
  box.appendChild(b);
  b.onclick = function () {
    b.classList.add('open');
    setTimeout(function () { b.remove(); content.forEach(function (c) { c.style.display = ''; }); }, 900);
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
