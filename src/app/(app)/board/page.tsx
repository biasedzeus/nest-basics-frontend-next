import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, Clock, Plus } from "lucide-react";
import { getUser } from "@/lib/dal";
import { Button } from "@/components/ui/button";
import { Pill } from "@/components/match";
import { Board } from "@/features/applications/components/board";
import { cardNote } from "@/features/applications/card-note";
import { listApplications } from "@/features/applications/queries";
import { needsFollowUp } from "@/features/applications/schemas";

export const metadata: Metadata = { title: "Board" };

export default async function BoardPage() {
  const user = await getUser();
  const apps = (await listApplications(user.id)).filter(
    (a) => a.stage !== "CLOSED",
  );
  const followUps = apps.filter(needsFollowUp).length;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-4">
          <h1 className="text-[34px] leading-[1.1]">Board</h1>
          <Pill>
            <Briefcase aria-hidden />
            {apps.length} active
          </Pill>
          {followUps > 0 && (
            <Pill tone="warning">
              <Clock aria-hidden />
              {followUps} {followUps === 1 ? "follow-up" : "follow-ups"}
            </Pill>
          )}
        </div>
        {apps.length === 0 && (
          <Button asChild>
            <Link href="/applications/new">
              <Plus aria-hidden />
              New application
            </Link>
          </Button>
        )}
      </div>
      <Board
        cards={apps.map((a) => ({
          id: a.id,
          role: a.role,
          company: a.company,
          stage: a.stage,
          score: a.score,
          ...cardNote(a),
        }))}
      />
    </>
  );
}
