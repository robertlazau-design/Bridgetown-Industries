(function () {
  var root = document.documentElement;
  var params = new URLSearchParams(location.search);

  // Waiting-on-Daniel switches: ?pricing=off and/or ?promise=off in the link, or the mockup bar.
  var state = {
    pricing: params.get('pricing') === 'off' ? 'off' : 'on',
    promise: params.get('promise') === 'off' ? 'off' : 'on'
  };
  var swPricing = document.getElementById('sw-pricing');
  var swPromise = document.getElementById('sw-promise');
  function apply() {
    root.setAttribute('data-pricing', state.pricing);
    root.setAttribute('data-promise', state.promise);
    if (swPricing) swPricing.checked = state.pricing === 'on';
    if (swPromise) swPromise.checked = state.promise === 'on';
  }
  function remember() {
    var url = new URL(location.href);
    ['pricing', 'promise'].forEach(function (k) {
      if (state[k] === 'off') url.searchParams.set(k, 'off'); else url.searchParams.delete(k);
    });
    history.replaceState(null, '', url);
  }
  apply();
  if (swPricing) swPricing.addEventListener('change', function (e) { state.pricing = e.target.checked ? 'on' : 'off'; apply(); remember(); });
  if (swPromise) swPromise.addEventListener('change', function (e) { state.promise = e.target.checked ? 'on' : 'off'; apply(); remember(); });

  var bar = document.getElementById('review-bar');
  var barToggle = document.getElementById('rb-toggle');
  function setBar(open) { bar.setAttribute('data-open', open ? 'true' : 'false'); barToggle.setAttribute('aria-expanded', open ? 'true' : 'false'); }
  if (bar && barToggle) {
    if (params.get('bar') === 'off') bar.hidden = true;
    setBar(false);
    barToggle.addEventListener('click', function () { setBar(bar.getAttribute('data-open') !== 'true'); });
  }

  // Open or closed right now, in shop time (Pacific).
  try {
    var parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    var day = parts.find(function (x) { return x.type === 'weekday'; }).value;
    var hour = parseInt(parts.find(function (x) { return x.type === 'hour'; }).value, 10);
    var weekday = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].indexOf(day) !== -1;
    var label, open = false;
    if (weekday && hour >= 8 && hour < 18) { open = true; label = 'Open now until 6 PM'; }
    else if (weekday && hour < 8) { label = 'Opens today at 8 AM'; }
    else if (day === 'Sat') { label = 'Saturdays by appointment. Call to book.'; }
    else if (day === 'Fri' || day === 'Sun') { label = 'Closed now. Opens Monday at 8 AM.'; }
    else { label = 'Closed now. Opens tomorrow at 8 AM.'; }
    document.querySelectorAll('[data-status]').forEach(function (el) { el.textContent = label; });
    document.querySelectorAll('[data-status-dot]').forEach(function (el) { el.classList.toggle('closed', !open); });
  } catch (e) { /* keep the static hours */ }

  // Header shadow once the page scrolls.
  var header = document.querySelector('.site-header');
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 8); }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Phone menu.
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuBtn.querySelector('use').setAttribute('href', open ? '/icons.svg#close' : '/icons.svg#menu');
  }
  menuBtn.addEventListener('click', function () { setMenu(!nav.classList.contains('open')); });
  nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); } });

  // Fade cards in as they scroll into view.
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + 'ms'; io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  // Mockup forms: never send anything.
  ['callback-form', 'quote-form'].forEach(function (id) {
    var f = document.getElementById(id);
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = f.querySelector('.form-note');
      if (note) note.hidden = false;
    });
  });

  // Map: Leaflet + OpenStreetMap, loaded only when the map gets close to the screen.
  var mapEl = document.getElementById('map');
  var SHOP = [45.53794, -122.42019]; // Google plus code GHQH+5W Wood Village
  function loadMap() {
    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = '/vendor/leaflet/leaflet.css';
    document.head.appendChild(css);
    var s = document.createElement('script');
    s.src = '/vendor/leaflet/leaflet.js';
    s.onload = function () {
      var L = window.L;
      var map = L.map(mapEl, { center: SHOP, zoom: 14, scrollWheelZoom: false, zoomControl: true, attributionControl: true });
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);
      var pin = L.divIcon({ className: 'bt-pin', iconSize: null, html: '' });
      L.marker(SHOP, { icon: pin, title: 'Bridgetown Industries', alt: 'Bridgetown Industries' }).addTo(map)
        .bindTooltip('Bridgetown Industries<span>Suite C · Wood Village</span>', { permanent: true, direction: 'top', offset: [0, -24], className: 'bt-tip' });
      mapEl.classList.add('ready');
    };
    document.body.appendChild(s);
  }
  if (mapEl) {
    if ('IntersectionObserver' in window) {
      var mo = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) { mo.disconnect(); loadMap(); }
      }, { rootMargin: '400px 0px' });
      mo.observe(mapEl);
    } else {
      loadMap();
    }
  }
})();
