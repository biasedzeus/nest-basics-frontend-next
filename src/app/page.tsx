import Link from "next/link";
import {
  ArrowRight,
  Check,
  KanbanSquare,
  Mail,
  Pencil,
  ShieldCheck,
  Target,
  TriangleAlert,
  X,
} from "lucide-react";
import { BrandLogo, PublicFooter } from "@/components/brand";
import { Button } from "@/components/ui/button";
import { Pill, ScoreRing } from "@/components/match";
import { cn } from "@/lib/utils";

const Bars = ({
  widths,
  className,
}: {
  widths: string[];
  className?: string;
}) => (
  <div className="flex flex-col gap-2">
    {widths.map((w, i) => (
      <div
        key={i}
        className={cn("h-2 rounded-full bg-border", className)}
        style={{ width: w }}
      />
    ))}
  </div>
);

const STEPS = [
  {
    title: "Paste the job",
    line: "Text or a link.",
    art: (
      <>
        <div className="rounded-xl bg-white p-3.5">
          <Bars widths={["92%", "100%", "58%"]} />
        </div>
        <Pill tone="success" className="self-start">
          <Check aria-hidden />
          Role found
        </Pill>
      </>
    ),
  },
  {
    title: "Review edits",
    line: "Accept, tweak or skip each one.",
    art: (
      <>
        <div className="rounded-xl bg-white p-3.5">
          <Bars widths={["86%"]} className="bg-[#b9d3df]" />
        </div>
        <div className="rounded-xl border-[1.5px] border-orange bg-white p-3.5">
          <Bars widths={["94%"]} className="bg-orange" />
        </div>
      </>
    ),
  },
  {
    title: "Apply and track",
    line: "Download, send, move the card.",
    art: (
      <div className="grid grid-cols-3 gap-2">
        {[
          ["bg-sky", 3],
          ["bg-teal", 2],
          ["bg-orange", 1],
        ].map(([colour, n]) => (
          <div
            key={colour}
            className="flex flex-col gap-1.5 rounded-[10px] bg-white p-2.5"
          >
            {Array.from({ length: n as number }, (_, i) => (
              <div key={i} className={cn("h-[18px] rounded-md", colour)} />
            ))}
          </div>
        ))}
      </div>
    ),
  },
];

const FEATURES = [
  {
    icon: Target,
    box: "bg-tint text-teal-text",
    title: "Match score",
    line: "See what is strong, weak or missing.",
  },
  {
    icon: Pencil,
    box: "bg-[#ffebc2] text-[#8a3a0c]",
    title: "Bullet rewrites",
    line: "Before and after, side by side.",
  },
  {
    icon: Mail,
    box: "bg-success-soft text-success",
    title: "Cover letter",
    line: "Every claim traced to your CV.",
  },
  {
    icon: KanbanSquare,
    box: "bg-warning-soft text-warning",
    title: "Tracker board",
    line: "Saved to offer, with follow-up nudges.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4 md:px-8">
        <BrandLogo />
        <nav
          aria-label="Site"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] font-semibold"
        >
          <a
            href="#how"
            className="inline-flex min-h-11 items-center hover:text-teal-text"
          >
            How it works
          </a>
          <Link
            href="/login"
            className="inline-flex min-h-11 items-center hover:text-teal-text"
          >
            Sign in
          </Link>
          <Button asChild>
            <Link href="/login">
              Try the demo
              <ArrowRight aria-hidden />
            </Link>
          </Button>
        </nav>
      </header>

      <main className="flex-1">
        <section className="mx-auto grid w-full max-w-[1160px] items-center gap-12 px-5 pt-10 pb-16 md:px-8 lg:grid-cols-2 lg:pt-12 lg:pb-20">
          <div className="flex min-w-0 flex-col gap-6">
            <h1 className="text-[48px] leading-none sm:text-[64px] lg:text-[76px]">
              One CV.
              <br />
              <span className="rounded-xl bg-amber px-2.5">Tailored</span> to
              every job.
            </h1>
            <p className="max-w-[460px] text-xl leading-[1.5] text-muted-foreground">
              Paste a posting. Get a match score, sharper bullets and a cover
              letter.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-[54px] px-7 text-[17px]">
                <Link href="/login">
                  Try the demo
                  <ArrowRight aria-hidden />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-[54px] bg-card px-6 text-[17px]"
              >
                <a href="#how">How it works</a>
              </Button>
            </div>
          </div>

          <div
            role="img"
            aria-label="A CV page with highlighted lines, a match score of 76 and three requirement badges"
            className="relative mx-auto h-[460px] w-full max-w-[520px]"
          >
            <div className="paper absolute top-2.5 left-[8%] flex h-[430px] w-[62%] -rotate-3 flex-col gap-3.5 px-7 py-8">
              <div className="h-4 w-[52%] rounded-full bg-ink" />
              <Bars widths={["70%", "90%"]} />
              <div className="mt-2 h-2.5 w-[34%] rounded-full bg-[#b9d3df]" />
              <Bars widths={["96%", "80%"]} className="bg-orange" />
              <Bars widths={["92%", "64%", "88%"]} />
              <div className="mt-2 h-2.5 w-[28%] rounded-full bg-[#b9d3df]" />
              <Bars widths={["84%"]} className="bg-orange" />
              <Bars widths={["72%", "90%"]} />
            </div>
            <div className="absolute top-9 right-0 flex flex-col items-center gap-2.5 rounded-[22px] bg-ink p-5 shadow-[0_16px_36px_rgba(2,48,71,0.28)]">
              <ScoreRing score={76} size={112} />
              <p className="text-sm font-semibold text-white">Match score</p>
            </div>
            <div className="absolute right-[2%] bottom-7 flex flex-col gap-2 rounded-[18px] border bg-card p-3.5 shadow-[0_12px_28px_rgba(2,48,71,0.10)]">
              <Pill tone="success">
                <Check aria-hidden />
                React
              </Pill>
              <Pill tone="warning">
                <TriangleAlert aria-hidden />
                Mentoring
              </Pill>
              <Pill tone="danger">
                <X aria-hidden />
                GraphQL
              </Pill>
            </div>
          </div>
        </section>

        <section id="how" className="scroll-mt-4 border-y bg-card">
          <ol className="mx-auto grid w-full max-w-[1160px] gap-8 px-5 py-16 md:grid-cols-3 md:px-8">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex min-w-0 flex-col gap-3.5">
                <div
                  aria-hidden
                  className="flex h-[150px] flex-col justify-center gap-2.5 rounded-[18px] bg-tint p-5"
                >
                  {step.art}
                </div>
                <h2 className="font-heading text-[22px] font-bold">
                  <span className="text-teal-text">{i + 1}.</span> {step.title}
                </h2>
                <p className="text-base text-muted-foreground">{step.line}</p>
              </li>
            ))}
          </ol>
        </section>

        <section
          aria-label="What you get"
          className="mx-auto w-full max-w-[1160px] px-5 py-16 md:px-8"
        >
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <li
                key={f.title}
                className="flex flex-col gap-2.5 rounded-[18px] border bg-card p-6"
              >
                <span
                  className={cn(
                    "flex size-12 items-center justify-center rounded-[14px]",
                    f.box,
                  )}
                >
                  <f.icon className="size-6" aria-hidden />
                </span>
                <h2 className="mt-1.5 text-lg font-semibold">{f.title}</h2>
                <p className="text-[15px] leading-[1.5] text-muted-foreground">
                  {f.line}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mx-auto w-full max-w-[1160px] px-5 pb-16 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-ink p-8 md:p-11">
            <div className="flex min-w-0 flex-[1_1_380px] items-center gap-[18px]">
              <span className="flex size-[60px] flex-none items-center justify-center rounded-[18px] bg-white text-teal-text">
                <ShieldCheck className="size-[30px]" aria-hidden />
              </span>
              <div className="flex flex-col gap-1.5">
                <h2 className="font-heading text-[28px] leading-[1.1] font-extrabold text-white md:text-[34px]">
                  Never invents experience.
                </h2>
                <p className="text-[17px] text-white">
                  Gaps get flagged, not filled.
                </p>
              </div>
            </div>
            <Button
              asChild
              size="lg"
              className="h-[54px] bg-white px-7 text-[17px] text-ink hover:bg-white/90"
            >
              <Link href="/signup">
                Start an application
                <ArrowRight aria-hidden />
              </Link>
            </Button>
          </div>
        </section>
      </main>
      <PublicFooter />
    </div>
  );
}
