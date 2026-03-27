import "dotenv/config";

import argon2 from "argon2";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const emailPassword = process.env.SEED_USER_PASSWORD ?? "ChangeMe123!";
  const phonePassword = process.env.SEED_PHONE_PASSWORD ?? "ChangeMe123!";
  const normalizedPhone = "+15551234567";

  const [emailPasswordHash, phonePasswordHash] = await Promise.all([
    argon2.hash(emailPassword),
    argon2.hash(phonePassword),
  ]);

  await prisma.user.upsert({
    where: { email: "demo@company.com" },
    update: { passwordHash: emailPasswordHash },
    create: {
      email: "demo@company.com",
      passwordHash: emailPasswordHash,
    },
  });

  await prisma.user.upsert({
    where: { phone: normalizedPhone },
    update: { passwordHash: phonePasswordHash },
    create: {
      phone: normalizedPhone,
      passwordHash: phonePasswordHash,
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
