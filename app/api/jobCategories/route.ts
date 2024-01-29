import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/context";
import { hash } from "bcryptjs";
export async function GET(req: NextRequest) {
  try {
    const jobCategories = await prisma.jobCategories.findMany({});

    return NextResponse.json({ success: true, jobCategories });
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
