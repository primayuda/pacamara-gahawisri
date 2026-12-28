import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blogCollection = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
    schema: ({image}) => z.object({
        title: z.string(),
        intro: z.string(),
        tag: z.string(),
        image: image().optional(),
        // CSS object-position for the cropped banner/thumbnail, e.g. "50% 72%"
        imagePosition: z.string().regex(/^[\d.%\s]+$/).optional(),
        author: reference('author'),
        pubDate: z.date(),
        type: z.string().optional(),
        featured: z.boolean().optional(),
    }),
});

const pageCollection = defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/page' }),
    schema: ({image}) => z.object({
        title: z.string(),
        intro: z.string(),
        image: image().optional(),
        type: z.string().optional(),
    }),
});

const authorCollection = defineCollection({
    loader: glob({ pattern: '**/*.json', base: './src/content/author' }),
    schema: ({image}) => z.object({
        displayName: z.string(),
        bio: z.string().optional(),
        photo: image().optional()
    }),
});

export const collections = {
    'blog': blogCollection,
    'author': authorCollection,
    'page': pageCollection,
};
