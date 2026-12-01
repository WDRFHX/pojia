import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const research = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		topic: z.string(),
		status: z.enum(['ongoing', 'completed', 'archived']),
		date: z.coerce.date(),
		updated: z.coerce.date().optional(),
		method: z.array(z.string()).default([]),
		dataSources: z.array(z.string()).default([]),
		codeUrl: z.string().url().optional(),
		demoUrl: z.string().url().optional(),
		limitations: z.string().optional(),
		featured: z.boolean().default(false),
	}),
});

const writing = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
	schema: z.object({
		title: z.string(),
		description: z.string(),
		topic: z.string(),
		status: z.enum(['published', 'draft']).default('published'),
		date: z.coerce.date(),
		updated: z.coerce.date().optional(),
		tags: z.array(z.string()).default([]),
	}),
});

export const collections = { research, writing };
