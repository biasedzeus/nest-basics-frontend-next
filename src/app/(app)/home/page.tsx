import type { Metadata } from "next";
import Link from "next/link";
import {
  Award,
  Briefcase,
  ChartColumn,
  Clock,
  Funnel,
  Mail,
  MessageSquare,
  Pencil,
  Plus,
  Target,
} from "lucide-react";
import { getUser } from "@/lib/dal";
import { Button } from "@/components/ui/button";
import { CompanyAvatar, Pill } from "@/components/match";
import { listApplications } from "@/features/applications/queries";
import {
  BOARD_STAGES,
  STAGE_LABEL,
  needsFollowUp,
} from "@/features/applications/schemas";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Home" };

const WEEK = 7 * 86_400_000;

function weeklyCounts(dates: Date[], weeks = 6) {
  const now = new Date();
  // Start of this week (Monday), local time.
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  return Array.from({ length: weeks }, (_, i) => {
    const from = new Date(start.getTime() - (weeks - 1 - i) * WEEK);
    const to = new Date(from.getTime() + WEEK);
    return {
      label: from.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
      }),
      count: dates.filter((d) => d >= from && d < to).length,
      current: i === weeks - 1,
    };
  });
}

const STAGE_FILL = {
  SAVED: "bg-sky",
  APPLIED: "bg-teal",
  INTERVIEW: "bg-orange",
  OFFER: "bg-amber",
} as const;

export default async function HomePage() {
  const user = await getUser();
  const apps = (await listApplications(user.id)).filter(
    (a) => a.stage !== "CLOSED",
  );

  if (apps.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-1 flex-col items-center justify-center gap-5 py-16 text-center">
        <span className="flex size-16 items-center justify-center rounded-2xl bg-tint text-teal-text">
          <Target className="size-8" aria-hidden />
        </span>
        <h1 className="text-[34px] leading-[1.1]">Start with one job</h1>
        <p className="text-muted-foreground">
          Paste a posting and pick a CV. You get a match score and edits in
          under a minute.
        </p>
        <Button asChild size="lg">
          <Link href="/applications/new">
            <Plus aria-hidden />
            New application
          </Link>
        </Button>
      </div>
    );
  }

  const followUps = apps.filter(needsFollowUp);
  const average = Math.round(
    apps.reduce((s, a) => s + a.score, 0) / apps.length,
  );
  const byStage = BOARD_STAGES.map((stage) => ({
    stage,
    count: apps.filter((a) => a.stage === stage).length,
  }));
  const most = Math.max(...byStage.map((s) => s.count), 1);
  const weeks = weeklyCounts(apps.map((a) => a.createdAt));
  const tallest = Math.max(...weeks.map((w) => w.count), 1);

  const next = [
    ...apps
      .filter((a) => a.stage === "INTERVIEW")
      .map((a) => ({
        app: a,
        title: a.nextStep || "Prepare for the interview",
        icon: MessageSquare,
        cta: "Open",
      })),
    ...followUps.map((a) => ({
      app: a,
      title: "Follow up",
      icon: Mail,
      cta: "Open",
    })),
    ...apps
      .filter((a) => a.stage === "SAVED" && a.pendingEdits > 0)
      .map((a) => ({
        app: a,
        title: `Review ${a.pendingEdits} ${a.pendingEdits === 1 ? "edit" : "edits"}`,
        icon: Pencil,
        cta: "Review",
      })),
  ].slice(0, 4);

  const stats = [
    {
      icon: Briefcase,
      value: apps.length,
      label: "Active",
      box: "bg-tint text-teal-text",
    },
    {
      icon: Target,
      value: average,
      label: "Average match",
      box: "bg-[#ffebc2] text-[#8a3a0c]",
    },
    {
      icon: MessageSquare,
      value: byStage[2].count,
      label: "Interviews",
      box: "bg-success-soft text-success",
    },
    {
      icon: Award,
      value: byStage[3].count,
      label: byStage[3].count === 1 ? "Offer" : "Offers",
      box: "bg-warning-soft text-warning",
    },
  ];

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[34px] leading-[1.1]">Your job search</h1>
        {followUps.length > 0 && (
          <Pill tone="warning">
            <Clock aria-hidden />
            {followUps.length}{" "}
            {followUps.length === 1 ? "follow-up" : "follow-ups"} due
          </Pill>
        )}
      </div>

      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => (
          <li
            key={s.label}
            className="flex items-center gap-4 rounded-[18px] border bg-card p-5"
          >
            <span
              className={cn(
                "flex size-12 flex-none items-center justify-center rounded-[14px]",
                s.box,
              )}
            >
              <s.icon className="size-[22px]" aria-hidden />
            </span>
            <span className="flex flex-col">
              <span className="font-heading text-[32px] leading-none font-extrabold tabular-nums">
                {s.value}
              </span>
              <span className="mt-1 text-sm text-muted-foreground">
                {s.label}
              </span>
            </span>
          </li>
        ))}
      </ul>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <section className="flex flex-col gap-5 rounded-[18px] border bg-card p-6">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <ChartColumn className="size-[18px]" aria-hidden />
            Applications per week
          </h2>
          <div
            role="img"
            aria-label={`Applications started in each of the last six weeks: ${weeks.map((w) => `${w.label}, ${w.count}`).join("; ")}`}
            className="flex h-[190px] items-end gap-3"
          >
            {weeks.map((w) => (
              <div
                key={w.label}
                className="flex flex-1 flex-col items-center gap-2"
              >
                <span className="text-[13px] font-semibold tabular-nums">
                  {w.count}
                </span>
                <div
                  className={cn(
                    "w-full max-w-11 rounded-t-lg rounded-b-sm",
                    w.current ? "bg-teal" : "bg-sky",
                  )}
                  style={{ height: Math.max(4, (w.count / tallest) * 130) }}
                />
                <span className="text-xs text-muted-foreground">{w.label}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-4 rounded-[18px] border bg-card p-6">
          <h2 className="flex items-center gap-2 text-base font-semibold">
            <Funnel className="size-[18px]" aria-hidden />
            Pipeline
          </h2>
          <ul className="flex flex-col gap-4">
            {byStage.map((s) => (
              <li
                key={s.stage}
                className="flex items-center gap-3 text-sm font-medium"
              >
                <span className="w-[76px]">{STAGE_LABEL[s.stage]}</span>
                <span className="h-[22px] flex-1 rounded-full bg-background">
                  <span
                    className={cn(
                      "block h-[22px] rounded-full",
                      STAGE_FILL[s.stage],
                    )}
                    style={{ width: `${(s.count / most) * 100}%` }}
                  />
                </span>
                <span className="w-5 text-right font-semibold tabular-nums">
                  {s.count}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {next.length > 0 && (
        <section className="rounded-[18px] border bg-card px-6 pt-6 pb-3">
          <h2 className="text-base font-semibold">Next up</h2>
          <ul className="mt-3">
            {next.map(({ app, title, icon: Icon, cta }) => (
              <li
                key={`${app.id}-${title}`}
                className="flex flex-wrap items-center gap-3.5 border-t py-3"
              >
                <CompanyAvatar company={app.company} />
                <span className="flex min-w-[200px] flex-1 flex-col">
                  <span className="font-semibold">{title}</span>
                  <span className="text-[13px] text-muted-foreground">
                    {app.role} · {app.company}
                  </span>
                </span>
                <Button asChild variant="outline">
                  <Link href={`/applications/${app.id}`}>
                    <Icon aria-hidden />
                    {cta}
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
