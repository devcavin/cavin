import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const yearMonth = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use the YYYY-MM format, e.g. 2025-09');

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1).max(240),
    highlights: z.array(z.string().min(1)).max(2).default([]),
    stack: z.array(z.string().min(1)).min(1),
    status: z.enum(['stable', 'in-progress', 'shelved', 'paused']),
    featured: z.boolean().default(false),
    order: z.number().int().positive(),
    links: z.object({
      code: z.url(),
      live: z.url().optional(),
    }),
    caseStudy: z.boolean().default(false),
  }),
});

const experience = defineCollection({
  loader: file('src/content/experience.yaml'),
  schema: z
    .object({
      kind: z.enum(['work', 'community', 'education']),
      role: z.string().min(1),
      organisation: z.string().min(1),
      start: yearMonth,
      end: yearMonth.optional(),
      summary: z.string().min(1).optional(),
    })
    .refine((entry) => entry.end === undefined || entry.end >= entry.start, {
      message: 'end must not be before start',
      path: ['end'],
    }),
});

const writing = defineCollection({
  loader: file('src/content/writing.yaml'),
  schema: z.object({
    title: z.string().min(1),
    url: z.url().optional(),
    published: z.iso.date().optional(),
  }),
});

export const collections = { projects, experience, writing };
