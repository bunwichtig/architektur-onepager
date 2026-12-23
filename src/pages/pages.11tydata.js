// Gemeinsame Daten aller Seiten: jede Vorlage wird für Deutsch und Englisch erzeugt.
// key bestimmt Adresse (routes.json) und Texte (t.js), tkey überschreibt den Textschlüssel.
export default {
  layout: 'layouts/base.njk',
  pagination: { data: 'langs', size: 1, alias: 'lang' },
  // demoOnly-Seiten (Designs, Verwaltung) gibt es nur, solange site.json "demo": true hat
  permalink: (d) => (d.demoOnly && !d.site.demo ? false : d.routes[d.key][d.lang]),
  eleventyComputed: {
    title: (d) => d.title || d.t[d.lang][d.tkey || d.key]?.title,
    description: (d) => d.description || d.t[d.lang][d.tkey || d.key]?.description
  }
};
