(function () {
  var doc = document.documentElement;
  var qs = new URLSearchParams(location.search);

  // Daniel hasn't said yes to posting his labor rate yet: ?pricing=off hides it.
  if (qs.get('pricing') === 'off') doc.setAttribute('data-pricing', 'off');

  // Open or closed right now, on Pacific time.
  try {
    var now = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (t) { return now.filter(function (p) { return p.type === t; })[0].value; };
    var day = get('weekday'), hr = parseInt(get('hour'), 10);
    var weekday = 'Mon Tue Wed Thu Fri'.indexOf(day) !== -1;
    var open = weekday && hr >= 8 && hr < 18, text;
    if (open) text = 'Open now until 6 PM';
    else if (weekday && hr < 8) text = 'Opens at 8 AM today';
    else if (day === 'Sat') text = 'Saturday: by appointment';
    else if (day === 'Fri' || day === 'Sun') text = 'Closed. Opens Monday at 8 AM';
    else text = 'Closed. Opens at 8 AM';
    document.querySelectorAll('[data-status]').forEach(function (el) { el.textContent = text; });
    document.querySelectorAll('[data-status-dot]').forEach(function (el) { el.classList.toggle('closed', !open); });
  } catch (e) { /* the static hours stay */ }

  // The rack. One wrench is off the wall at a time; its painted outline stays behind.
  var tools = Array.prototype.slice.call(document.querySelectorAll('.tool')).filter(function (t) { return t.querySelector('button.wrench'); });
  var rack = tools.length ? tools[0].parentNode : null;
  var phone = window.matchMedia('(max-width: 900px)');
  function take(tool, move) {
    tools.forEach(function (t) {
      var on = t === tool;
      t.classList.toggle('is-out', on);
      t.querySelector('.wrench').setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    if (!tool || !move) return;
    var target = phone.matches ? tool.querySelector('.wrench') : tool.querySelector('.job');
    var top = target.getBoundingClientRect().top;
    var head = document.querySelector('.top').offsetHeight;
    if (phone.matches ? Math.abs(top - head) > 90 : top > window.innerHeight * .55 || top < head) {
      var y = window.scrollY + top - (phone.matches ? head + 10 : Math.round(window.innerHeight * .4));
      window.scrollTo({ top: y });
    }
  }
  tools.forEach(function (t) {
    t.querySelector('.wrench').addEventListener('click', function () {
      rack.classList.add('settled');
      if (phone.matches && t.classList.contains('is-out')) { take(null); return; }
      take(t, true);
    });
  });
  if (rack) setTimeout(function () { rack.classList.add('settled'); }, 1600);
  function fromHash(move) {
    var b = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (b && b.matches('button.wrench')) take(b.closest('.tool'), move);
  }
  window.addEventListener('hashchange', function () { fromHash(true); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]'); if (!a) return;
    var b = document.getElementById(a.getAttribute('href').slice(1));
    if (b && b.classList.contains('wrench')) { e.preventDefault(); history.replaceState(null, '', a.getAttribute('href')); take(b.closest('.tool'), true); }
  });
  if (rack) { if (phone.matches) take(null); fromHash(true); }

  function follow(el) {
    // The wrench you pick travels to the next page (browsers without view transitions just load it).
    document.querySelectorAll('.wrench').forEach(function (w) { w.style.viewTransitionName = 'none'; });
    if (el) el.style.viewTransitionName = 'picked';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-w], a.wrench'); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    follow(a.classList.contains('wrench') ? a : a.closest('.tool').querySelector('.wrench'));
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) document.querySelectorAll('.wrench').forEach(function (w) { w.style.viewTransitionName = ''; }); });

  // Phone menu: closes on a link or Escape.
  var menu = document.querySelector('.menu');
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) menu.open = false; });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); } });

  var pick = document.getElementById('job-pick');
  var form = document.getElementById('quote-form');
  function where() { var r = form.querySelector('input[name="where"]:checked'); form.setAttribute('data-where', r ? r.value : 'shop'); }
  // "Free estimate" carries the wrench over to the form.
  document.querySelectorAll('[data-job]').forEach(function (a) {
    a.addEventListener('click', function () {
      pick.value = a.getAttribute('data-job');
      if (pick.value === 'Road calls') { form.querySelector('input[value="road"]').checked = true; where(); }
    });
  });
  if (form) {
    form.addEventListener('change', function (e) { if (e.target.name === 'where') where(); });
    where();
    // Never sends anything while this is a mockup.
    form.addEventListener('submit', function (e) { e.preventDefault(); form.querySelector('.form-note').hidden = false; });
  }

  // Tail lights come on and the mudflaps swing when you reach the end.
  var tail = document.querySelector('.tail');
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (l) { tail.classList.toggle('lit', l[0].isIntersecting); }, { threshold: .45 }).observe(tail);
  } else tail.classList.add('lit');
})();
