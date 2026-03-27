import { NextResponse } from "next/server";

import { deleteSession } from "@/lib/session";

export async function POST(request: Request) {
  await deleteSession();
  const login = new URL("/login", request.url);
  return NextResponse.redirect(login, 303);
}
