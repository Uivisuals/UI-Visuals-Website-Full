import mongoose, { type Document, Schema } from 'mongoose';

export type BlogCategory = 'Community' | 'Design' | 'Events' | 'Alumni';

export interface NumberedListItem {
  number: string;
  title: string;
  description: string;
}

export type BlogBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'numberedList'; items: NumberedListItem[] };

export interface IBlog extends Document {
  id: string;
  breadcrumbLabel: string;
  category: BlogCategory;
  date: string;
  readTime: string;
  author: string;
  titlePrefix: string;
  titleHighlight?: string;
  cardTitle: string;
  excerpt: string;
  tags: string[];
  imageSrc?: string;
  blocks: BlogBlock[];
  createdAt: Date;
  updatedAt: Date;
}

const numberedListItemSchema = new Schema<NumberedListItem>(
  {
    number: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const blogBlockSchema = new Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ['paragraph', 'heading', 'quote', 'numberedList'],
    },
    text: { type: String },
    items: { type: [numberedListItemSchema], default: undefined },
  },
  { _id: false }
);

const blogSchema = new Schema<IBlog>(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },
    breadcrumbLabel: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Community', 'Design', 'Events', 'Alumni'],
      index: true,
    },
    date: { type: String, required: true, trim: true },
    readTime: { type: String, required: true, trim: true },
    author: { type: String, required: true, trim: true },
    titlePrefix: { type: String, required: true, trim: true },
    titleHighlight: { type: String, trim: true },
    cardTitle: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    tags: { type: [String], default: [] },
    imageSrc: { type: String, trim: true },
    blocks: { type: [blogBlockSchema], default: [] },
  },
  {
    collection: 'blogs',
    timestamps: true,
    id: false,
    toJSON: {
      transform(_doc, ret) {
        Reflect.deleteProperty(ret, '__v');
        return ret;
      },
    },
  }
);

export const Blog = mongoose.model<IBlog>('Blog', blogSchema);
