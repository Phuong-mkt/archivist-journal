import { defineCollection, z } from 'astro:content';

// --- Posts (essays, narratives, professional insights) ---
const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('The Archivist'),
    category: z.enum(['professional', 'growth', 'essay']),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    coverImage: z.string().optional(),
    readingTime: z.number().optional(), // minutes, auto-calculated if omitted
    draft: z.boolean().default(false),
    lang: z.enum(['en', 'vi']).default('en'),
  }),
});

// --- Books (library reviews and marginalia) ---
const books = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    author: z.string(),
    coverImage: z.string().optional(),
    genre: z.string(),
    rating: z.number().min(1).max(5).optional(),
    readDate: z.coerce.date().optional(),
    summary: z.string(), // one-line tagline shown on the card
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

// --- Notes (short-form, open notes — "written on a rainy Tuesday") ---
const notes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    publishDate: z.coerce.date(),
    mood: z.string().optional(), // e.g. "Written on a rainy Tuesday in autumn"
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, books, notes };
