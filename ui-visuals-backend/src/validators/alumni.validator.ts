import { z } from 'zod';

export const createAlumniSchema = z.object({
  name: z.string().trim().min(1),
  role: z.string().trim().min(1),
  imageSrc: z.string().trim().min(1).optional(),
  instagramUrl: z.string().trim().min(1).optional(),
  linkedinUrl: z.string().trim().min(1).optional(),
  behanceUrl: z.string().trim().min(1).optional(),
  isFeatured: z.boolean().default(false),
  tenure: z.string().trim().min(1).optional(),
  bio: z.string().trim().min(1).optional(),
  order: z.number().int().default(0),
});

export const updateAlumniSchema = createAlumniSchema.partial();
