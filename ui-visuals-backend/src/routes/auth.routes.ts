import { Router } from 'express';
import { getMe, login } from '../controllers/auth.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { loginSchema } from '../validators/auth.validator';

const router = Router();

router.post('/login', validateBody(loginSchema), asyncHandler(login));
router.get('/me', requireAdmin, asyncHandler(getMe));

export default router;
