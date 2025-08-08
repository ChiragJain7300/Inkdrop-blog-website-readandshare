import { compare, hash } from "bcryptjs";
import { connectToDb } from "./database";
import UserModel from "@/models/UserModel";
export async function getUserFromDb(email: string) {
  try {
    await connectToDb();
    const user = await UserModel.findOne({ email });
    return user;
  } catch (error) {
    console.error("Mongo user fetching error", error);
  }
}
export const verifyPassword = async (credPass: string, userPass: string) => {
  return compare(credPass, userPass);
};
