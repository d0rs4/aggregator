import { NextRequest, NextResponse } from "next/server";
import prisma from "@/prisma/context";
import { hash } from "bcryptjs";

export async function POST(req: NextRequest) {
  const requestData = (await req.json()) as {
    selectedProvince?: string;
    selectedCategory?: string;
    selectedContract?: string;
    selectedLocation?: string;
    selectedSalary?: string;
  };

  let whereCondition = {};

  if (requestData.selectedProvince) {
    whereCondition = { provincesId: requestData.selectedProvince };
  } else if (requestData.selectedCategory) {
    whereCondition = { jobcategoriesId: requestData.selectedCategory };
  } else if (requestData.selectedCategory) {
    whereCondition = { contractTypesId: requestData.selectedContract };
  } else if (requestData.selectedCategory) {
    whereCondition = { locationTypesId: requestData.selectedLocation };
  } else if (requestData.selectedCategory) {
    whereCondition = { salariesId: requestData.selectedSalary };
  }

  const jobs = await prisma.jobs.findMany({
    where: whereCondition,
  });

  return NextResponse.json({ success: true, jobs });
}
