import { z } from 'zod';

export const createTestimonialSchema = z.object({
  quote: z.string().trim().min(1),
  name: z.string().trim().min(1),
  role: z.string().trim().min(1),
  avatarSrc: z.string().trim().min(1).optional(),
  order: z.number().int().default(0),
});

export const updateTestimonialSchema = createTestimonialSchema.partial();
