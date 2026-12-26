import mongoose, { type Document, Schema } from 'mongoose';

export type PersonGroup =
  | 'devcorps_head'
  | 'steering_leader'
  | 'circle_lead'
  | 'steering_member';

export interface IPerson extends Document {
  name: string;
  role: string;
  group: PersonGroup;
  imageSrc?: string;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

const personSchema = new Schema<IPerson>(
  {
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    group: {
      type: String,
      required: true,
      enum: ['devcorps_head', 'steering_leader', 'circle_lead', 'steering_member'],
      index: true,
    },
    imageSrc: { type: String, trim: true },
    order: { type: Number, default: 0, index: true },
  },
  {
    collection: 'people',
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

export const Person = mongoose.model<IPerson>('Person', personSchema);
