import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Weekly logs: one Markdown file per week in src/content/log/
const log = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/log' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    week: z.number(),
    summary: z.string(),
  }),
});

// Topic notes: one Markdown file per topic in src/content/notes/
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    track: z.enum(['ML', 'Statistics', 'Time series', 'Deep learning', 'LLMs', 'OR', 'SQL', 'DSA', 'MLOps']),
    summary: z.string(),
    notebook: z.string().optional(),
  }),
});

// Flagship projects: one Markdown file per project in src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    code: z.string(),
    title: z.string(),
    question: z.string(),
    status: z.enum(['Planned', 'In progress', 'Live']),
    order: z.number(),
    repo: z.string().optional(),
    demo: z.string().optional(),
  }),
});

export const collections = { log, notes, projects };
