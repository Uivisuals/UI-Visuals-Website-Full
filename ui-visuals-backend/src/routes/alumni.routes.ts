import { Router } from 'express';
import {
  createAlumni,
  deleteAlumni,
  listAlumni,
  updateAlumni,
} from '../controllers/alumni.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { createAlumniSchema, updateAlumniSchema } from '../validators/alumni.validator';

const router = Router();

router.get('/', asyncHandler(listAlumni));
router.post('/', requireAdmin, validateBody(createAlumniSchema), asyncHandler(createAlumni));
router.patch('/:id', requireAdmin, validateBody(updateAlumniSchema), asyncHandler(updateAlumni));
router.delete('/:id', requireAdmin, asyncHandler(deleteAlumni));

export default router;
