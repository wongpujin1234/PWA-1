import { redirect } from "next/navigation";

import { getSessionUser } from "@/lib/session";

export default async function AppPage() {
  const user = await getSessionUser();
  if (!user) {
    redirect("/login?next=/app");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-lg rounded-xl border border-zinc-200 bg-zinc-50 p-6">
        <p className="text-sm text-zinc-600">Welcome back</p>
        <h1 className="text-2xl font-semibold text-zinc-900">Dashboard</h1>
        <div className="mt-4 rounded-md bg-white p-4 text-sm text-zinc-700">
          <p>User ID: {user.id}</p>
          <p>Email: {user.email ?? "-"}</p>
          <p>Phone: {user.phone ?? "-"}</p>
        </div>
        <form action="/api/auth/logout" method="post" className="mt-6">
          <button
            type="submit"
            className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white"
          >
            Logout
          </button>
        </form>
      </div>
    </main>
  );
}
