import { z } from 'zod';

const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const eventStatSchema = z.object({
  label: z.string().trim().min(1),
  value: z.string().trim().min(1),
});

const eventHighlightSchema = z.object({
  number: z.string().trim().min(1),
  title: z.string().trim().min(1),
  description: z.string().trim().min(1),
  editorialTitle: z.boolean().optional(),
});

export const createEventSchema = z.object({
  id: z
    .string()
    .trim()
    .toLowerCase()
    .regex(slugRegex, 'id must be a valid URL slug (lowercase alphanumeric and hyphens)'),
  breadcrumbLabel: z.string().trim().min(1),
  name: z.string().trim().min(1),
  meta: z.string().trim().min(1),
  excerpt: z.string().trim().min(1),
  category: z.enum(['Competitions', 'Workshops', 'Ceremonies']),
  isFeatured: z.boolean().default(false),
  titlePrefix: z.string().trim().min(1),
  titleHighlight: z.string().trim().min(1).optional(),
  metaItems: z.array(z.string().trim().min(1)).default([]),
  stats: z.array(eventStatSchema).default([]),
  overview: z.string().trim().min(1),
  highlightsHeading: z.string().trim().min(1),
  highlights: z.array(eventHighlightSchema).default([]),
  tags: z.array(z.string().trim().min(1)).default([]),
  imageSrc: z.string().trim().min(1).optional(),
});

export const updateEventSchema = createEventSchema.partial();
