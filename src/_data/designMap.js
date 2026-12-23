// Kurzform der Designs für das Umschalt-Skript im <head>: { id: [hero, projects] }
import fs from 'node:fs';
const designs = JSON.parse(fs.readFileSync(new URL('./designs.json', import.meta.url), 'utf8'));
export default Object.fromEntries(designs.map((d) => [d.id, [d.hero, d.projects]]));
