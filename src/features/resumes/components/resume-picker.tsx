"use client";

import { useRef, useState } from "react";
import { Check, FileText, Upload } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Spinner } from "@/components/ui/spinner";

export type ResumeOption = { id: string; name: string; added: string };

/** Uploads a CV file and resolves with the saved CV, or null on failure. */
export async function uploadResume(file: File): Promise<ResumeOption | null> {
  const body = new FormData();
  body.set("file", file);
  try {
    const res = await fetch("/api/resumes", { method: "POST", body });
    const json = (await res.json()) as
      | { ok: true; data: { id: string; name: string } }
      | { ok: false; error: string };
    if (!json.ok) {
      toast.error(json.error);
      return null;
    }
    return { ...json.data, added: "Just now" };
  } catch {
    toast.error("The upload failed. Check your connection and try again.");
    return null;
  }
}

export function ResumeDropzone({
  onUploaded,
}: {
  onUploaded: (resume: ResumeOption) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);

  async function take(file: File | undefined) {
    if (!file || busy) return;
    setBusy(true);
    const saved = await uploadResume(file);
    setBusy(false);
    if (saved) {
      toast.success(`Added "${saved.name}"`);
      onUploaded(saved);
    }
  }

  return (
    <>
      <input
        ref={input}
        type="file"
        accept=".pdf,.docx,.txt,.md"
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => {
          void take(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
      <button
        type="button"
        disabled={busy}
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          void take(e.dataTransfer.files[0]);
        }}
        className={cn(
          "flex min-h-[60px] w-full items-center justify-center gap-2.5 rounded-xl border border-dashed border-[#7fa9bb] bg-background px-4 text-sm font-semibold outline-none hover:bg-tint focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-60",
          over && "border-teal bg-tint",
        )}
      >
        {busy ? <Spinner /> : <Upload className="size-[18px]" aria-hidden />}
        {busy ? "Reading your CV…" : "Drop a PDF or Word file, or choose one"}
      </button>
    </>
  );
}

export function ResumeCards({
  resumes,
  selected,
  onSelect,
}: {
  resumes: ResumeOption[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  if (resumes.length === 0) return null;
  return (
    <div
      role="radiogroup"
      aria-label="Your CVs"
      className="grid gap-3 sm:grid-cols-2"
    >
      {resumes.map((r) => {
        const on = r.id === selected;
        return (
          <button
            key={r.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onSelect(r.id)}
            className={cn(
              "flex min-h-16 items-center gap-3 rounded-xl border bg-card px-4 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              on ? "border-2 border-teal" : "border-[#b9d3df] hover:bg-muted",
            )}
          >
            <FileText className="size-5 flex-none" aria-hidden />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-sm font-semibold">{r.name}</span>
              <span className="text-[13px] text-muted-foreground">
                {r.added}
              </span>
            </span>
            {on && (
              <span className="flex size-6 flex-none items-center justify-center rounded-full bg-ink text-white">
                <Check className="size-3.5" aria-hidden />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
