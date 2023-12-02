import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/context";
import { hash } from "bcryptjs";
export async function POST(req: NextRequest) {
  try {
    const { firstname, lastname, email, password } = (await req.json()) as {
      firstname: string;
      lastname: string;
      email: string;
      password: string;
    };

    const hashedPassword = await hash(password, 10);
    const user = await prisma.users.create({
      data: {
        firstname: firstname,
        lastname: lastname,
        email: email,
        password: hashedPassword,
      },
    });

    return NextResponse.json({ success: true, user });
  } catch (err: any) {
    return new NextResponse(
      JSON.stringify({
        status: "error",
        message: err.message,
      }),
      { status: 500 },
    );
  }
}
