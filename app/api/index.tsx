import { PrismaClient } from "@prisma/client";

export async function getStaticProps() {
  const prisma = new PrismaClient();
  const jobs = await prisma.jobs.findMany();

  return {
    props: { jobs },
  };
}
