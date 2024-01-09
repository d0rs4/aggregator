import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/context";

export async function GET(req: NextRequest) {
  try {
    const salaries = await prisma.salaries.findMany({});
    return NextResponse.json({ success: true, salaries });
  } catch (err: any) {
    return new NextResponse(
      JSON.stringify({ status: "error", message: err.message }),
      { status: 500 },
    );
  }
}
