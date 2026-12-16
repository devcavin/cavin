import { type CollectionEntry, getCollection } from 'astro:content';

export type Project = CollectionEntry<'projects'>;
export type Experience = CollectionEntry<'experience'>;
export type Post = CollectionEntry<'writing'>;

export const statusLabel: Record<Project['data']['status'], string | null> = {
  stable: null,
  'in-progress': 'in progress',
  shelved: 'shelved',
  paused: 'live demo paused',
};

function assertUniqueOrder(projects: readonly Project[]): void {
  const seen = new Map<number, string>();
  for (const project of projects) {
    const clash = seen.get(project.data.order);
    if (clash) {
      throw new Error(
        `Projects "${clash}" and "${project.id}" share order ${project.data.order}; each needs its own.`,
      );
    }
    seen.set(project.data.order, project.id);
  }
}

/** Every project, in the order set by each file's `order` field. */
export async function getAllProjects(): Promise<Project[]> {
  const projects = await getCollection('projects');
  assertUniqueOrder(projects);
  return projects.sort((a, b) => a.data.order - b.data.order);
}

/** Projects shown under "Selected work" on the home page. */
export async function getFeaturedProjects(): Promise<Project[]> {
  return (await getAllProjects()).filter((project) => project.data.featured);
}

/** Projects with a published case study page. */
export async function getCaseStudies(): Promise<Project[]> {
  return (await getAllProjects()).filter((project) => project.data.caseStudy);
}

/** Work and community roles newest first (ongoing first), then education. */
export async function getExperience(): Promise<Experience[]> {
  const entries = await getCollection('experience');
  const group = (entry: Experience) => (entry.data.kind === 'education' ? 1 : 0);
  const endKey = (entry: Experience) => entry.data.end ?? '9999-12';
  return entries.sort(
    (a, b) =>
      group(a) - group(b) ||
      endKey(b).localeCompare(endKey(a)) ||
      b.data.start.localeCompare(a.data.start),
  );
}

/** Only posts that have been published somewhere and have a link. */
export async function getPublishedWriting(): Promise<Post[]> {
  const posts = await getCollection('writing', (post) => post.data.url !== undefined);
  return posts.sort((a, b) => (b.data.published ?? '').localeCompare(a.data.published ?? ''));
}

/** "2025 — 2026", "2024", or "2026 — present". */
export function formatYears(start: string, end?: string): string {
  const from = start.slice(0, 4);
  if (end === undefined) return `${from} — present`;
  const to = end.slice(0, 4);
  return from === to ? from : `${from} — ${to}`;
}
