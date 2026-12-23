/*
 * Kleine Helfer für alle Seiten. Die Seiten funktionieren auch ohne JavaScript;
 * hier kommen nur Komfort und die Testfunktionen der Musterseite dazu.
 */
(function () {
  var body = document.body;
  var lang = body.dataset.lang || 'de';
  var isDemo = body.dataset.demo === 'true';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // ---------- Speicher der Musterseite (nur im Browser) ----------
  var Store = {
    open: function () {
      return new Promise(function (resolve, reject) {
        if (!('indexedDB' in window)) return reject(new Error('IndexedDB'));
        var r = indexedDB.open('v2-demo', 1);
        r.onupgradeneeded = function () { r.result.createObjectStore('projects', { keyPath: 'id' }); };
        r.onsuccess = function () { resolve(r.result); };
        r.onerror = function () { reject(r.error); };
      });
    },
    run: function (mode, fn) {
      return Store.open().then(function (db) {
        return new Promise(function (resolve, reject) {
          var tx = db.transaction('projects', mode), req = fn(tx.objectStore('projects'));
          tx.oncomplete = function () { resolve(req && req.result); };
          tx.onerror = function () { reject(tx.error); };
        });
      });
    },
    all: function () { return Store.run('readonly', function (s) { return s.getAll(); }).catch(function () { return []; }); },
    put: function (p) { return Store.run('readwrite', function (s) { return s.put(p); }); },
    remove: function (id) { return Store.run('readwrite', function (s) { return s.delete(id); }); }
  };
  var Inbox = {
    KEY: 'v2-anfragen',
    all: function () { try { return JSON.parse(localStorage.getItem(this.KEY)) || []; } catch (e) { return []; } },
    add: function (x) { var l = this.all(); l.unshift(x); try { localStorage.setItem(this.KEY, JSON.stringify(l)); } catch (e) {} },
    clear: function () { try { localStorage.removeItem(this.KEY); } catch (e) {} }
  };
  window.V2 = { Store: Store, Inbox: Inbox, esc: esc };

  // ---------- Menü ----------
  var btn = document.querySelector('.menu-btn'), nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open);
    });
  }

  // ---------- Google Maps erst nach Klick ----------
  document.querySelectorAll('[data-map]').forEach(function (box) {
    var b = box.querySelector('[data-map-load]');
    if (!b) return;
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.title = 'Google Maps';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.src = 'https://maps.google.com/maps?q=' + encodeURIComponent(box.dataset.map) + '&z=12&output=embed';
      box.replaceChildren(f);
    });
  });

  // ---------- Projekte filtern ----------
  var filters = document.getElementById('filters'), list = document.getElementById('project-list');
  if (filters && list) {
    filters.hidden = false;
    filters.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      filters.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      list.querySelectorAll('.project').forEach(function (c) {
        c.hidden = b.dataset.cat !== 'alle' && c.dataset.cat !== b.dataset.cat;
      });
    });
  }

  // ---------- Bildergalerie mit Großansicht ----------
  document.querySelectorAll('[data-gallery]').forEach(function (g) {
    var items = Array.prototype.slice.call(g.querySelectorAll('.gallery-item'));
    if (!items.length || !window.HTMLDialogElement) return;
    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.innerHTML = '<img alt=""><button class="btn close" type="button">' + esc(g.dataset.close) + '</button>';
    document.body.appendChild(dlg);
    var img = dlg.querySelector('img'), i = 0;
    function show(n) {
      i = (n + items.length) % items.length;
      img.src = items[i].href;
      img.alt = (items[i].querySelector('img') || {}).alt || '';
    }
    items.forEach(function (a, n) {
      a.addEventListener('click', function (e) { e.preventDefault(); show(n); dlg.showModal(); });
    });
    dlg.querySelector('.close').addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') show(i + 1);
      if (e.key === 'ArrowLeft') show(i - 1);
    });
  });

  // ---------- Kontaktformular ----------
  var form = document.getElementById('contact-form');
  if (form) {
    var out = document.getElementById('form-result');
    var endpoint = body.dataset.formEndpoint;
    var show = function (cls, text) { out.className = 'notice ' + cls; out.textContent = text; out.hidden = false; };
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.elements.website.value) return; // Spam-Falle
      if (!form.checkValidity()) {
        form.classList.add('validated');
        show('warn', form.dataset.invalid);
        var bad = form.querySelector(':invalid');
        if (bad) bad.focus();
        return;
      }
      var fd = new FormData(form);
      fd.delete('website');
      if (endpoint) {
        fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
          .then(function (r) { if (!r.ok) throw new Error(r.status); form.reset(); show('', form.dataset.ok); })
          .catch(function () { show('warn', form.dataset.fail + ' ' + body.dataset.email); });
        return;
      }
      var entry = Object.fromEntries(fd.entries());
      entry.datum = new Date().toISOString();
      Inbox.add(entry);
      form.reset();
      form.classList.remove('validated');
      show('warn', form.dataset.demo);
    });
    // Variante 2: E-Mail-Programm mit vorausgefüllter Nachricht
    document.getElementById('mail-variant').addEventListener('click', function () {
      var f = form.elements;
      var text = [f.nachricht.value, '', f.name.value, f.telefon.value, f.ort.value].filter(Boolean).join('\n');
      location.href = 'mailto:' + body.dataset.email + '?subject=' + encodeURIComponent(form.dataset.subject + ': ' + f.thema.value) +
        '&body=' + encodeURIComponent(text);
    });
  }

  if (!isDemo) return;

  // ---------- Musterseite: Testprojekte aus der Verwaltung einblenden ----------
  if (list) {
    var cats = JSON.parse(list.dataset.cats || '{}');
    Store.all().then(function (items) {
      items.sort(function (a, b) { return b.created - a.created; }).forEach(function (p) {
        var src = p.imageBlobs && p.imageBlobs[0] ? URL.createObjectURL(p.imageBlobs[0]) : '';
        var t = lang === 'en' && p.title_en ? p.title_en : p.title;
        var s = lang === 'en' && p.summary_en ? p.summary_en : p.summary;
        var a = document.createElement('a');
        a.className = 'project';
        a.href = list.dataset.preview + '?id=' + encodeURIComponent(p.id);
        a.dataset.cat = p.category;
        a.innerHTML = '<figure class="media"><img src="' + src + '" alt=""></figure><div class="body"><span class="meta">' +
          esc(cats[p.category]) + ' · ' + esc(p.location) + ' · ' + esc(p.year) + ' <span class="badge-local">' + esc(list.dataset.demoLabel) +
          '</span></span><h3>' + esc(t) + '</h3><p>' + esc(s) + '</p></div>';
        list.prepend(a);
      });
    });
  }

  var prev = document.getElementById('preview');
  if (prev) {
    var id = new URLSearchParams(location.search).get('id');
    var L = JSON.parse(prev.dataset.labels), C = JSON.parse(prev.dataset.cats);
    Store.all().then(function (items) {
      var p = items.filter(function (x) { return x.id === id; })[0];
      if (!p) { prev.innerHTML = '<p class="notice warn">' + esc(prev.dataset.none) + '</p><p><a href="' + prev.dataset.back + '">' + esc(L.back) + '</a></p>'; return; }
      var en = lang === 'en';
      var paras = function (t) { return esc(t || '').split(/\n\s*\n/).map(function (x) { return '<p>' + x + '</p>'; }).join(''); };
      prev.innerHTML = '<div class="detail-head"><div><span class="eyebrow">' + esc(C[p.category]) + ' · ' + esc(L.demo) + '</span><h1>' +
        esc(en && p.title_en ? p.title_en : p.title) + '</h1><p class="lead">' + esc(en && p.summary_en ? p.summary_en : p.summary) + '</p></div>' +
        '<dl class="facts"><div><dt>' + esc(L.location) + '</dt><dd>' + esc(p.location) + '</dd></div><div><dt>' + esc(L.year) + '</dt><dd>' +
        esc(p.year) + '</dd></div><div><dt>' + esc(L.type) + '</dt><dd>' + esc(C[p.category]) + '</dd></div></dl></div>' +
        '<div class="gallery">' + (p.imageBlobs || []).map(function (b) {
          return '<span class="gallery-item"><figure class="media"><img src="' + URL.createObjectURL(b) + '" alt=""></figure></span>';
        }).join('') + '</div><div class="prose">' + paras(en && p.body_en ? p.body_en : p.body) + '</div>' +
        '<nav class="pager"><a href="' + prev.dataset.back + '">← ' + esc(L.back) + '</a></nav>';
    });
  }

  // ---------- Musterseite: Designauswahl ----------
  var variants = document.querySelector('.variants');
  if (variants) {
    var mark = function () {
      var cur = document.documentElement.dataset.design;
      variants.querySelectorAll('.variant').forEach(function (v) {
        var on = v.dataset.id === cur;
        v.classList.toggle('chosen', on);
        var b = v.querySelector('[data-pick]');
        b.setAttribute('aria-pressed', String(on));
      });
    };
    variants.addEventListener('click', function (e) {
      var b = e.target.closest('[data-pick]');
      if (!b) return;
      var v = b.dataset.pick, h = document.documentElement;
      try { localStorage.setItem('v2-design', v); } catch (err) {}
      // Anordnung aus dem Vorschau-Frame übernehmen, damit die Seite selbst sofort umschaltet
      var frame = b.closest('.variant').querySelector('iframe');
      try {
        var fh = frame.contentDocument.documentElement;
        h.dataset.hero = fh.dataset.hero; h.dataset.projects = fh.dataset.projects;
      } catch (err) {}
      h.dataset.design = v;
      mark();
    });
    mark();
    var fit = function () {
      variants.querySelectorAll('.frame').forEach(function (f) {
        f.querySelector('iframe').style.transform = 'scale(' + f.clientWidth / 1280 + ')';
      });
    };
    fit();
    window.addEventListener('resize', fit);
  }
})();
