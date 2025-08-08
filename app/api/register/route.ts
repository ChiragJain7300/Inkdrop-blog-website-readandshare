import { connectToDb } from "@/lib/database";
import UserModel from "@/models/UserModel";
import { hash } from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { email, password, username } = await req.json();
    console.log(email, password, username);

    if (!email || !password || !username)
      return NextResponse.json(
        {
          success: false,
          message: "Send Credentials please",
        },
        { status: 400 }
      );
    await connectToDb();
    const existingUser = await UserModel.findOne({ email });
    if (existingUser)
      return NextResponse.json(
        {
          success: false,
          message: "User already exists",
        },
        { status: 409 }
      );
    const hashPass = await hash(password, 10);

    const createdUser = await UserModel.create({
      email,
      password: hashPass,
      username,
    });

    return NextResponse.json(
      {
        success: true,
        message: "User created succesfully",
        userId: createdUser?._id.toString(),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error registering user:", error);
    return NextResponse.json(
      { success: false, message: "Something went wrong" },
      { status: 500 }
    );
  }
}
