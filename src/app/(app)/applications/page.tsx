import type { Metadata } from "next";
import Link from "next/link";
import { Briefcase, MapPin, Plus } from "lucide-react";
import { getUser } from "@/lib/dal";
import { Button } from "@/components/ui/button";
import { CompanyAvatar, MatchBar, Pill } from "@/components/match";
import { cardNote } from "@/features/applications/card-note";
import { listApplications } from "@/features/applications/queries";
import { STAGE_LABEL } from "@/features/applications/schemas";

export const metadata: Metadata = { title: "Applications" };

export default async function ApplicationsPage() {
  const user = await getUser();
  const apps = await listApplications(user.id);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[34px] leading-[1.1]">Applications</h1>
        <Pill>
          <Briefcase aria-hidden />
          {apps.length} total
        </Pill>
      </div>
      {apps.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-[18px] border bg-card px-6 py-14 text-center">
          <p className="text-muted-foreground">No applications yet.</p>
          <Button asChild size="lg">
            <Link href="/applications/new">
              <Plus aria-hidden />
              New application
            </Link>
          </Button>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {apps.map((app) => {
            const { note } = cardNote(app);
            return (
              <li
                key={app.id}
                className="relative flex flex-wrap items-center gap-x-5 gap-y-3 rounded-[18px] border bg-card p-4 hover:border-[#7fa9bb]"
              >
                <CompanyAvatar company={app.company} />
                <div className="flex min-w-[220px] flex-1 flex-col">
                  <Link
                    href={`/applications/${app.id}`}
                    className="font-semibold outline-none after:absolute after:inset-0 after:rounded-[18px] focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                  >
                    {app.role}
                  </Link>
                  <span className="flex flex-wrap gap-x-3 text-[13px] text-muted-foreground">
                    <span>{app.company}</span>
                    {app.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5" aria-hidden />
                        {app.location}
                      </span>
                    )}
                  </span>
                </div>
                <span className="w-40">
                  <MatchBar score={app.score} />
                </span>
                <span className="w-44 text-[13px] text-muted-foreground">
                  {note}
                </span>
                <Pill tone={app.stage === "CLOSED" ? "plain" : "tint"}>
                  {STAGE_LABEL[app.stage]}
                </Pill>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
