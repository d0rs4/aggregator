import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/context";
export async function GET(req: NextRequest) {
  try {
    const provinces = await prisma.provinces.findMany({});
    return NextResponse.json({ success: true, provinces });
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
