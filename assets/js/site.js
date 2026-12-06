/* Stacyjka – strona www. Bez zewnętrznych bibliotek, bez cookies i analityki.
   Wygląd (styl, kolor, tryb) zapisuje się tylko w localStorage przeglądarki. */
(function () {
  'use strict';

const PAL = {
  classic: [['Żółty','F5C518'],['Pomarańczowy','FF7A2F'],['Czerwony','E2383E'],['Fioletowy','8B5CF6'],['Niebieski','3B6CFF'],['Zielony','23A86E'],['Szary','80868F']],
  glass: [['Szałwia','86A183','3E5A44',['B9CDB3','8FA98A','DDE6D5']],['Mgła','8A9EB3','3B4D60',['C3D0DD','93A9BF','E1E7ED']],['Piasek','BBA584','65553C',['E4D5BC','C8B08C','F0E8DA']],['Oliwka','9A9B6A','4D4F2E',['D2D3AE','ABAD7E','E9E9D6']],['Glina','BC8D78','6B4434',['E7CEC1','CFA38E','F2E6DF']],['Wrzos','A88EA2','584354',['DCCAD7','BDA2B6','EEE4EB']],['Grafit','858A8F','33373B',['D3D5D8','A8ACB1','E9EAEC']]],
  genz: [['Elektryk','3D3BFF','FFE01A'],['Mięta','2EE6A8','8B5CF6'],['Koral','FF5A4E','FFE01A'],['Fiolet','8B5CF6','2EE6A8'],['Limonka','C6F432','3D3BFF'],['Róż','FF4FA3','C6F432'],['Słońce','FFB800','FF4FA3']]
};
const STYLE_INFO = {
  classic: { name: 'Klasyczny', blurb: 'Spokojny i czytelny, na co dzień.' },
  glass: { name: 'Glass', blurb: 'Szkło, rozmycie i stonowane kolory.' },
  genz: { name: 'Turbo', blurb: 'Duże litery i mocne kolory.' }
};
const ORDER = ['classic', 'glass', 'genz'];
const MODES = ['system', 'light', 'dark'];
const MODE_NAME = { system: 'Systemowy', light: 'Jasny', dark: 'Ciemny' };

function lum(h) { const v = parseInt(h, 16); return 0.2126 * ((v >> 16) & 255) / 255 + 0.7152 * ((v >> 8) & 255) / 255 + 0.0722 * (v & 255) / 255; }
function on(h) { return lum(h) > 0.55 ? '#141414' : '#FFFFFF'; }
function rgba(h, a) { const v = parseInt(h, 16); return 'rgba(' + ((v >> 16) & 255) + ',' + ((v >> 8) & 255) + ',' + (v & 255) + ',' + a + ')'; }

function tokens(style, idx, dark) {
  const p = PAL[style][idx] || PAL[style][0];
  const a = p[1];
  const base = { lt: dark ? '#FFFFFF' : '#111312', lm: dark ? '#111312' : '#FFFFFF' };
  let t;
  if (style === 'classic') {
    t = { bg: dark ? '#0E0E0F' : '#F4F4F2', surface: dark ? '#19191B' : '#FFFFFF', surface2: dark ? '#232326' : '#EEEEEB', line: dark ? '#2B2B2F' : '#E3E3DF', ink: dark ? '#F2F2EF' : '#141414', muted: dark ? '#A2A29D' : '#6A6A66', nav: dark ? 'rgba(37,37,42,.94)' : 'rgba(20,20,20,.94)', navOff: dark ? '#A3A39E' : '#B4B4AF', btn: dark ? '#F2F2EF' : '#141414', btnInk: dark ? '#141414' : '#FFFFFF', danger: dark ? '#F0555C' : '#C7262E', dangerSoft: dark ? '#3A1618' : '#FDE8E9', dangerInk: dark ? '#FF9EA3' : '#9B1C22', ok: dark ? '#3CC487' : '#1F9D63', okSoft: dark ? '#10301F' : '#E3F4EA', okInk: dark ? '#7FDDAE' : '#167A4A', accent: '#' + a, onAccent: on(a), accent2: '#' + a, onAccent2: on(a), accentSoft: rgba(a, 0.24), selBg: '#' + a, selFg: on(a), fh: "'Mozilla Headline','Plus Jakarta Sans',system-ui,sans-serif", ft: "'Plus Jakarta Sans',system-ui,sans-serif", hw: '500', tr: '-0.01em', hc: 'none', rl: '28px', rm: '22px', rs: '14px', isw: '1.75', blur: 'none', g1: 'transparent', g2: 'transparent', g3: 'transparent', gop: '0', sh: dark ? 'none' : '0 1px 2px rgba(0,0,0,.04), 0 10px 30px rgba(0,0,0,.05)' };
  } else if (style === 'glass') {
    const g = p[3];
    t = { bg: dark ? '#0D0F0E' : '#F2F3EF', surface: dark ? 'rgba(26,29,27,.72)' : 'rgba(255,255,255,.62)', surface2: dark ? 'rgba(255,255,255,.06)' : 'rgba(20,24,20,.05)', line: dark ? 'rgba(255,255,255,.09)' : 'rgba(20,24,20,.09)', ink: dark ? '#F1F3EF' : '#151816', muted: dark ? '#9EA49F' : '#5E645F', nav: dark ? 'rgba(30,33,31,.66)' : 'rgba(255,255,255,.62)', navOff: dark ? '#A4AAA5' : '#4F5550', btn: dark ? '#F1F3EF' : '#151816', btnInk: dark ? '#151816' : '#FFFFFF', danger: dark ? '#E0756D' : '#B4453E', dangerSoft: dark ? 'rgba(224,117,109,.14)' : 'rgba(180,69,62,.12)', dangerInk: dark ? '#F0A29C' : '#8F2F29', ok: dark ? '#7CC195' : '#4C8560', okSoft: dark ? 'rgba(124,193,149,.13)' : 'rgba(76,133,96,.13)', okInk: dark ? '#9AD6AE' : '#33664A', accent: '#' + a, onAccent: '#FFFFFF', accent2: '#' + p[2], onAccent2: '#FFFFFF', accentSoft: rgba(a, 0.22), selBg: dark ? '#F1F3EF' : '#151816', selFg: dark ? '#151816' : '#FFFFFF', fh: "'Geist',system-ui,sans-serif", ft: "'Geist',system-ui,sans-serif", hw: '500', tr: '-0.04em', hc: 'none', rl: '32px', rm: '26px', rs: '16px', isw: '1.4', blur: 'blur(22px) saturate(1.3)', g1: '#' + g[0], g2: '#' + g[1], g3: '#' + g[2], gop: dark ? '0.28' : '0.95', sh: dark ? 'none' : '0 10px 40px rgba(20,24,20,.06)' };
  } else {
    const b = p[2];
    t = { bg: dark ? '#0C0C0E' : '#F1EFEA', surface: dark ? '#17171B' : '#FFFFFF', surface2: dark ? '#222228' : '#E8E5DE', line: dark ? 'rgba(255,255,255,.09)' : 'rgba(0,0,0,.09)', ink: dark ? '#F4F4F0' : '#0C0C0E', muted: dark ? '#9C9CA6' : '#5F5E66', nav: dark ? 'rgba(23,23,27,.95)' : 'rgba(12,12,14,.95)', navOff: '#9A9AA4', btn: dark ? '#F4F4F0' : '#0C0C0E', btnInk: dark ? '#0C0C0E' : '#F4F4F0', danger: '#FF5A4E', dangerSoft: 'rgba(255,90,78,.16)', dangerInk: dark ? '#FF8F86' : '#C7262E', ok: '#2EE6A8', okSoft: 'rgba(46,230,168,.16)', okInk: dark ? '#2EE6A8' : '#0F7A56', accent: '#' + a, onAccent: on(a), accent2: '#' + b, onAccent2: on(b), accentSoft: rgba(a, 0.24), selBg: '#' + a, selFg: on(a), fh: "'Bricolage Grotesque',system-ui,sans-serif", ft: "'Onest',system-ui,sans-serif", hw: '700', tr: '-0.045em', hc: 'lowercase', rl: '36px', rm: '30px', rs: '18px', isw: '2.15', blur: 'none', g1: 'transparent', g2: 'transparent', g3: 'transparent', gop: '0', sh: 'none' };
  }
  const fx = effects(style, p, dark, t);
  return Object.assign(base, t, fx);
}
// Gradients and glows per style and mode: tints for cards, section glows, grid lines.
function effects(style, p, dark, t) {
  const a = p[1];
  if (style === 'classic') {
    return { t1: '#' + a, t2: '#F59E0B', t3: '#3B82F6', t4: '#E2383E', t5: '#8B5CF6', t6: '#23A86E',
      tintAmt: dark ? '20%' : '12%', tintAmt2: dark ? '10%' : '6%', lineAmt: dark ? '22%' : '14%', edgeAmt: dark ? '75%' : '0%', shAmt: dark ? '42%' : '26%',
      cardTop: dark ? '#0F0F11' : '#FFFFFF', cardBase: dark ? '#050506' : '#FFFFFF', hl: dark ? 'rgba(255,255,255,.07)' : 'rgba(255,255,255,.95)',
      gridc: dark ? 'rgba(255,255,255,.045)' : 'rgba(20,20,20,.045)', secGlow: rgba(a, dark ? 0.16 : 0.12),
      gtEnd: dark ? 'color-mix(in srgb, #F2F2EF 62%, #' + a + ')' : 'color-mix(in srgb, #141414 72%, #' + a + ')',
      ctaGlow: dark ? rgba(a, 0.5) : 'rgba(0,0,0,.35)', endAmt: dark ? '40%' : '28%', haloAmt: dark ? '42%' : '38%' };
  }
  if (style === 'glass') {
    const g = p[3];
    return { t1: '#' + a, t2: '#' + p[2], t3: '#' + g[1], t4: '#BC8D78', t5: '#8A9EB3', t6: '#86A183',
      tintAmt: dark ? '22%' : '20%', tintAmt2: dark ? '12%' : '10%', lineAmt: dark ? '20%' : '0%', edgeAmt: dark ? '60%' : '0%', shAmt: dark ? '38%' : '22%',
      cardTop: dark ? 'rgba(14,16,15,.82)' : 'rgba(255,255,255,.82)', cardBase: dark ? 'rgba(5,6,6,.88)' : 'rgba(255,255,255,.62)', hl: dark ? 'rgba(255,255,255,.09)' : 'rgba(255,255,255,1)',
      gridc: dark ? 'rgba(255,255,255,.04)' : 'rgba(20,24,20,.045)', secGlow: 'transparent',
      gtEnd: dark ? 'color-mix(in srgb, #F1F3EF 60%, #' + g[0] + ')' : 'color-mix(in srgb, #151816 70%, #' + p[2] + ')',
      ctaGlow: dark ? rgba(g[1], 0.45) : rgba(p[2], 0.45), endAmt: dark ? '30%' : '36%', haloAmt: dark ? '34%' : '45%' };
  }
  const b = p[2];
  return { t1: '#' + a, t2: '#' + b, t3: '#2EE6A8', t4: '#FF4FA3', t5: '#3D3BFF', t6: '#FFB800',
    tintAmt: dark ? '30%' : '22%', tintAmt2: dark ? '16%' : '12%', lineAmt: dark ? '35%' : '30%', edgeAmt: dark ? '90%' : '0%', shAmt: dark ? '55%' : '40%',
    cardTop: dark ? '#0F0F12' : '#FFFFFF', cardBase: dark ? '#050507' : '#FFFFFF', hl: dark ? 'rgba(255,255,255,.08)' : 'rgba(255,255,255,.9)',
    gridc: dark ? 'rgba(255,255,255,.06)' : 'rgba(12,12,14,.06)', secGlow: rgba(a, dark ? 0.22 : 0.16),
    gtEnd: dark ? 'color-mix(in srgb, #F4F4F0 45%, #' + a + ')' : 'color-mix(in srgb, #0C0C0E 70%, #' + a + ')',
    ctaGlow: rgba(a, dark ? 0.6 : 0.55), endAmt: dark ? '50%' : '40%', haloAmt: dark ? '50%' : '45%' };
}
function toVars(t) { return Object.keys(t).map(function (k) { return '--' + k + ': ' + t[k]; }).join('; ') + ';'; }



  var STORE = 'stacyjka-look';
  var saved = {};
  try { saved = JSON.parse(window.localStorage.getItem(STORE) || 'null') || {}; } catch (e) { saved = {}; }
  var state = {
    style: PAL[saved.style] ? saved.style : 'genz',
    pal: Object.assign({ classic: 0, glass: 0, genz: 4 }, saved.pal || {}),
    mode: MODES.indexOf(saved.mode) >= 0 ? saved.mode : 'system',
    paletteOpen: false
  };
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var app = document.getElementById('app');
  var lp = document.getElementById('lp');
  var bar = document.querySelector('.topbar');
  var menu = document.getElementById('menu');
  var openBtn = document.querySelector('[data-menu-open]');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function isDark() { return state.mode === 'dark' || (state.mode === 'system' && !!(mq && mq.matches)); }
  function save() {
    try { window.localStorage.setItem(STORE, JSON.stringify({ style: state.style, pal: state.pal, mode: state.mode })); } catch (e) {}
  }

  /* ---------- Wygląd ---------- */
  function apply() {
    var dark = isDark();
    var t = tokens(state.style, state.pal[state.style] || 0, dark);
    var vars = Object.assign({}, t, { pageInk: t.ink, pageBg: t.bg, pageLine: t.line, pageFt: t.ft });
    app.setAttribute('style', toVars(vars));
    lp.setAttribute('data-style', state.style);
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
    document.documentElement.style.background = t.bg;
    if (themeMeta) themeMeta.setAttribute('content', t.bg);

    Array.prototype.forEach.call(document.querySelectorAll('[data-showcase]'), function (el) {
      var k = el.getAttribute('data-showcase');
      var st = tokens(k, state.pal[k] || 0, dark);
      var sel = k === state.style;
      el.setAttribute('style', toVars(st) + ' --i: ' + (el.getAttribute('data-i') || 0) + ';');
      var ring = el.querySelector('.sc-ring');
      if (ring) ring.style.boxShadow = sel ? '0 0 0 3px ' + t.ink : '0 0 0 1px ' + t.line;
      var btn = el.querySelector('.sc-btn');
      if (btn) {
        btn.style.background = sel ? t.ink : 'transparent';
        btn.style.color = sel ? t.bg : t.ink;
        btn.textContent = sel ? 'Wybrany' : 'Wybierz ten styl';
        btn.setAttribute('aria-pressed', sel ? 'true' : 'false');
      }
    });

    Array.prototype.forEach.call(document.querySelectorAll('[data-pill]'), function (b) {
      var sel = b.getAttribute('data-pill') === state.style;
      b.setAttribute('aria-pressed', sel ? 'true' : 'false');
      b.style.background = sel ? 'var(--selBg)' : 'transparent';
      b.style.color = sel ? 'var(--selFg)' : 'var(--navOff)';
    });

    var sw = document.getElementById('swatches');
    if (sw) {
      sw.hidden = !state.paletteOpen;
      sw.innerHTML = '';
      var cur = state.pal[state.style] || 0;
      PAL[state.style].forEach(function (p, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'swatch';
        b.setAttribute('aria-label', p[0]);
        b.setAttribute('aria-pressed', i === cur ? 'true' : 'false');
        b.title = p[0];
        b.style.background = 'linear-gradient(135deg, #' + p[1] + ' 50%, #' + (p[2] && typeof p[2] === 'string' ? p[2] : p[1]) + ' 50%)';
        b.style.boxShadow = i === cur ? '0 0 0 2px rgba(0,0,0,.35), 0 0 0 4px #FFFFFF' : 'inset 0 0 0 1px rgba(255,255,255,.2)';
        b.addEventListener('click', function () { state.pal[state.style] = i; save(); apply(); });
        sw.appendChild(b);
      });
    }
    var palBtn = document.querySelector('[data-palette]');
    if (palBtn) {
      var pn = (PAL[state.style][state.pal[state.style] || 0] || PAL[state.style][0])[0];
      palBtn.setAttribute('aria-label', 'Kolor: ' + pn + '. Zmień kolor');
      palBtn.setAttribute('aria-expanded', state.paletteOpen ? 'true' : 'false');
    }
    var modeBtn = document.querySelector('[data-mode]');
    if (modeBtn) {
      var ml = 'Tryb: ' + MODE_NAME[state.mode] + '. Zmień tryb';
      modeBtn.setAttribute('aria-label', ml);
      modeBtn.title = ml;
      Array.prototype.forEach.call(modeBtn.querySelectorAll('[data-mode-icon]'), function (ic) {
        ic.style.display = ic.getAttribute('data-mode-icon') === state.mode ? '' : 'none';
      });
    }
  }

  function pickStyle(k) { state.style = k; state.paletteOpen = false; save(); apply(); }
  Array.prototype.forEach.call(document.querySelectorAll('[data-pill]'), function (b) {
    b.addEventListener('click', function () { pickStyle(b.getAttribute('data-pill')); });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-showcase] .sc-btn'), function (b) {
    b.addEventListener('click', function () { pickStyle(b.closest('[data-showcase]').getAttribute('data-showcase')); });
  });
  var palToggle = document.querySelector('[data-palette]');
  if (palToggle) palToggle.addEventListener('click', function () { state.paletteOpen = !state.paletteOpen; apply(); });
  var modeToggle = document.querySelector('[data-mode]');
  if (modeToggle) modeToggle.addEventListener('click', function () {
    state.mode = MODES[(MODES.indexOf(state.mode) + 1) % MODES.length]; save(); apply();
  });
  if (mq) {
    var onMq = function () { if (state.mode === 'system') apply(); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);
  }
  apply();

  /* ---------- Liczniki: liczą od zera (albo od data-from) w JS – działa też w Safari na iPhonie ---------- */
  function fmt(n, el) { return el && el.classList.contains('cnt') ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') : String(n); }
  document.documentElement.classList.add('js-count');
  Array.prototype.forEach.call(document.querySelectorAll('[data-count]'), function (el) {
    var to = +el.getAttribute('data-count'), from = +(el.getAttribute('data-from') || 0);
    el.textContent = fmt(reduce ? to : from, el);
  });
  function runCounts(card) {
    var i = parseFloat(card.style.getPropertyValue('--i')) || 0;
    Array.prototype.forEach.call(card.querySelectorAll('[data-count]'), function (el) {
      if (el.getAttribute('data-done')) return;
      el.setAttribute('data-done', '1');
      var to = +el.getAttribute('data-count'), from = +(el.getAttribute('data-from') || 0);
      if (reduce || to === from) { el.textContent = fmt(to, el); return; }
      var small = el.classList.contains('cnt');
      var delay = small ? 450 : i * 120 + 250, dur = small ? 1700 : 1800;
      setTimeout(function () {
        var t0 = null;
        var step = function (ts) {
          if (t0 === null) t0 = ts;
          var p = Math.min(1, (ts - t0) / dur), e = 1 - Math.pow(1 - p, 4);
          el.textContent = fmt(Math.round(from + (to - from) * e), el);
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }, delay);
    });
  }

  /* ---------- Sekcje pojawiają się po kolei ---------- */
  var rvEls = Array.prototype.slice.call(document.querySelectorAll('[data-rv]'));
  if (reduce || !('IntersectionObserver' in window)) {
    rvEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); if (en.target.classList.contains('fcard')) runCounts(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.01 });
    rvEls.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Nagłówek: chowa się przy przewijaniu w dół, wraca przy przewijaniu w górę ---------- */
  var lastY = window.scrollY || 0;
  window.addEventListener('scroll', function () {
    if (menu && !menu.hidden) return;
    var y = window.scrollY || 0;
    if (Math.abs(y - lastY) < 4) return;
    var up = y < lastY;
    lastY = y;
    if (!bar) return;
    bar.classList.toggle('pinned', y >= 90 && up);
    bar.classList.toggle('away', y >= 90 && !up);
  }, { passive: true });

  /* ---------- Przewijanie do sekcji ---------- */
  function toTop() {
    try { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
    if (bar) bar.classList.remove('away', 'pinned');
  }
  function goTo(id) {
    if (id === 'top') { toTop(); return; }
    var el = document.getElementById(id);
    if (!el) return;
    if (reduce || !lp.hasAttribute('data-travel')) {
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    el.classList.remove('in');
    el.classList.add('dest');
    lp.classList.add('travel');
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    var done = false;
    var finish = function () {
      if (done) return;
      done = true;
      lp.classList.remove('travel');
      el.classList.add('in');
      setTimeout(function () { el.classList.remove('dest'); }, 900);
    };
    window.addEventListener('scrollend', finish, { once: true });
    setTimeout(finish, 1000);
  }

  /* ---------- Menu na telefonie ---------- */
  var closeBtn = menu ? menu.querySelector('[data-menu-close]') : null;
  var menuTimer = null;
  function openMenu() {
    if (!menu) return;
    clearTimeout(menuTimer);
    menu.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { menu.classList.add('show'); if (closeBtn) closeBtn.focus(); });
    });
  }
  function closeMenu(then) {
    if (!menu || menu.hidden) { if (then) then(); return; }
    menu.classList.remove('show');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    menuTimer = setTimeout(function () {
      menu.hidden = true;
      document.documentElement.style.overflow = '';
      if (then) then(); else if (openBtn) openBtn.focus({ preventScroll: true });
    }, 300);
  }
  if (openBtn) openBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', function () { closeMenu(); });
  if (menu) menu.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMenu(); return; }
    if (e.key === 'Tab') {
      var f = menu.querySelectorAll('a[href], button');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', function () {
    if (menu && !menu.hidden && window.innerWidth >= 1000) closeMenu();
  });

  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('[data-go]') : null;
    if (!a) return;
    var id = a.getAttribute('data-go');
    if (id !== 'top' && !document.getElementById(id)) return;
    e.preventDefault();
    if (menu && !menu.hidden) closeMenu(function () { goTo(id); });
    else goTo(id);
  });

  /* ---------- Formularz zgłoszeń ---------- */
  var form = document.getElementById('report-form');
  if (form) {
    var endpoint = (form.getAttribute('data-endpoint') || '').trim();
    var errBox = form.querySelector('[data-err]');
    var errText = form.querySelector('[data-err-text]');
    var sendBtn = form.querySelector('button[type="submit"]');
    var fileField = form.querySelector('[data-file-field]');
    var fileInput = form.querySelector('input[type="file"]');
    var fileLabel = form.querySelector('[data-file-label]');
    var noFileHint = form.querySelector('[data-mail-hint]');
    var thanks = document.getElementById('report-thanks');
    var thanksText = document.getElementById('report-thanks-text');
    var again = document.getElementById('report-again');
    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    var allowFiles = !!endpoint && form.getAttribute('data-files') === 'true';
    if (!allowFiles) {
      if (fileField) fileField.hidden = true;
      if (fileInput) fileInput.disabled = true;
    }
    if (!endpoint && noFileHint) noFileHint.hidden = false;
    if (fileInput) fileInput.addEventListener('change', function () {
      var f = fileInput.files && fileInput.files[0];
      if (f && f.size > 5 * 1024 * 1024) { fileInput.value = ''; showErr('Zrzut ekranu jest za duży – maksymalnie 5 MB.'); f = null; }
      if (fileLabel) fileLabel.textContent = f ? f.name : 'Dodaj zdjęcie';
    });
    var showErr = function (msg) { errText.textContent = msg; errBox.hidden = false; };
    var hideErr = function () { errBox.hidden = true; };
    form.addEventListener('input', hideErr);

    var showThanks = function (msg) {
      form.hidden = true;
      thanksText.textContent = msg;
      thanks.hidden = false;
      var h = thanks.querySelector('h3');
      if (h) { h.setAttribute('tabindex', '-1'); h.focus(); }
    };
    if (again) again.addEventListener('click', function () {
      form.reset();
      if (fileLabel) fileLabel.textContent = 'Dodaj zdjęcie';
      thanks.hidden = true;
      form.hidden = false;
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      if ((fd.get('_gotcha') || '').toString().trim()) return;
      var desc = (fd.get('opis') || '').toString().trim();
      var email = (fd.get('email') || '').toString().trim();
      if (desc.length < 10) { showErr('Opisz problem w kilku słowach – co najmniej 10 znaków.'); form.querySelector('[name="opis"]').focus(); return; }
      if (email && !EMAIL.test(email)) { showErr('Ten adres e-mail wygląda na niepełny. Popraw go albo zostaw pole puste.'); form.querySelector('[name="email"]').focus(); return; }
      hideErr();
      var topic = (fd.get('temat') || 'Inne').toString();
      var replyMsg = email
        ? 'Odpiszemy na ' + email + ' w ciągu kilku dni roboczych. Reklamacje rozpatrujemy do 14 dni.'
        : 'Nie podałeś e-maila, więc nie odpiszemy – ale przeczytamy zgłoszenie i weźmiemy je pod uwagę.';

      if (endpoint) {
        fd.append('_subject', 'Stacyjka – ' + topic);
        sendBtn.disabled = true;
        var lbl = sendBtn.querySelector('[data-send-label]');
        var oldTxt = lbl.textContent;
        lbl.textContent = 'Wysyłanie…';
        fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); showThanks(replyMsg); })
          .catch(function () { showErr('Nie udało się wysłać zgłoszenia. Spróbuj za chwilę albo napisz na kontakt@stacyjka.eu.'); })
          .then(function () { sendBtn.disabled = false; lbl.textContent = oldTxt; });
        return;
      }

      // Bez skonfigurowanego serwera formularz otwiera gotowego maila.
      var lines = ['Temat: ' + topic, '', desc, ''];
      var car = (fd.get('auto') || '').toString().trim();
      var dev = (fd.get('urzadzenie') || '').toString().trim();
      if (car) lines.push('Auto: ' + car);
      if (dev) lines.push('iPhone i iOS: ' + dev);
      if (email) lines.push('E-mail do odpowiedzi: ' + email);
      window.location.href = 'mailto:kontakt@stacyjka.eu?subject=' + encodeURIComponent('Stacyjka – ' + topic) + '&body=' + encodeURIComponent(lines.join('\n'));
      showThanks('Otworzyliśmy Twój program pocztowy z gotową wiadomością – wystarczy ją wysłać. Zrzut ekranu możesz dołączyć jako załącznik.');
    });
  }
})();
