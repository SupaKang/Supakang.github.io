import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

export const postCategories = [
  'AI Workflow',
  'Internal Tools',
  'Construction Tech',
  'GIS / CAD / DXF',
  'Build Log',
  'Postmortem',
] as const;

export const projectCategories = ['Internal Tools', 'GIS / CAD', 'Open Source', 'Public Work', 'Product'] as const;

export const visuals = [
  'visual-ai',
  'visual-workflow',
  'visual-cad',
  'visual-sun',
  'visual-rain',
  'visual-system',
  'visual-lilac',
] as const;

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(postCategories).default('Build Log'),
    project: z.enum(['HRC', 'NM', 'OC', 'SL', 'WDD', 'CRW', 'DS']).optional(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    series: z.string().optional(),
    keyword: z.string().optional(),
    charCount: z.number().optional(),
    readMin: z.number().optional(),
    sourceDevlog: z.string().optional(),
    notionUrl: z.string().url().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    summary: z.string(),
    category: z.enum(projectCategories),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    visual: z.enum(visuals).default('visual-system'),
    role: z.string().optional(),
    period: z.string().optional(),
    stack: z.array(z.string()).default([]),
    problem: z.string().optional(),
    approach: z.string().optional(),
    outcome: z.string().optional(),
    repo: z.string().url().optional(),
    demo: z.string().optional(),
  }),
});

export const collections = { blog, projects };
