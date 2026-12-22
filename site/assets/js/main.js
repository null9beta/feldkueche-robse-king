/* Feldküche Robse King – Startseite: Menü, Öffnungsstatus, Karte, Wochenkarte, Statistik */
(function () {
  'use strict';

  // Burger-Menü
  var burger = document.querySelector('.burger');
  var mnav = document.getElementById('mnav');
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = mnav.hasAttribute('hidden');
      if (open) mnav.removeAttribute('hidden'); else mnav.setAttribute('hidden', '');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { mnav.setAttribute('hidden', ''); burger.setAttribute('aria-expanded', 'false'); }
    });
  }

  // Öffnungsstatus (Mo–Fr 7–14 Uhr)
  var now = new Date(), wd = now.getDay(), h = now.getHours();

  // Winterpause: bis zum Datum in data-bis an #wk-pause (erster Öffnungstag) statt Wochenkarte
  var pauseEl = document.getElementById('wk-pause');
  var pause = !!pauseEl && now < new Date(pauseEl.dataset.bis + 'T00:00:00');
  var todayIdx = wd >= 1 && wd <= 5 ? wd - 1 : -1;
  var status = document.querySelector('.status');
  if (status && !pause && todayIdx >= 0 && h >= 7 && h < 14) {
    status.classList.add('open');
    status.querySelector('.long').textContent = 'Jetzt geöffnet · bis 14 Uhr';
    status.querySelector('.short').textContent = 'Jetzt geöffnet · bis 14 Uhr';
  }

  if (pause) {
    pauseEl.hidden = false;
    document.getElementById('wochenkarte').classList.add('is-pause');
    var bar = document.getElementById('pause-bar'); if (bar) bar.hidden = false;
    if (status) { status.querySelector('.long').textContent = 'Winterpause · ab 4. Januar wieder da'; status.querySelector('.short').textContent = 'Ab 4.1. wieder da'; }
    var hb = document.querySelector('.hero-btns a.primary'); if (hb) hb.textContent = 'Infos zur Winterpause';
    // Bestell-Bon: Stempel, Nummer ohne Anruf-Link, Hinweis ab wann wieder
    document.querySelectorAll('.bon .paperbon').forEach(function (b) {
      b.querySelector('.tag').textContent = 'ab 4. Januar';
      b.querySelector('.t2').textContent = 'Gerade machen wir Winterpause. Ab Montag, 4. Januar könnt ihr wieder anrufen und vorbestellen.';
      var a = b.querySelector('a[href^="tel:"]');
      if (a) { var sp = document.createElement('span'); sp.className = 'tel-off'; sp.textContent = a.textContent; a.replaceWith(sp); }
      var z = document.createElement('span'); z.className = 'zu'; z.setAttribute('aria-hidden', 'true');
      z.innerHTML = '<b>Winterpause</b><small>bis 3. Januar</small>';
      b.parentNode.appendChild(z);
    });
    // Schnee: leise rieselnde Flocken im Hero und in der Winterpause-Sektion
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var small = window.innerWidth < 600;
      [[document.querySelector('.hero'), small ? 22 : 45], [document.getElementById('wochenkarte'), small ? 18 : 35]].forEach(function (x) {
        var host = x[0]; if (!host) return;
        var box = document.createElement('div'); box.className = 'snow'; box.setAttribute('aria-hidden', 'true');
        var fall = host.offsetHeight + 24;
        for (var i = 0; i < x[1]; i++) {
          var f = document.createElement('i'), size = 2 + Math.random() * 4, dur = 9 + Math.random() * 10;
          f.style.cssText = 'left:' + (Math.random() * 100) + '%;width:' + size + 'px;height:' + size + 'px;opacity:' + (0.35 + Math.random() * 0.5).toFixed(2) +
            ';filter:blur(' + (size < 3.5 ? 0 : 1) + 'px);--sway:' + Math.round(Math.random() * 60 - 30) + 'px;--fall:' + fall + 'px;animation-duration:' + dur.toFixed(1) + 's;animation-delay:-' + (Math.random() * dur).toFixed(1) + 's';
          box.appendChild(f);
        }
        host.insertBefore(box, host.querySelector('.wrap'));
      });
    }
  }

  // Karten-Umschalter
  var mapImg = document.getElementById('map-img');
  var maps = {
    nah: { src: 'assets/karte-nah.svg', alt: 'Lageplan: Feldküche Robse King an der Berliner Chaussee 18a zwischen Kremmen und Amalienfelde, westlich der Straße' },
    weit: { src: 'assets/karte-weit.svg', alt: 'Übersichtskarte: Kremmen mit Anfahrt über A 24, B 273 und L 170; die Feldküche liegt an der Berliner Chaussee zwischen Kremmen und Schwante' }
  };
  document.querySelectorAll('.seg button').forEach(function (b) {
    b.addEventListener('click', function () {
      var m = maps[b.dataset.map];
      mapImg.src = m.src; mapImg.alt = m.alt;
      document.querySelectorAll('.seg button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    });
  });

  // Wochenkarte: lädt data/wochen/JJJJ-kwNN.json
  // Ab Freitag 14 Uhr und am Wochenende gilt die Folgewoche als aktuell.
  var DAY = 864e5;
  function monday(d) { var m = new Date(d.getFullYear(), d.getMonth(), d.getDate()); m.setDate(m.getDate() - ((m.getDay() + 6) % 7)); return m; }
  function isoWeek(d) {
    var t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    t.setUTCDate(t.getUTCDate() + 4 - (t.getUTCDay() || 7));
    var y = t.getUTCFullYear();
    return { year: y, week: Math.ceil(((t - Date.UTC(y, 0, 1)) / DAY + 1) / 7) };
  }
  function weekFile(d) { var w = isoWeek(d); return 'data/wochen/' + w.year + '-kw' + (w.week < 10 ? '0' : '') + w.week + '.json'; }
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function load(d) {
    return fetch(weekFile(d), { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function euro(n) { return Number(n).toFixed(2).replace('.', ','); }
  function al(a) { return esc((a || []).join(', ')); }
  function ddmm(iso) { var p = String(iso).split('-'); return p.length === 3 ? p[2] + '.' + p[1] + '.' : esc(iso); }
  function zusatz(z) {
    if (!z) return '';
    var name = z.name + (z.allergene && z.allergene.length ? ' (' + z.allergene.join(', ') + ')' : '');
    return '<div class="row" style="margin-top:4px"><span class="addon">' + esc(name) + '</span><span class="p">' + euro(z.preis) + ' €</span></div>';
  }
  function dayCard(t, isToday) {
    var hp = t.haupt, s = '';
    s += '<li class="day' + (isToday ? ' today' : '') + '"><div class="day-top"><h3>' + esc(t.tag) + '</h3>' + (isToday ? '<span class="today-badge">Heute</span>' : '') + '</div>';
    s += '<p class="date">' + ddmm(t.datum) + '</p><div class="body">';
    if (hp.label) s += '<p class="lbl" style="margin-bottom:2px">' + esc(hp.label) + '</p>';
    s += '<p class="main-name">' + esc(hp.name) + '</p><div class="row" style="margin-top:8px"><span class="al" title="Allergene &amp; Zusatzstoffe">' + al(hp.allergene) + '</span><span class="p-main">' + euro(hp.preis) + ' €</span></div>';
    (t.extra || []).forEach(function (x) {
      s += '<div class="div"></div><div><p class="lbl">' + esc(x.label || 'Highlight') + '</p><p class="x-name">' + esc(x.name) + '</p>';
      s += '<div class="row" style="margin-top:6px"><span class="al">' + al(x.allergene) + '</span><span class="p">' + euro(x.preis) + ' €</span></div>' + zusatz(x.zusatz) + '</div>';
    });
    s += '</div>';
    if (t.alternative) {
      var a = t.alternative;
      s += '<div class="div" style="margin:18px 0"></div><div class="alt"><span class="v" aria-hidden="true">V</span><div style="flex:1;display:flex;flex-direction:column">';
      s += '<p class="typ">' + esc(a.typ) + '</p><p class="a-name">' + esc(a.name) + '</p>';
      s += '<div class="row" style="margin-top:6px"><span class="al">' + al(a.allergene) + '</span><span class="p">' + euro(a.preis) + ' €</span></div>' + zusatz(a.zusatz) + '</div></div>';
    }
    return s + '</li>';
  }
  var thisMon = monday(now);
  var target = (wd === 5 && h >= 14) || wd === 6 || wd === 0 ? addDays(thisMon, 7) : thisMon;
  var list = document.getElementById('wk-days');
  function findCurrent(i) {
    return load(addDays(target, -7 * i)).then(function (w) { return w || (i < 4 ? findCurrent(i + 1) : null); });
  }
  if (list && !pause) findCurrent(0).then(function (cur) {
    var empty = document.getElementById('wk-empty');
    if (!cur) { list.innerHTML = ''; empty.hidden = false; return; }
    var curMon = new Date(cur.montag + 'T00:00:00');
    var isThisWeek = curMon.getTime() === thisMon.getTime();
    document.getElementById('wk-range').textContent = 'Wochenkarte · KW ' + cur.kw + ' · ' + cur.woche;
    var pdf = document.getElementById('wk-pdf');
    pdf.href = cur.pdf; pdf.setAttribute('data-umami-event-kw', 'KW ' + cur.kw); pdf.hidden = false;
    list.innerHTML = cur.tage.map(function (t, i) { return dayCard(t, isThisWeek && i === todayIdx); }).join('');
    load(addDays(curMon, 7)).then(function (nx) {
      if (!nx) return;
      var b = document.getElementById('wk-next');
      b.href = nx.pdf; b.setAttribute('data-umami-event-kw', 'KW ' + nx.kw);
      b.querySelector('.lbl-next').textContent = 'Nächste Woche (KW ' + nx.kw + ')';
      b.hidden = false;
    });
  });

  // Umami: einmal pro Seitenaufruf melden, wenn eine Sektion die Bildschirmmitte erreicht
  if ('IntersectionObserver' in window) {
    var names = { wochenkarte: 'Wochenkarte', speisekarte: 'Speisekarte', 'ueber-uns': 'Über uns', galerie: 'Galerie', catering: 'Catering & Treuekarte', anfahrt: 'Anfahrt', kontakt: 'Kontakt & Social Media' };
    var queue = [];
    var send = function (n) { if (window.umami && window.umami.track) window.umami.track('Sektion: ' + n); else queue.push(n); };
    var timer = setInterval(function () {
      if (window.umami && window.umami.track) { queue.splice(0).forEach(function (n) { window.umami.track('Sektion: ' + n); }); clearInterval(timer); }
    }, 1000);
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { send(names[e.target.id]); obs.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -50% 0px' });
    Object.keys(names).forEach(function (id) { var el = document.getElementById(id); if (el) obs.observe(el); });
  }
})();
