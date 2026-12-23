// Eleventy-Konfiguration (Version 2)
// Quelle: src/ · Ausgabe: das Repository selbst (GitHub Pages liefert main/root aus).
// Vor jedem Build werden die Dateien des letzten Builds entfernt (.build-manifest.json),
// damit gelöschte Seiten nicht liegen bleiben. v1/ und alles außerhalb bleibt unberührt.
import fs from 'node:fs';
import path from 'node:path';
import { HtmlBasePlugin } from '@11ty/eleventy';
import Image from '@11ty/eleventy-img';
import markdownIt from 'markdown-it';

const site = JSON.parse(fs.readFileSync('src/_data/site.json', 'utf8'));
const credits = JSON.parse(fs.readFileSync('src/_data/credits.json', 'utf8'));
const md = markdownIt({ html: false, typographer: true });
const MANIFEST = '.build-manifest.json';

function cleanPreviousBuild() {
  if (!fs.existsSync(MANIFEST)) return;
  for (const f of JSON.parse(fs.readFileSync(MANIFEST, 'utf8'))) {
    // Bilder bleiben liegen: eleventy-img überspringt vorhandene Dateien, das spart Zeit.
    if (!f || f.startsWith('src/') || f.startsWith('v1/') || f.startsWith('img/') || f.includes('..')) continue;
    fs.rmSync(f, { force: true });
  }
}

// Responsive Bilder: AVIF, WebP und JPEG in drei Breiten, ohne Metadaten.
// src ist ein Pfad wie "/assets/img/fotos/x.jpg" (so speichert ihn auch das CMS).
// Synchron (statsSync), damit es in Nunjucks-Schleifen und Includes funktioniert;
// die Dateien selbst erzeugt eleventy-img im Hintergrund.
const IMG_OPTS = {
  widths: [480, 960, 1600],
  formats: ['avif', 'webp', 'jpeg'],
  outputDir: 'img',
  urlPath: '/img/',
  sharpJpegOptions: { quality: 78, mozjpeg: true },
  sharpWebpOptions: { quality: 76 },
  sharpAvifOptions: { quality: 55 }
};
function imageMeta(src) {
  const file = path.join('src', String(src).replace(/^\/+/, ''));
  Image(file, IMG_OPTS);
  return Image.statsSync(file, IMG_OPTS);
}
function picture(src, alt = '', sizes = '100vw', loading = 'lazy') {
  return Image.generateHTML(imageMeta(src), {
    alt, sizes, loading, decoding: 'async',
    ...(loading === 'eager' ? { fetchpriority: 'high' } : {})
  });
}

const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export default function (eleventyConfig) {
  cleanPreviousBuild();
  const written = new Set();

  eleventyConfig.addPlugin(HtmlBasePlugin);
  eleventyConfig.setLibrary('md', md);

  eleventyConfig.addPassthroughCopy({ 'src/assets/fonts': 'assets/fonts' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/js': 'assets/js' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/css': 'assets/css' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/favicon.svg': 'assets/img/favicon.svg' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/portrait.svg': 'assets/img/portrait.svg' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/fotos': 'assets/img/fotos' });
  eleventyConfig.addPassthroughCopy({ 'src/assets/img/uploads': 'assets/img/uploads' });
  eleventyConfig.addPassthroughCopy({ 'src/admin/index.html': 'admin/index.html' });
  eleventyConfig.addPassthroughCopy({ 'src/.nojekyll': '.nojekyll' });

  // Bild mit Bildnachweis als <figure>. links=false innerhalb von Links (z. B. Projektkarten).
  eleventyConfig.addShortcode('figure', function (src, alt, sizes, opts = {}) {
    const lang = this.ctx?.lang || 'de';
    const key = String(src).replace(/^\/?assets\/img\//, '');
    const c = credits[key];
    const html = picture(src, alt || c?.alt || '', sizes, opts.eager ? 'eager' : 'lazy');
    let cap = '';
    if (c) {
      const a = (href, text) => (opts.links !== false && href ? `<a href="${esc(href)}" rel="noopener" target="_blank">${esc(text)}</a>` : esc(text));
      cap = `<figcaption class="credit">${lang === 'en' ? 'Photo' : 'Foto'}: ${a(c.source, c.author)} · ${a(c.licenseUrl, c.license)}</figcaption>`;
    }
    return `<figure class="media${opts.cls ? ' ' + opts.cls : ''}">${html}${cap}</figure>`;
  });

  // Nur die Bild-URL (z. B. für Lightbox oder og:image)
  // Absolute URL der JPEG-Fassung (für og:image)
  eleventyConfig.addShortcode('imgAbs', function (src, width = 1600) {
    const meta = imageMeta(src);
    const j = meta.jpeg.find((m) => m.width >= width) || meta.jpeg.at(-1);
    return site.url + site.pathPrefix.replace(/\/$/, '') + j.url;
  });

  eleventyConfig.addFilter('md', (s) => md.render(String(s || '')));
  eleventyConfig.addFilter('json', (v) => JSON.stringify(v));
  eleventyConfig.addFilter('absUrl', (p) => site.url + site.pathPrefix.replace(/\/$/, '') + p);
  eleventyConfig.addFilter('creditFor', (src) => credits[String(src).replace(/^\/?assets\/img\//, '')]);

  // Projekte, sortiert nach "order"
  eleventyConfig.addCollection('projects', (api) =>
    api.getFilteredByGlob('src/projekte/*.md').sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99)));

  // Jede Projektseite einmal pro Sprache
  eleventyConfig.addCollection('projectPages', (api) => {
    const list = api.getFilteredByGlob('src/projekte/*.md').sort((a, b) => (a.data.order ?? 99) - (b.data.order ?? 99));
    return ['de', 'en'].flatMap((lang) => list.map((p, i) => ({
      p, lang, slug: p.fileSlug,
      prev: list[(i - 1 + list.length) % list.length], next: list[(i + 1) % list.length]
    })));
  });

  eleventyConfig.on('eleventy.after', ({ results }) => {
    for (const r of results) if (r.outputPath) written.add(path.relative('.', r.outputPath));
    // auch erzeugte Bilder und kopierte Dateien merken
    const walk = (dir) => fs.existsSync(dir) && fs.readdirSync(dir, { withFileTypes: true }).forEach((e) => {
      const p = path.join(dir, e.name);
      e.isDirectory() ? walk(p) : written.add(p);
    });
    ['img', 'assets', 'admin'].forEach(walk);
    written.add('.nojekyll');
    fs.writeFileSync(MANIFEST, JSON.stringify([...written].sort(), null, 1));
  });

  return {
    dir: { input: 'src', output: '.', includes: '_includes', data: '_data' },
    pathPrefix: site.pathPrefix,
    templateFormats: ['njk', 'md', '11ty.js'],
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: false
  };
}
