import prisma from "@/prisma/context";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const contractTypes = await prisma.contractTypes.findMany({});
    return NextResponse.json({ success: true, contractTypes });
  } catch (err: any) {
    return new NextResponse(
      JSON.stringify({ status: "error", message: err.message }),
      { status: 500 },
    );
  }
}
