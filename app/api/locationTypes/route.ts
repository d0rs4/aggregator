import prisma from "@/prisma/context";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  try {
    const locationTypes = await prisma.locationTypes.findMany({});
    return NextResponse.json({ success: true, locationTypes });
  } catch (err: any) {
    return new NextResponse(
      JSON.stringify({ status: "error", message: err.message }),
      { status: 500 },
    );
  }
}
