import type { Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { Person } from '../models/Person';

export async function listPeople(req: Request, res: Response): Promise<void> {
  const { group } = req.query;
  const filter: Record<string, unknown> = {};

  if (typeof group === 'string' && group.trim()) {
    filter.group = group.trim();
  }

  const people = await Person.find(filter).sort({ order: 1, createdAt: 1 });
  res.json(people);
}

export async function createPerson(req: Request, res: Response): Promise<void> {
  const person = await Person.create(req.body);
  res.status(201).json(person);
}

export async function updatePerson(req: Request, res: Response): Promise<void> {
  const person = await Person.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (!person) {
    throw new AppError(404, 'Person not found');
  }
  res.json(person);
}

export async function deletePerson(req: Request, res: Response): Promise<void> {
  const person = await Person.findByIdAndDelete(req.params.id);
  if (!person) {
    throw new AppError(404, 'Person not found');
  }
  res.status(204).send();
}
