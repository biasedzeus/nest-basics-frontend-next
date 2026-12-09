import type { Metadata } from "next";
import { getUser } from "@/lib/dal";
import { db } from "@/lib/db";
import { ResumeManager } from "@/features/resumes/components/resume-manager";
import { formatAdded } from "@/features/resumes/format";

export const metadata: Metadata = { title: "CVs" };

export default async function CvsPage() {
  const user = await getUser();
  const resumes = await db.resume.findMany({
    where: { ownerId: user.id },
    orderBy: { createdAt: "desc" },
  });
  return (
    <div className="mx-auto flex w-full max-w-[860px] flex-col gap-5">
      <h1 className="text-[34px] leading-[1.1]">Your CVs</h1>
      <ResumeManager
        resumes={resumes.map((r) => ({
          id: r.id,
          name: r.name,
          added: formatAdded(r.createdAt),
          words: r.text.split(/\s+/).length,
          preview: r.text.slice(0, 260),
        }))}
      />
    </div>
  );
}
