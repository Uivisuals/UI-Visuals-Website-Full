import { Router } from 'express';
import {
  createPerson,
  deletePerson,
  listPeople,
  updatePerson,
} from '../controllers/person.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { createPersonSchema, updatePersonSchema } from '../validators/person.validator';

const router = Router();

router.get('/', asyncHandler(listPeople));
router.post('/', requireAdmin, validateBody(createPersonSchema), asyncHandler(createPerson));
router.patch('/:id', requireAdmin, validateBody(updatePersonSchema), asyncHandler(updatePerson));
router.delete('/:id', requireAdmin, asyncHandler(deletePerson));

export default router;
