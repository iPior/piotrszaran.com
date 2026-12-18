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

function summarize({ id, data }: Project) {
  return { ...data, id, stack: data.stack ?? [] };
}

/** Every project with a page, archived projects included. */
export function visibleProjects() {
  return getCollection('projects', ({ data }) => !data.hidden);
}

export async function portfolio() {
  const visible = await visibleProjects();
  visible.sort((a, b) => +b.data.date - +a.data.date);
  const current = visible.filter(p => !p.data.archived);
  const archived = visible.filter(p => p.data.archived).map(summarize);
  const projects = current.map(summarize);
  const featured = orderFeatured(current.filter(p => p.data.featured)).map(summarize);
  const building = inProgressProjects(current).map(summarize);
  return { projects, featured, building, archived };
}
