import mongoose, { type Document, Schema } from 'mongoose';

export type EventCategory = 'Competitions' | 'Workshops' | 'Ceremonies';

export interface EventStat {
  label: string;
  value: string;
}

export interface EventHighlight {
  number: string;
  title: string;
  description: string;
  editorialTitle?: boolean;
}

export interface IEvent extends Document {
  id: string;
  breadcrumbLabel: string;
  name: string;
  meta: string;
  excerpt: string;
  category: EventCategory;
  isFeatured: boolean;
  titlePrefix: string;
  titleHighlight?: string;
  metaItems: string[];
  stats: EventStat[];
  overview: string;
  highlightsHeading: string;
  highlights: EventHighlight[];
  tags: string[];
  imageSrc?: string;
  createdAt: Date;
  updatedAt: Date;
}

const eventStatSchema = new Schema<EventStat>(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const eventHighlightSchema = new Schema<EventHighlight>(
  {
    number: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    editorialTitle: { type: Boolean },
  },
  { _id: false }
);

const eventSchema = new Schema<IEvent>(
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
    name: { type: String, required: true, trim: true },
    meta: { type: String, required: true, trim: true },
    excerpt: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Competitions', 'Workshops', 'Ceremonies'],
      index: true,
    },
    isFeatured: { type: Boolean, default: false, index: true },
    titlePrefix: { type: String, required: true, trim: true },
    titleHighlight: { type: String, trim: true },
    metaItems: { type: [String], default: [] },
    stats: { type: [eventStatSchema], default: [] },
    overview: { type: String, required: true, trim: true },
    highlightsHeading: { type: String, required: true, trim: true },
    highlights: { type: [eventHighlightSchema], default: [] },
    tags: { type: [String], default: [] },
    imageSrc: { type: String, trim: true },
  },
  {
    collection: 'events',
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

export const Event = mongoose.model<IEvent>('Event', eventSchema);
