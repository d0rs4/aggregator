import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/context";
import { hash } from "bcryptjs";
export async function POST(req: NextRequest) {
  const { selectedCategory } = (await req.json()) as {
    selectedCategory: string;
  };
  const jobs = await prisma.jobs.findMany({
    where: {
      jobcategoriesId: selectedCategory,
    },
  });

  return NextResponse.json({ success: true, jobs });
}
