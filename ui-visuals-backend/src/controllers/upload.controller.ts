import type { Request, Response } from 'express';
import { uploadBufferToCloudinary } from '../config/cloudinary';
import { AppError } from '../middleware/errorHandler';

export async function uploadImage(req: Request, res: Response): Promise<void> {
  if (!req.file) {
    throw new AppError(400, "Image file is required under field 'image'");
  }

  const { url } = await uploadBufferToCloudinary(req.file.buffer);
  res.status(201).json({ url });
}
