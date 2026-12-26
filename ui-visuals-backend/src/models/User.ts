import mongoose, { type Document, Schema } from 'mongoose';

export interface IUser extends Document {
  email: string;
  passwordHash: string;
  role: 'admin';
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    passwordHash: { type: String, required: true },
    role: {
      type: String,
      required: true,
      enum: ['admin'],
      default: 'admin',
    },
  },
  {
    collection: 'users',
    timestamps: true,
    toJSON: {
      virtuals: true,
      transform(_doc, ret) {
        Reflect.deleteProperty(ret, 'passwordHash');
        Reflect.deleteProperty(ret, '__v');
        return ret;
      },
    },
  }
);

export const User = mongoose.model<IUser>('User', userSchema);
