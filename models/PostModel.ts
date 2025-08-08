import mongoose, { Schema, Document, Model } from "mongoose";

export interface PostType extends Document {
  title: string;
  slug: string;
  content: string;
  coverImg?: string;
  published: boolean;
  tags: string[];
  category: string;
  author: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const postSchema: Schema<PostType> = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
    },
    content: {
      type: String,
      required: true,
    },
    coverImg: {
      type: String,
    },
    published: {
      type: Boolean,
      default: false,
    },
    tags: {
      type: [String],
      default: [],
    },
    category: {
      type: String,
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const PostModel: Model<PostType> =
  mongoose.models.Post || mongoose.model<PostType>("Post", postSchema);

export default PostModel;
