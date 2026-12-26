import type { Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { Alumni } from '../models/Alumni';

export async function listAlumni(req: Request, res: Response): Promise<void> {
  const { featured } = req.query;
  const filter: Record<string, unknown> = {};

  if (featured === 'true') {
    filter.isFeatured = true;
  } else if (featured === 'false') {
    filter.isFeatured = false;
  }

  const alumni = await Alumni.find(filter).sort({ order: 1, createdAt: 1 });
  res.json(alumni);
}

export async function createAlumni(req: Request, res: Response): Promise<void> {
  const alumni = await Alumni.create(req.body);
  res.status(201).json(alumni);
}

export async function updateAlumni(req: Request, res: Response): Promise<void> {
  const alumni = await Alumni.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!alumni) {
    throw new AppError(404, 'Alumni record not found');
  }
  res.json(alumni);
}

export async function deleteAlumni(req: Request, res: Response): Promise<void> {
  const alumni = await Alumni.findByIdAndDelete(req.params.id);
  if (!alumni) {
    throw new AppError(404, 'Alumni record not found');
  }
  res.status(204).send();
}
