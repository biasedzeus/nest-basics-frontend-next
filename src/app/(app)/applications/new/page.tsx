import type { Metadata } from "next";
import { getUser } from "@/lib/dal";
import { db } from "@/lib/db";
import { NewApplicationForm } from "@/features/applications/components/new-application-form";
import { formatAdded } from "@/features/resumes/format";

export const metadata: Metadata = { title: "New application" };

export default async function NewApplicationPage() {
  const user = await getUser();
  const resumes = await db.resume.findMany({
    where: { ownerId: user.id },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true, createdAt: true },
  });
  return (
    <>
      <h1 className="text-[34px] leading-[1.1]">New application</h1>
      <NewApplicationForm
        resumes={resumes.map((r) => ({
          id: r.id,
          name: r.name,
          added: formatAdded(r.createdAt),
        }))}
      />
    </>
  );
}
