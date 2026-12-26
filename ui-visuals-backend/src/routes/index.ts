import { Router } from 'express';
import { getDbStatus } from '../config/db';
import alumniRoutes from './alumni.routes';
import authRoutes from './auth.routes';
import blogRoutes from './blog.routes';
import eventRoutes from './event.routes';
import personRoutes from './person.routes';
import testimonialRoutes from './testimonial.routes';
import uploadRoutes from './upload.routes';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    status: 'ok',
    db: getDbStatus(),
  });
});

router.use('/auth', authRoutes);
router.use('/blogs', blogRoutes);
router.use('/events', eventRoutes);
router.use('/alumni', alumniRoutes);
router.use('/people', personRoutes);
router.use('/testimonials', testimonialRoutes);
router.use('/uploads', uploadRoutes);

export default router;
