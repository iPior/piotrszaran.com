import { getCollection, type CollectionEntry } from 'astro:content';
export const PROJECT_CATEGORY_LABELS = {
  personal: 'Personal',
  freelance: 'Freelance',
  work: 'Work',
} as const;

interface FeaturedFields {
  data: { date: Date; featuredOrder?: number };
}

/**
 * Featured projects in display order: explicit `featuredOrder` first (lowest
 * number first), then anything without an order, newest first.
 */
export function orderFeatured<T extends FeaturedFields>(projects: T[]): T[] {
  return [...projects].sort((a, b) => {
    const orderA = a.data.featuredOrder ?? Infinity;
    const orderB = b.data.featuredOrder ?? Infinity;
    if (orderA !== orderB) return orderA - orderB;
    return b.data.date.valueOf() - a.data.date.valueOf();
  });
}

export type ProjectStatus = 'shipped' | 'in-progress';
export type MilestoneState = 'done' | 'current' | 'todo';

export interface ProjectMilestone {
  label: string;
  done: boolean;
}

/** A project with no update in this many days is shown as paused. */
export const PAUSED_AFTER_DAYS = 30;

const DAY_MS = 24 * 60 * 60 * 1000;

export function daysSince(date: Date, now: Date = new Date()): number {
  return Math.max(0, Math.floor((now.valueOf() - date.valueOf()) / DAY_MS));
}

export function isPaused(updated: Date, now: Date = new Date()): boolean {
  return daysSince(updated, now) > PAUSED_AFTER_DAYS;
}

/** The first milestone not marked done is current; everything after it is still to do. */
export function milestoneStates(milestones: ProjectMilestone[]): MilestoneState[] {
  const current = milestones.findIndex((milestone) => !milestone.done);
  return milestones.map((milestone, index) => {
    if (milestone.done) return 'done';
    return index === current ? 'current' : 'todo';
  });
}

interface ProgressFields {
  data: { status: ProjectStatus; progress?: { updated: Date } };
}

/** In-progress projects, most recently updated first. */
export function inProgressProjects<T extends ProgressFields>(projects: T[]): T[] {
  return projects
    .filter((project) => project.data.status === 'in-progress' && project.data.progress)
    .sort((a, b) => b.data.progress!.updated.valueOf() - a.data.progress!.updated.valueOf());
}
type Project = CollectionEntry<'projects'>;

// Short captions for narrow panes. The Markdown description is the default for new work.
const captions: Record<string, [string, string]> = {
  'pior-labs': ['Pior Labs', 'One login and a shared home server for the apps my wife and I use every day.'],
  'jito-enarf-form': ['Network Access Requests', 'A WordPress plugin for requesting, reviewing and tracking employee network access.'],
  'piorlabs-cookbook': ['Family Cookbook', 'A recipe manager that scales servings and turns meal plans into grocery lists.'],
  'optiplex-home-server': ['OptiPlex Home Server', 'A decade-old Dell desktop repurposed as a headless Debian server.'],
  'wedding-website': ['Wedding Website', 'A wedding site with RSVPs and guest management for around 200 guests.'],
};

function summarize({ id, data }: Project) {
  const [name, summary] = captions[id] ?? [data.title, data.description];
  return { ...data, name, summary, id, stack: data.stack ?? [] };
}

export async function portfolio() {
  const visible = await getCollection('projects', ({ data }) => !data.hidden && data.category !== 'freelance');
  visible.sort((a, b) => +b.data.date - +a.data.date);
  const projects = visible.map(summarize);
  const featured = orderFeatured(visible.filter(p => p.data.featured)).map(summarize);
  const building = inProgressProjects(visible).map(summarize);
  return { projects, featured, building };
}
