import mongoose, { Mongoose } from "mongoose";

const mongo_url = process.env.MONGO_URL!;

if (!mongo_url) throw new Error("Mongo URL is missing.");

declare global {
  var mongoose: {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
  };
}
global.mongoose ||= { conn: null, promise: null };
export const connectToDb = async () => {
  if (global.mongoose.conn) return global.mongoose.conn;
  if (!global.mongoose.promise) {
    global.mongoose.promise = mongoose
      .connect(mongo_url, {
        dbName: process.env.DB_NAME,
      })
      .then((mongooseInstance) => {
        console.log("MongoDB connected.");
        return mongooseInstance;
      })
      .catch((error) => {
        console.error("MongoDB connection failed:", error);
        throw error;
      });
  }
  global.mongoose.conn = await global.mongoose.promise;
  return global.mongoose.conn;
};
