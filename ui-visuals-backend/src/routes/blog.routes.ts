import { Router } from 'express';
import {
  createBlog,
  deleteBlog,
  getBlogById,
  listBlogs,
  updateBlog,
} from '../controllers/blog.controller';
import { asyncHandler } from '../middleware/asyncHandler';
import { requireAdmin } from '../middleware/auth';
import { validateBody } from '../middleware/validate';
import { createBlogSchema, updateBlogSchema } from '../validators/blog.validator';

const router = Router();

router.get('/', asyncHandler(listBlogs));
router.get('/:id', asyncHandler(getBlogById));
router.post('/', requireAdmin, validateBody(createBlogSchema), asyncHandler(createBlog));
router.patch('/:id', requireAdmin, validateBody(updateBlogSchema), asyncHandler(updateBlog));
router.delete('/:id', requireAdmin, asyncHandler(deleteBlog));

export default router;
