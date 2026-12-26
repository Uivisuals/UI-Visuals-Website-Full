import { Router } from 'express';
import { uploadImage } from '../controllers/upload.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { requireAdmin } from '../middleware/auth';
import { uploadImageMiddleware } from '../middleware/upload';

const router = Router();

router.post(
  '/',
  requireAdmin,
  uploadImageMiddleware.single('image'),
  asyncHandler(uploadImage)
);

export default router;
