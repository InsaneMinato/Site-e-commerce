import { model, Schema, type Document } from "mongoose";

export interface IUser extends Document {
    name?: string,
    username: string,
    password: string,
    createdAt: Date,
}

export const UserSchema = new Schema<IUser>({
    name: {
        type: String,
        required: false,
        trim: true,
    },
    username: {
        type: String,
        required: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
    createdAt: {
        type: Date,
        default: () => new Date(),
    }
});

export const User = model<IUser>('User', UserSchema);
