import mongoose, { Schema } from "mongoose";
export type userPersonDetails = {
  firstName?: string;
  lastName?: string;
  bio?: string;
};
export interface userType extends Document {
  email: string;
  password: string;
  username: string;
  personalDetails?: userPersonDetails;
  image?: string;
  posts?: mongoose.Types.ObjectId[];
  createdAt?: Date;
  updatedAt?: Date;
}
const userSchema: Schema<userType> = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
      unique: true,
    },
    personalDetails: {
      firstName: { type: String },
      lastName: { type: String },
      bio: { type: String },
    },
    image: {
      type: String,
    },
    posts: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Post",
      },
    ],
  },
  { timestamps: true }
);

const UserModel = mongoose.models.User || mongoose.model("User", userSchema);

export default UserModel;
