import argon2 from "argon2";
import { NextResponse } from "next/server";
import { z } from "zod";

import { normalizeIdentifier } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createSession } from "@/lib/session";

const loginSchema = z.object({
  identifier: z.string().trim().min(1),
  password: z.string().min(1),
});

const dummyHash =
  "$argon2id$v=19$m=65536,t=3,p=4$J48yBjHeS+LWJz5V7yyQgA$8Fxv8COreaBRUZ+zv6M/JbrIfDgo3JrrVxvcmCPixqE";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Invalid request body" },
      { status: 400 },
    );
  }

  const normalized = normalizeIdentifier(parsed.data.identifier);
  if (!normalized) {
    return NextResponse.json(
      { ok: false, message: "Invalid email or phone format" },
      { status: 400 },
    );
  }

  const user = await prisma.user.findFirst({
    where:
      normalized.type === "email"
        ? { email: normalized.value }
        : { phone: normalized.value },
  });

  const hashToCheck = user?.passwordHash ?? dummyHash;
  const passwordMatches = await argon2
    .verify(hashToCheck, parsed.data.password)
    .catch(() => false);

  if (!user || !passwordMatches) {
    return NextResponse.json(
      { ok: false, message: "Invalid email/phone or password" },
      { status: 401 },
    );
  }

  await createSession(user.id);

  return NextResponse.json({
    ok: true,
    user: {
      id: user.id,
      email: user.email,
      phone: user.phone,
    },
  });
}
