import { z } from 'zod';

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const numberedListItemSchema = z.object({
  number: z.string().trim().min(1),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
});

const blogBlockSchema = z.discriminatedUnion('type', [
  z.object({
    type: z.literal('paragraph'),
    text: z.string().trim().min(1),
  }),
  z.object({
    type: z.literal('heading'),
    text: z.string().trim().min(1),
  }),
  z.object({
    type: z.literal('quote'),
    text: z.string().trim().min(1),
  }),
  z.object({
    type: z.literal('numberedList'),
    items: z.array(numberedListItemSchema).min(1),
  }),
]);

export const createBlogSchema = z.object({
  id: z
    .string()
    .trim()
    .toLowerCase()
    .regex(slugRegex, 'id must be a valid URL slug (lowercase alphanumeric and hyphens)'),
  breadcrumbLabel: z.string().trim().min(1),
  category: z.enum(['Community', 'Design', 'Events', 'Alumni']),
  date: z.string().trim().min(1),
  readTime: z.string().trim().min(1),
  author: z.string().trim().min(1),
  titlePrefix: z.string().trim().min(1),
  titleHighlight: z.string().trim().min(1).optional(),
  cardTitle: z.string().trim().min(1),
  excerpt: z.string().trim().min(1),
  tags: z.array(z.string().trim().min(1)).default([]),
  imageSrc: z.string().trim().min(1).optional(),
  blocks: z.array(blogBlockSchema).default([]),
});

export const updateBlogSchema = createBlogSchema.partial();
