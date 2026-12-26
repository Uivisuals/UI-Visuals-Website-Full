import type { Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { Testimonial } from '../models/Testimonial';

export async function listTestimonials(_req: Request, res: Response): Promise<void> {
  const testimonials = await Testimonial.find().sort({ order: 1, createdAt: 1 });
  res.json(testimonials);
}

export async function createTestimonial(req: Request, res: Response): Promise<void> {
  const testimonial = await Testimonial.create(req.body);
  res.status(201).json(testimonial);
}

export async function updateTestimonial(req: Request, res: Response): Promise<void> {
  const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!testimonial) {
    throw new AppError(404, 'Testimonial not found');
  }
  res.json(testimonial);
}

export async function deleteTestimonial(req: Request, res: Response): Promise<void> {
  const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
  if (!testimonial) {
    throw new AppError(404, 'Testimonial not found');
  }
  res.status(204).send();
}
