import mongoose, { type Document, Schema } from 'mongoose';

export interface ITestimonial extends Document {
  quote: string;
  name: string;
  role: string;
  avatarSrc?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const testimonialSchema = new Schema<ITestimonial>(
  {
    quote: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    avatarSrc: { type: String, trim: true },
    order: { type: Number, default: 0, index: true },
  },
  {
    collection: 'testimonials',
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        Reflect.deleteProperty(ret, '__v');
        return ret;
      },
    },
  }
);

export const Testimonial = mongoose.model<ITestimonial>('Testimonial', testimonialSchema);
