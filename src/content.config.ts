import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per event in src/content/events/.
// The file name (e.g. 2026-12.md) is the event's id; the events page can be linked as /events/#2026-12
// A missing or misspelled field stops the build with an error message.

const demo = z.object({
  field: z.string(), // e.g. "Biology"
  speakers: z.string(), // e.g. "Dr. A and Dr. B", written as on Luma
  affiliation: z.string().optional(), // e.g. "D-MAVT, ETHZ"
  title: z.string().optional(), // leave out while "to be announced"
  kind: z.enum(['stage', 'table']).default('stage'),
  repo: z.url().optional(), // link to code and data; leave out if none
  // Screenshot for the gallery, 4:3, in public/demos/, e.g. "/demos/2026-11-zerweck/preview.jpg".
  // Without it the gallery draws a mockup.
  image: z.string().startsWith('/demos/').optional(),
  // The demo itself, to click through: a page in public/demos/ or a full URL.
  page: z.string().optional(),
  note: z.string().optional(),
});

const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    number: z.number().int().optional(), // 1 for the first event, 2 for the second, ...
    date: z.coerce.date(), // YYYY-MM-DD
    start: z.string().regex(/^\d{2}:\d{2}$/), // "18:00"
    end: z.string().regex(/^\d{2}:\d{2}$/),
    city: z.string().default('Zürich'),
    venue: z.string().optional(),
    luma: z.url(),
    demos: z.array(demo).default([]),
    todo: z.string().optional(), // shown as a visible warning on the site until removed
    // Invented event: not on the events page. The front-page gallery shows its first demo
    // last, marked "More to come", to fill the room until there are more real demos.
    example: z.boolean().default(false),
  }),
});

export const collections = { events };
