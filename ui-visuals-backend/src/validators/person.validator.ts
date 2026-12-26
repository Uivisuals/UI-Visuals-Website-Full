import { z } from 'zod';

export const createPersonSchema = z.object({
  name: z.string().trim().min(1),
  role: z.string().trim().min(1),
  group: z.enum([
    'devcorps_head',
    'steering_leader',
    'circle_lead',
    'steering_member',
  ]),
  imageSrc: z.string().trim().min(1).optional(),
  order: z.number().int().default(0),
});

export const updatePersonSchema = createPersonSchema.partial();
