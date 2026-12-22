// Monthly market notes live in src/content/market-notes/YYYY-MM.md.
// Add a new file each month; the newest one becomes the feature on /insights automatically.
export interface NoteFrontmatter {
  title: string;        // headline for the month
  month: string;        // e.g. "December 2026"
  summary: string;      // one or two sentences for the Insights card
  published: string;    // ISO date, e.g. "2026-12-22"
  dataAsOf: string;     // date the figures were taken, e.g. "19 December 2026"
}
type NoteModule = { frontmatter: NoteFrontmatter; Content: any; file: string };

const modules = import.meta.glob<NoteModule>('../content/market-notes/*.md', { eager: true });

export const notes = Object.entries(modules)
  .map(([path, mod]) => ({
    slug: path.split('/').pop()!.replace(/\.md$/, ''),
    ...mod.frontmatter,
    Content: mod.Content,
  }))
  .sort((a, b) => b.slug.localeCompare(a.slug));

export const latestNote = notes[0];
