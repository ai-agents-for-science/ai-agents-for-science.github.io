import { getCollection, type CollectionEntry } from 'astro:content';

export type Event = CollectionEntry<'events'>;

const DAY = 24 * 60 * 60 * 1000;

// An event counts as upcoming until the end of its day.
export function isUpcoming(event: Event, now = new Date()): boolean {
  return event.data.date.getTime() + DAY > now.getTime();
}

export async function getEvents() {
  const all = await getCollection('events');
  const upcoming = all
    .filter((e) => isUpcoming(e))
    .sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
  const past = all
    .filter((e) => !isUpcoming(e))
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  return { upcoming, past };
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

// GitHub can hand out any repository as a ZIP of its default branch.
export function zipUrl(repo: string): string | undefined {
  const m = repo.match(/^https:\/\/github\.com\/[^/]+\/[^/]+?(?:\.git)?\/?$/);
  return m ? repo.replace(/(\.git)?\/?$/, '') + '/archive/HEAD.zip' : undefined;
}
