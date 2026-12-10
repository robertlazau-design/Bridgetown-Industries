(function () {
  var doc = document.documentElement;
  var qs = new URLSearchParams(location.search);

  // Switches for things Daniel hasn't approved yet: ?pricing=off, ?promise=off, ?bar=off.
  var flags = { pricing: qs.get('pricing') === 'off' ? 'off' : 'on', promise: qs.get('promise') === 'off' ? 'off' : 'on' };
  var boxes = { pricing: document.getElementById('sw-pricing'), promise: document.getElementById('sw-promise') };
  function paint() {
    Object.keys(flags).forEach(function (k) {
      doc.setAttribute('data-' + k, flags[k]);
      if (boxes[k]) boxes[k].checked = flags[k] === 'on';
    });
  }
  function syncUrl() {
    var u = new URL(location.href);
    Object.keys(flags).forEach(function (k) { if (flags[k] === 'off') u.searchParams.set(k, 'off'); else u.searchParams.delete(k); });
    history.replaceState(null, '', u);
  }
  paint();
  Object.keys(boxes).forEach(function (k) {
    if (!boxes[k]) return;
    boxes[k].addEventListener('change', function () { flags[k] = boxes[k].checked ? 'on' : 'off'; paint(); syncUrl(); });
  });
  var bar = document.getElementById('review-bar');
  var barBtn = document.getElementById('rb-toggle');
  if (bar && barBtn) {
    if (qs.get('bar') === 'off') bar.hidden = true;
    barBtn.addEventListener('click', function () {
      var open = bar.getAttribute('data-open') !== 'true';
      bar.setAttribute('data-open', open ? 'true' : 'false');
      barBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Open or closed right now, on Pacific time.
  try {
    var now = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var day = now.filter(function (p) { return p.type === 'weekday'; })[0].value;
    var hr = parseInt(now.filter(function (p) { return p.type === 'hour'; })[0].value, 10);
    var weekday = 'Mon Tue Wed Thu Fri'.indexOf(day) !== -1;
    var open = weekday && hr >= 8 && hr < 18;
    var text;
    if (open) text = 'Open now until 6 PM';
    else if (weekday && hr < 8) text = 'Opens at 8 AM today';
    else if (day === 'Sat') text = 'Saturday: by appointment';
    else if (day === 'Fri' || day === 'Sun') text = 'Closed. Opens Monday at 8 AM';
    else text = 'Closed. Opens at 8 AM';
    document.querySelectorAll('[data-status]').forEach(function (el) { el.textContent = text; });
    document.querySelectorAll('[data-status-dot]').forEach(function (el) { el.classList.toggle('closed', !open); });
  } catch (e) { /* static hours stay */ }

  // The logo's gear-and-wrench mark cranks like a wrench: once after the page loads, again on hover or focus.
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.logo').forEach(function (logo, n) {
    var mark = logo.querySelector('.logo-mark');
    if (!mark || still) return;
    function turn(cls) {
      if (mark.classList.contains('turn') || mark.classList.contains('turn-in')) return;
      mark.classList.add(cls);
    }
    mark.addEventListener('animationend', function () { mark.classList.remove('turn', 'turn-in'); });
    logo.addEventListener('mouseenter', function () { turn('turn'); });
    logo.addEventListener('focus', function () { turn('turn'); });
    if (n === 0) turn('turn-in');
  });

  // Phone menu.
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    burger.querySelector('use').setAttribute('href', open ? '/icons.svg#close' : '/icons.svg#menu');
  }
  burger.addEventListener('click', function () { setMenu(!menu.classList.contains('open')); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });

  // Fade sections in as they come up.
  var items = document.querySelectorAll('.job, .track-step, .review-quote, .shop-photo, .road-list li');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var seen = new IntersectionObserver(function (list) {
      list.forEach(function (it) { if (it.isIntersecting) { it.target.classList.add('in'); seen.unobserve(it.target); } });
    }, { rootMargin: '0px 0px -10% 0px' });
    items.forEach(function (el, i) {
      el.classList.add('rv');
      if (el.matches('.track-step, .road-list li')) el.style.transitionDelay = (Array.prototype.indexOf.call(el.parentNode.children, el) * 80) + 'ms';
      seen.observe(el);
    });
  }

  // Quote form: show the location field only for road calls. Never sends anything (mockup).
  var form = document.getElementById('quote-form');
  if (form) {
    function where() { var r = form.querySelector('input[name="where"]:checked'); form.setAttribute('data-where', r ? r.value : 'shop'); }
    form.addEventListener('change', function (e) { if (e.target.name === 'where') where(); });
    where();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      form.querySelector('.form-note').hidden = false;
    });
  }
})();
