import multer from 'multer';
import { AppError } from './errorHandler';

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
]);

export const uploadImageMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      cb(
        new AppError(
          400,
          'Unsupported file type. Allowed types: JPEG, PNG, WebP, GIF, SVG.'
        )
      );
      return;
    }
    cb(null, true);
  },
});
