import "dotenv/config";

import argon2 from "argon2";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const SEED_EMAIL = "wong.pujin@belive.my";
const SEED_PHONE = "+60189430511";

async function main() {
  const password =
    process.env.SEED_USER_PASSWORD ??
    process.env.SEED_PHONE_PASSWORD ??
    "ChangeMe123!";

  const passwordHash = await argon2.hash(password);

  await prisma.user.upsert({
    where: { email: SEED_EMAIL },
    update: {
      phone: SEED_PHONE,
      passwordHash,
    },
    create: {
      email: SEED_EMAIL,
      phone: SEED_PHONE,
      passwordHash,
    },
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
