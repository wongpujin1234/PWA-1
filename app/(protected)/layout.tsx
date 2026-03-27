import { redirect } from "next/navigation";
import { ReactNode } from "react";

import { getSessionUser } from "@/lib/session";

type ProtectedLayoutProps = {
  children: ReactNode;
};

export default async function ProtectedLayout({
  children,
}: ProtectedLayoutProps) {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login?next=/app");
  }

  return <>{children}</>;
}
