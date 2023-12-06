import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/context";
import { hash } from "bcryptjs";
export async function GET(req: NextRequest) {
  try {
    const urlParts = req.nextUrl.pathname.split("/");
    const jobId = urlParts[urlParts.length - 1];
    console.log(jobId, "oo");
    const job = await prisma.jobs.findUnique({
      where: {
        id: jobId,
      },
    });

    if (!job) {
      return new NextResponse(
        JSON.stringify({
          status: "error",
          message: "Job not found",
        }),
        { status: 404 },
      );
    }

    return NextResponse.json({ success: true, job });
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
