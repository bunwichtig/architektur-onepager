/*
 * Verwaltung im Testmodus (nur Musterseite): Projekte hochladen und Anfragen ansehen.
 * Alles bleibt im Browser. Fotos werden immer neu gespeichert, damit Metadaten
 * wie der GPS-Standort verschwinden.
 */
(function () {
  var V2 = window.V2, esc = V2.esc;
  var I = JSON.parse(document.getElementById('admin-i18n').textContent);

  // ---------- Reiter (mit Pfeiltasten bedienbar) ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (tab.id === 'tab-inbox') renderInbox();
  }
  tabs.forEach(function (t, n) {
    t.addEventListener('click', function () { select(t); });
    t.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!d) return;
      var next = tabs[(n + d + tabs.length) % tabs.length];
      select(next); next.focus();
    });
  });

  function download(name, text) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }

  // ---------- Projekt hochladen ----------
  var form = document.getElementById('upload-form');
  var files = document.getElementById('u-img');
  var preview = document.getElementById('u-preview');
  var out = document.getElementById('upload-result');
  form.elements.year.value = new Date().getFullYear();

  files.addEventListener('change', function () {
    preview.innerHTML = '';
    Array.prototype.forEach.call(files.files, function (f) {
      var img = document.createElement('img');
      img.src = URL.createObjectURL(f); img.alt = f.name;
      preview.appendChild(img);
    });
  });

  function reencode(file) {
    return createImageBitmap(file, { imageOrientation: 'from-image' }).then(function (bmp) {
      var s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
      var c = document.createElement('canvas');
      c.width = Math.round(bmp.width * s); c.height = Math.round(bmp.height * s);
      c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
      return new Promise(function (r) { c.toBlob(function (b) { r(b); }, 'image/jpeg', 0.85); });
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;
    var f = form.elements;
    Promise.all(Array.prototype.map.call(files.files, reencode)).then(function (blobs) {
      return V2.Store.put({
        id: 'local-' + Date.now(), created: Date.now(), category: f.category.value,
        title: f.title.value.trim(), title_en: f.title_en.value.trim(),
        location: f.location.value.trim(), year: f.year.value,
        summary: f.summary.value.trim(), summary_en: f.summary_en.value.trim(),
        body: f.body.value.trim(), body_en: f.body_en.value.trim(),
        imageBlobs: blobs.filter(Boolean)
      });
    }).then(function () {
      form.reset(); form.elements.year.value = new Date().getFullYear(); preview.innerHTML = '';
      out.className = 'notice'; out.textContent = I.saved; out.hidden = false;
      renderLocal();
    }).catch(function (err) {
      out.className = 'notice warn'; out.textContent = I.failed + ': ' + err.message; out.hidden = false;
    });
  });

  var listBox = document.getElementById('local-list');
  function renderLocal() {
    V2.Store.all().then(function (items) {
      if (!items.length) { listBox.innerHTML = '<p class="card muted">' + esc(I.none) + '</p>'; return; }
      listBox.innerHTML = '<table><tbody>' + items.map(function (p) {
        var src = p.imageBlobs && p.imageBlobs[0] ? URL.createObjectURL(p.imageBlobs[0]) : '';
        return '<tr><td class="thumb">' + (src ? '<img src="' + src + '" alt="">' : '') + '</td><td><strong>' + esc(p.title) +
          '</strong><br><span class="muted">' + esc(p.location) + ' · ' + esc(p.year) + ' · ' + (p.imageBlobs || []).length + ' ' + esc(I.images) +
          '</span><br><a href="' + I.preview + '?id=' + encodeURIComponent(p.id) + '">' + esc(I.view) + '</a> · ' +
          '<button type="button" class="link" data-del="' + esc(p.id) + '">' + esc(I.delete) + '</button></td></tr>';
      }).join('') + '</tbody></table>';
    });
  }
  listBox.addEventListener('click', function (e) {
    var b = e.target.closest('[data-del]');
    if (b && confirm(I.confirmDelete)) V2.Store.remove(b.dataset.del).then(renderLocal);
  });
  renderLocal();

  // ---------- Anfragen ----------
  var inbox = document.getElementById('inbox');
  function fmt(d) { try { return new Date(d).toLocaleString(document.documentElement.lang); } catch (e) { return d; } }
  function renderInbox() {
    var l = V2.Inbox.all();
    if (!l.length) { inbox.innerHTML = '<p class="card muted">' + esc(I.noInbox) + '</p>'; return; }
    inbox.innerHTML = '<div class="table-wrap"><table><thead><tr>' + I.cols.map(function (c) { return '<th scope="col">' + esc(c) + '</th>'; }).join('') +
      '</tr></thead><tbody>' + l.map(function (r) {
        return '<tr><td>' + esc(fmt(r.datum)) + '</td><td>' + esc(r.name) + '</td><td>' + esc(r.email) + '<br>' + esc(r.telefon) +
          '</td><td>' + esc(r.thema) + '<br><span class="muted">' + esc(r.ort) + '</span></td><td class="pre">' + esc(r.nachricht) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
  }
  document.getElementById('inbox-download').addEventListener('click', function () {
    var text = V2.Inbox.all().map(function (r) {
      return [I.cols[0] + ': ' + fmt(r.datum), 'Name: ' + r.name, 'E-Mail: ' + r.email, 'Telefon: ' + (r.telefon || ''),
        'Ort: ' + (r.ort || ''), I.cols[3] + ': ' + r.thema, I.cols[4] + ':\n' + r.nachricht].join('\n');
    }).join('\n\n----------------------------------------\n\n');
    download('anfragen-' + new Date().toISOString().slice(0, 10) + '.txt', text || '-');
  });
  document.getElementById('inbox-clear').addEventListener('click', function () {
    if (confirm(I.confirmClear)) { V2.Inbox.clear(); renderInbox(); }
  });
})();
