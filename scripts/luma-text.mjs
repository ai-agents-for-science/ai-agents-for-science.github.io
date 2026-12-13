// Prints the description of an event, ready to paste into Luma.
// Usage:  npm run luma 2026-12
//
// It takes the text of src/content/events/<id>.md and puts the list of demos
// (from the top of that file) where the line <!-- demos --> stands, so the
// demos only ever need to be typed once.

import { readFileSync } from 'node:fs';
import { parse } from 'yaml';

const id = process.argv[2];
if (!id) {
  console.error('Which event? Example: npm run luma 2026-12');
  process.exit(1);
}

const file = new URL(`../src/content/events/${id}.md`, import.meta.url);
let text;
try {
  text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
} catch {
  console.error(`No event file found at src/content/events/${id}.md`);
  process.exit(1);
}

const match = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
if (!match) {
  console.error('The event file has no --- block at the top.');
  process.exit(1);
}
const data = parse(match[1]);
const body = match[2].trim();

const line = (d) =>
  `- ${d.field}: ${d.speakers}${d.affiliation ? ` (${d.affiliation})` : ''}, ${d.title ?? 'title to be announced'}` +
  (d.note ? ` (${d.note})` : '');

const demos = data.demos ?? [];
const stage = demos.filter((d) => (d.kind ?? 'stage') === 'stage');
const tables = demos.filter((d) => d.kind === 'table');

const blocks = [];
if (stage.length) blocks.push(['## Confirmed Demos', '', ...stage.map(line)].join('\n'));
if (tables.length) blocks.push(['## Demo Tables', '', ...tables.map(line)].join('\n'));

console.log(body.replace('<!-- demos -->', blocks.join('\n\n')));
