import { getCollection, type CollectionEntry } from 'astro:content';

export type Event = CollectionEntry<'events'>;

const DAY = 24 * 60 * 60 * 1000;

// An event counts as upcoming until the end of its day.
export function isUpcoming(event: Event, now = new Date()): boolean {
  return event.data.date.getTime() + DAY > now.getTime();
}

// Real events only; invented example events are left out.
export async function getEvents() {
  const all = await getCollection('events', (e) => !e.data.example);
  const upcoming = all
    .filter((e) => isUpcoming(e))
    .sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
  const past = all
    .filter((e) => !isUpcoming(e))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return { upcoming, past };
}

export type Demo = Event['data']['demos'][number];

export interface GalleryDemo {
  id: string; // e.g. "2026-12-3": event id and position in its file
  demo: Demo;
  event: Event;
  upcoming: boolean;
  example: boolean; // invented demo, shown as "More to come"
}

// All demos of all real events for the front-page gallery: demos with a screenshot first, then
// those drawn as mockups; within each group newest event first, then in the order of the event
// file. The first demo of each example event comes last.
export async function getDemos(): Promise<GalleryDemo[]> {
  const all = (await getCollection('events')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
  const real = all
    .filter((event) => !event.data.example)
    .flatMap((event) =>
      event.data.demos.map((demo, i) => ({
        id: `${event.id}-${i + 1}`,
        demo,
        event,
        upcoming: isUpcoming(event),
        example: false,
      })),
    )
    .sort((a, b) => Number(!a.demo.image) - Number(!b.demo.image));
  const examples = all
    .filter((event) => event.data.example && event.data.demos.length > 0)
    .map((event) => ({
      id: `${event.id}-1`,
      demo: event.data.demos[0],
      event,
      upcoming: false,
      example: true,
    }));
  return [...real, ...examples];
}

// Dates in event files have no time, so they are read as UTC midnight.
export function formatDate(date: Date, style: 'long' | 'short' = 'long'): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'UTC',
    weekday: style === 'long' ? 'long' : undefined,
    day: 'numeric',
    month: style === 'long' ? 'long' : 'short',
    year: 'numeric',
  }).format(date);
}
