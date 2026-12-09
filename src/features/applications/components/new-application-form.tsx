"use client";

import { useEffect, useState, useTransition } from "react";
import {
  ArrowRight,
  Briefcase,
  ClipboardList,
  FileText,
  Link as LinkIcon,
  Mail,
  Pencil,
  Target,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Spinner } from "@/components/ui/spinner";
import { FormAlert } from "@/components/form-alert";
import { ScoreRing } from "@/components/match";
import {
  ResumeCards,
  ResumeDropzone,
  type ResumeOption,
} from "@/features/resumes/components/resume-picker";
import { createApplication } from "../actions";

const STEPS = [
  "Reading the posting",
  "Comparing it with your CV",
  "Writing your edits",
];

function Step({
  n,
  icon: Icon,
  title,
  children,
}: {
  n: number;
  icon: typeof Briefcase;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-3.5 rounded-[18px] border bg-card p-5 md:p-[22px]">
      <div className="flex items-center gap-3">
        <span className="flex size-9 items-center justify-center rounded-[10px] bg-tint text-teal-text">
          <Icon className="size-[18px]" aria-hidden />
        </span>
        <h2 className="text-[17px] font-semibold">{title}</h2>
        <span className="ml-auto text-[13px] font-semibold text-muted-foreground">
          {n} / 2
        </span>
      </div>
      {children}
    </section>
  );
}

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

export function NewApplicationForm({
  resumes: initial,
}: {
  resumes: ResumeOption[];
}) {
  const [source, setSource] = useState<"text" | "link">("text");
  const [postingText, setPostingText] = useState("");
  const [postingUrl, setPostingUrl] = useState("");
  const [resumes, setResumes] = useState(initial);
  const [resumeId, setResumeId] = useState(initial[0]?.id ?? "");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<
    Record<string, string[] | undefined>
  >({});
  const [pending, startTransition] = useTransition();
  const [step, setStep] = useState(0);

  // While the analysis runs, walk through what is happening.
  useEffect(() => {
    if (!pending) return;
    const timer = setInterval(
      () => setStep((s) => Math.min(s + 1, STEPS.length - 1)),
      2500,
    );
    return () => clearInterval(timer);
  }, [pending]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setFieldErrors({});
    setStep(0);
    startTransition(async () => {
      const result = await createApplication({
        source,
        postingText,
        postingUrl,
        resumeId,
      });
      if (result && !result.ok) {
        setError(result.error);
        setFieldErrors(result.fieldErrors ?? {});
      }
    });
  }

  const postingError =
    fieldErrors.postingText?.[0] ?? fieldErrors.postingUrl?.[0];

  return (
    <form
      onSubmit={submit}
      noValidate
      className="grid items-start gap-6 lg:grid-cols-[1.5fr_1fr]"
    >
      <div className="flex min-w-0 flex-col gap-4">
        {error && !postingError && !fieldErrors.resumeId && (
          <FormAlert>{error}</FormAlert>
        )}
        <Step n={1} icon={Briefcase} title="The job">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="chip"
              aria-pressed={source === "text"}
              onClick={() => setSource("text")}
            >
              <ClipboardList className="size-4" aria-hidden />
              Paste text
            </button>
            <button
              type="button"
              className="chip"
              aria-pressed={source === "link"}
              onClick={() => setSource("link")}
            >
              <LinkIcon className="size-4" aria-hidden />
              Paste link
            </button>
          </div>
          {source === "text" ? (
            <>
              <label htmlFor="posting" className="sr-only">
                Job posting text
              </label>
              <Textarea
                id="posting"
                rows={7}
                value={postingText}
                onChange={(e) => setPostingText(e.target.value)}
                placeholder="Paste the whole job posting here"
                aria-invalid={!!postingError}
                aria-describedby={postingError ? "posting-error" : undefined}
                className="max-h-80 min-h-40"
              />
            </>
          ) : (
            <>
              <label htmlFor="posting-url" className="sr-only">
                Link to the job posting
              </label>
              <Input
                id="posting-url"
                type="url"
                inputMode="url"
                value={postingUrl}
                onChange={(e) => setPostingUrl(e.target.value)}
                placeholder="https://company.com/careers/role"
                aria-invalid={!!postingError}
                aria-describedby={
                  postingError ? "posting-error" : "posting-hint"
                }
              />
              {!postingError && (
                <p
                  id="posting-hint"
                  className="text-[13px] text-muted-foreground"
                >
                  Some job sites block automatic reading. If that happens, paste
                  the text.
                </p>
              )}
            </>
          )}
          {postingError && (
            <p
              id="posting-error"
              role="alert"
              className="text-sm font-medium text-destructive"
            >
              {postingError}
            </p>
          )}
        </Step>

        <Step n={2} icon={FileText} title="Your CV">
          <ResumeCards
            resumes={resumes}
            selected={resumeId}
            onSelect={setResumeId}
          />
          <ResumeDropzone
            onUploaded={(r) => {
              setResumes((list) => [r, ...list]);
              setResumeId(r.id);
            }}
          />
          {fieldErrors.resumeId && (
            <p role="alert" className="text-sm font-medium text-destructive">
              Add or choose a CV first.
            </p>
          )}
        </Step>

        <div className="flex flex-wrap items-center gap-4">
          <Button
            type="submit"
            size="lg"
            disabled={pending}
            className="h-[52px] px-7 text-base"
          >
            {pending ? <Spinner /> : null}
            {pending ? "Analysing…" : "Analyse this job"}
            {!pending && <ArrowRight aria-hidden />}
          </Button>
          <p aria-live="polite" className="text-sm text-muted-foreground">
            {pending ? `${STEPS[step]}…` : ""}
          </p>
        </div>
      </div>

      <aside
        aria-label="What you get"
        className="flex flex-col gap-3.5 rounded-[22px] bg-ink p-6"
      >
        <h2 className="font-heading text-[22px] font-bold text-white">
          You will get
        </h2>
        <div className="flex flex-col gap-3 rounded-[14px] bg-white p-4">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-teal-text">
            <Target className="size-4" aria-hidden />
            Match score
          </p>
          <div aria-hidden className="flex items-center gap-3.5">
            <ScoreRing score={76} size={64} tone="light" />
            <div className="flex-1">
              <Bars widths={["90%", "60%"]} />
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-[14px] bg-white p-4">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-teal-text">
            <Pencil className="size-4" aria-hidden />
            CV edits
          </p>
          <div aria-hidden className="flex flex-col gap-2">
            <Bars widths={["100%"]} />
            <Bars widths={["82%"]} className="bg-orange" />
            <Bars widths={["64%"]} />
          </div>
        </div>
        <div className="flex flex-col gap-3 rounded-[14px] bg-white p-4">
          <p className="flex items-center gap-2 text-[13px] font-semibold text-teal-text">
            <Mail className="size-4" aria-hidden />
            Cover letter
          </p>
          <div aria-hidden>
            <Bars widths={["40%", "100%", "94%", "70%"]} />
          </div>
        </div>
      </aside>
    </form>
  );
}
