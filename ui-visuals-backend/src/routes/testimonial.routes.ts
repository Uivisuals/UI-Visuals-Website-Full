import { Router } from 'express';
import {
  createTestimonial,
  deleteTestimonial,
  listTestimonials,
  updateTestimonial,
} from '../controllers/testimonial.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import {
  createTestimonialSchema,
  updateTestimonialSchema,
} from '../validators/testimonial.validator';

const router = Router();

router.get('/', asyncHandler(listTestimonials));
router.post(
  '/',
  requireAdmin,
  validateBody(createTestimonialSchema),
  asyncHandler(createTestimonial)
);
router.patch(
  '/:id',
  requireAdmin,
  validateBody(updateTestimonialSchema),
  asyncHandler(updateTestimonial)
);
router.delete('/:id', requireAdmin, asyncHandler(deleteTestimonial));

export default router;
