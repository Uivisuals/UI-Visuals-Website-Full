import type { Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { Event } from '../models/Event';

export async function listEvents(req: Request, res: Response): Promise<void> {
  const { category, featured } = req.query;
  const filter: Record<string, unknown> = {};

  if (typeof category === 'string' && category.trim()) {
    filter.category = category.trim();
  }

  if (featured === 'true') {
    filter.isFeatured = true;
  } else if (featured === 'false') {
    filter.isFeatured = false;
  }

  const events = await Event.find(filter).sort({ isFeatured: -1, createdAt: -1 });
  res.json(events);
}

export async function getEventById(req: Request, res: Response): Promise<void> {
  const event = await Event.findOne({ id: req.params.id.toLowerCase() });
  if (!event) {
    throw new AppError(404, 'Event not found');
  }
  res.json(event);
}

export async function createEvent(req: Request, res: Response): Promise<void> {
  const event = await Event.create(req.body);
  res.status(201).json(event);
}

export async function updateEvent(req: Request, res: Response): Promise<void> {
  const event = await Event.findOneAndUpdate(
    { id: req.params.id.toLowerCase() },
    req.body,
    { new: true, runValidators: true }
  );
  if (!event) {
    throw new AppError(404, 'Event not found');
  }
  res.json(event);
}

export async function deleteEvent(req: Request, res: Response): Promise<void> {
  const event = await Event.findOneAndDelete({ id: req.params.id.toLowerCase() });
  if (!event) {
    throw new AppError(404, 'Event not found');
  }
  res.status(204).send();
}
