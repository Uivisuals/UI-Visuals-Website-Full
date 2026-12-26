import type { Request, Response } from 'express';
import { AppError } from '../middleware/errorHandler';
import { Blog } from '../models/Blog';

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function listBlogs(req: Request, res: Response): Promise<void> {
  const { category, search } = req.query;
  const filter: Record<string, unknown> = {};

  if (typeof category === 'string' && category.trim()) {
    filter.category = category.trim();
  }

  if (typeof search === 'string' && search.trim()) {
    const regex = new RegExp(escapeRegex(search.trim()), 'i');
    filter.$or = [
      { cardTitle: regex },
      { titlePrefix: regex },
      { titleHighlight: regex },
      { excerpt: regex },
      { author: regex },
      { tags: regex },
    ];
  }

  const blogs = await Blog.find(filter).sort({ createdAt: -1 });
  res.json(blogs);
}

export async function getBlogById(req: Request, res: Response): Promise<void> {
  const blog = await Blog.findOne({ id: req.params.id.toLowerCase() });
  if (!blog) {
    throw new AppError(404, 'Blog not found');
  }
  res.json(blog);
}

export async function createBlog(req: Request, res: Response): Promise<void> {
  const blog = await Blog.create(req.body);
  res.status(201).json(blog);
}

export async function updateBlog(req: Request, res: Response): Promise<void> {
  const blog = await Blog.findOneAndUpdate(
    { id: req.params.id.toLowerCase() },
    req.body,
    { new: true, runValidators: true }
  );
  if (!blog) {
    throw new AppError(404, 'Blog not found');
  }
  res.json(blog);
}

export async function deleteBlog(req: Request, res: Response): Promise<void> {
  const blog = await Blog.findOneAndDelete({ id: req.params.id.toLowerCase() });
  if (!blog) {
    throw new AppError(404, 'Blog not found');
  }
  res.status(204).send();
}
