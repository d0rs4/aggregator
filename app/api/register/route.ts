import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/context";

export async function POST(req: NextRequest) {
  try {
    const { firstname, lastname, email, password } = (await req.json()) as {
      firstname: string;
      lastname: string;
      email: string;
      password: string;
    };
    const user = await prisma.users.create({
      data: {
        firstname,
        lastname,
        email,
        password,
      },
    });

    return NextResponse.json({ success: true, user });
  } catch (err) {
    return NextResponse.json({ success: false, error: "Error creating user." });
  }
}
