import { getCollection } from 'astro:content';

/** Published Lab Notes, newest first. Drafts never reach the site. */
export async function publishedNotes() {
  const notes = await getCollection('lab-notes', ({ data }) => !data.draft);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export const longDate = (d: Date) => d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
