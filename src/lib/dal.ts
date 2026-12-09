import "server-only";
import { cache } from "react";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { getSession } from "@/lib/session";

/**
 * Data Access Layer. Every signed-in page and action starts with getUser();
 * every query after it filters by that user's id.
 */
export const getUser = cache(async () => {
  const session = await getSession();
  if (!session) redirect("/login");
  const user = await db.user.findUnique({ where: { id: session.userId } });
  // Cookie is valid but the user is gone: clear it to avoid a redirect loop.
  if (!user) redirect("/api/auth/clear");
  const { passwordHash: _, ...safe } = user;
  void _;
  return safe;
});

export type CurrentUser = Awaited<ReturnType<typeof getUser>>;
