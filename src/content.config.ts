import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    thumbnail: z.string().optional(),
    status: z.string().optional(),
    role: z.string().optional(),
    duration: z.string().optional(),
    summary: z.string().optional(),
    featured: z.boolean().default(false),
    // New fields
    company: z.string().optional(),
    timeline: z.string().optional(),
    impact: z.string().optional(),
    problem: z.string().optional(),
    solution: z.string().optional(),
    result: z.string().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    readingTime: z.string().optional(),
    description: z.string().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  projects,
  blog,
};
