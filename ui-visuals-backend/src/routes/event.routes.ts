import { Router } from 'express';
import {
  createEvent,
  deleteEvent,
  getEventById,
  listEvents,
  updateEvent,
} from '../controllers/event.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { createEventSchema, updateEventSchema } from '../validators/event.validator';

const router = Router();

router.get('/', asyncHandler(listEvents));
router.get('/:id', asyncHandler(getEventById));
router.post('/', requireAdmin, validateBody(createEventSchema), asyncHandler(createEvent));
router.patch('/:id', requireAdmin, validateBody(updateEventSchema), asyncHandler(updateEvent));
router.delete('/:id', requireAdmin, asyncHandler(deleteEvent));

export default router;
