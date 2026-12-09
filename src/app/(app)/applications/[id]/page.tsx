import type { Metadata } from "next";
import Link from "next/link";
import { ChartColumn, Eye, Info, Printer } from "lucide-react";
import { getUser } from "@/lib/dal";
import { Button } from "@/components/ui/button";
import { Pill, RequirementRow, ScoreRing } from "@/components/match";
import { shownRequirements } from "@/features/ai/guard";
import { EditList } from "@/features/applications/components/edit-list";
import { ResumePreview } from "@/features/applications/components/resume-preview";
import { getApplication } from "@/features/applications/queries";

export const metadata: Metadata = { title: "Match" };

export default async function MatchPage({
  params,
}: PageProps<"/applications/[id]">) {
  const { id } = await params;
  const user = await getUser();
  const app = await getApplication(id, user.id);
  const requirements = shownRequirements(app.requirements, app.edits);
  const accepted = app.edits.filter((e) => e.status === "ACCEPTED");
  const gain = app.score - app.baseScore;

  return (
    <>
      {app.analysedBy === "demo" && (
        <p className="flex items-start gap-2.5 rounded-xl bg-warning-soft px-4 py-3 text-sm text-warning">
          <Info className="mt-0.5 size-4 flex-none" aria-hidden />
          Demo mode: this match uses keyword matching, not AI. Add a Groq API
          key to get full rewrites.
        </p>
      )}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(240px,1fr)_minmax(0,2.4fr)_minmax(260px,1.2fr)]">
        <div className="flex flex-col gap-4">
          <section
            aria-label="Match score"
            className="flex flex-col items-center gap-3.5 rounded-[18px] bg-ink p-6"
          >
            <ScoreRing score={app.score} />
            <p className="font-semibold text-white">Match score</p>
            {gain > 0 && (
              <Pill tone="plain" className="bg-white">
                <ChartColumn aria-hidden />+{gain} from edits
              </Pill>
            )}
          </section>
          <section className="flex flex-col gap-3.5 rounded-[18px] border bg-card p-5">
            <h2 className="font-semibold">Requirements</h2>
            <ul className="flex flex-col gap-3.5">
              {requirements.map((r) => (
                <RequirementRow key={r.label} {...r} />
              ))}
            </ul>
          </section>
          {app.missing.length > 0 && (
            <section className="flex flex-col gap-3 rounded-[18px] border bg-card p-5">
              <h2 className="font-semibold">Not in your CV</h2>
              <ul className="flex flex-wrap gap-2">
                {app.missing.map((word) => (
                  <li
                    key={word}
                    className="rounded-full border border-dashed border-[#7fa9bb] px-3 py-1.5 text-[13px] font-semibold"
                  >
                    {word}
                  </li>
                ))}
              </ul>
              <p className="text-[13px] text-muted-foreground">
                Add these only if they are true for you.
              </p>
            </section>
          )}
        </div>

        {app.edits.length > 0 ? (
          <EditList
            edits={app.edits.map((e) => ({
              id: e.id,
              tag: e.tag,
              before: e.before,
              after: e.after,
              status: e.status,
            }))}
          />
        ) : (
          <section className="flex flex-col gap-2 rounded-[18px] border bg-card p-6">
            <h2 className="font-heading text-[22px] font-bold">
              No edits to suggest
            </h2>
            <p className="text-muted-foreground">
              GetHired only rewrites lines it can back with your CV, and found
              none worth changing for this job.
            </p>
          </section>
        )}

        <aside aria-label="CV preview" className="flex min-w-0 flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-muted-foreground">
              <Eye className="size-4" aria-hidden />
              Your CV, tailored
            </p>
            <Button asChild variant="outline">
              <Link href={`/print/${app.id}/cv`} target="_blank">
                <Printer aria-hidden />
                Save as PDF
              </Link>
            </Button>
          </div>
          <div
            tabIndex={0}
            role="region"
            aria-label="Tailored CV text"
            className="paper max-h-[560px] overflow-y-auto px-6 py-7 text-[12px] leading-[1.6] break-words whitespace-pre-wrap outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <ResumePreview text={app.resumeText} accepted={accepted} />
          </div>
          <p className="flex items-center gap-2 text-[13px] text-muted-foreground">
            <span
              aria-hidden
              className="h-2 w-3.5 rounded-full bg-amber-soft ring-1 ring-orange"
            />
            Changed lines
          </p>
        </aside>
      </div>
    </>
  );
}
