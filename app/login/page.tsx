import Link from "next/link";
import { redirect } from "next/navigation";

import { LoginForm } from "@/components/login-form";
import { getSessionUser } from "@/lib/session";
import { getSafeNextPath } from "@/lib/safe-redirect";

type LoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const user = await getSessionUser();
  const params = await searchParams;
  const nextParam = params.next;
  const safeNext = getSafeNextPath(
    typeof nextParam === "string" ? nextParam : undefined,
  );

  if (user) {
    redirect(safeNext);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
      <div className="w-full max-w-sm">
        <div className="mb-6">
          <p className="text-sm text-zinc-600">Virtual Production Scout</p>
          <h1 className="text-2xl font-semibold text-zinc-900">Sign in</h1>
        </div>
        <LoginForm nextPath={safeNext} />
        <p className="mt-4 text-sm text-zinc-500">
          By continuing you agree to the app terms.
          <Link href="/" className="ml-1 underline">
            Back home
          </Link>
        </p>
      </div>
    </main>
  );
}
