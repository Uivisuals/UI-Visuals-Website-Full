import mongoose, { type Document, Schema } from 'mongoose';

export interface IAlumni extends Document {
  name: string;
  role: string;
  imageSrc?: string;
  instagramUrl?: string;
  linkedinUrl?: string;
  behanceUrl?: string;
  isFeatured: boolean;
  tenure?: string;
  bio?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const alumniSchema = new Schema<IAlumni>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    imageSrc: { type: String, trim: true },
    instagramUrl: { type: String, trim: true },
    linkedinUrl: { type: String, trim: true },
    behanceUrl: { type: String, trim: true },
    isFeatured: { type: Boolean, default: false, index: true },
    tenure: { type: String, trim: true },
    bio: { type: String, trim: true },
    order: { type: Number, default: 0, index: true },
  },
  {
    collection: 'alumni',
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

export const Alumni = mongoose.model<IAlumni>('Alumni', alumniSchema);
