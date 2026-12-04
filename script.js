(function () {
  var root = document.documentElement;

  // Waiting-on-Daniel switches: ?pricing=off and/or ?promise=off in the link, or the mockup bar.
  var params = new URLSearchParams(location.search);
  var state = {
    pricing: params.get('pricing') === 'off' ? 'off' : 'on',
    promise: params.get('promise') === 'off' ? 'off' : 'on'
  };
  function apply() {
    root.setAttribute('data-pricing', state.pricing);
    root.setAttribute('data-promise', state.promise);
    var p = document.getElementById('sw-pricing');
    var q = document.getElementById('sw-promise');
    if (p) p.checked = state.pricing === 'on';
    if (q) q.checked = state.promise === 'on';
  }
  function remember() {
    var url = new URL(location.href);
    ['pricing', 'promise'].forEach(function (k) {
      if (state[k] === 'off') url.searchParams.set(k, 'off'); else url.searchParams.delete(k);
    });
    history.replaceState(null, '', url);
  }
  apply();
  document.getElementById('sw-pricing').addEventListener('change', function (e) { state.pricing = e.target.checked ? 'on' : 'off'; apply(); remember(); });
  document.getElementById('sw-promise').addEventListener('change', function (e) { state.promise = e.target.checked ? 'on' : 'off'; apply(); remember(); });
  var bar = document.getElementById('review-bar');
  var barToggle = document.getElementById('rb-toggle');
  function setBar(open) { bar.setAttribute('data-open', open ? 'true' : 'false'); barToggle.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  if (params.get('bar') === 'off') bar.hidden = true;
  setBar(!window.matchMedia('(max-width: 640px)').matches);
  barToggle.addEventListener('click', function () { setBar(bar.getAttribute('data-open') !== 'true'); });

  // Open / closed, in shop time (Pacific).
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var day = parts.find(function (x) { return x.type === 'weekday'; }).value;
    var hour = parseInt(parts.find(function (x) { return x.type === 'hour'; }).value, 10);
    var weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) !== -1;
    var label, open = false;
    if (weekday && hour >= 8 && hour < 18) { open = true; label = 'Open now · till 6 PM'; }
    else if (weekday && hour < 8) { label = 'Opens today at 8 AM'; }
    else if (day === 'Sat') { label = 'Saturday: by appointment'; }
    else if (day === 'Fri' || day === 'Sun') { label = 'Closed now · opens Monday 8 AM'; }
    else { label = 'Closed now · opens 8 AM'; }
    document.querySelectorAll('[data-status]').forEach(function (el) { el.textContent = label; });
    document.querySelectorAll('[data-status-dot]').forEach(function (el) { el.classList.toggle('closed', !open); });
  } catch (e) { /* keep the static hours */ }

  // What we fix: each tab swaps the photo and the job list.
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.tab'));
  var shots = Array.prototype.slice.call(document.querySelectorAll('.fix-stage > img'));
  function select(i, focus) {
    tabs.forEach(function (t, j) {
      var on = i === j;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      document.getElementById('jobs-' + j).hidden = !on;
    });
    shots.forEach(function (s) { s.classList.toggle('on', s.getAttribute('data-shot') === String(i)); });
    if (focus) tabs[i].focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i, false); });
    t.addEventListener('keydown', function (e) {
      var k = e.key, n = tabs.length;
      if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); select((i + 1) % n, true); }
      if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); select((i - 1 + n) % n, true); }
      if (k === 'Home') { e.preventDefault(); select(0, true); }
      if (k === 'End') { e.preventDefault(); select(n - 1, true); }
    });
  });

  // Mockup form: never sends anything.
  document.getElementById('quote-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var note = document.getElementById('form-note');
    note.hidden = false;
  });
})();
