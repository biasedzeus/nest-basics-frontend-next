import type { Metadata } from "next";
import Link from "next/link";
import { Check, Mail, Printer, TriangleAlert } from "lucide-react";
import { getUser } from "@/lib/dal";
import { Button } from "@/components/ui/button";
import {
  CopyLetter,
  LetterControls,
} from "@/features/applications/components/letter-controls";
import {
  LetterText,
  plainLetter,
} from "@/features/applications/components/letter-text";
import { getApplication } from "@/features/applications/queries";
import type { Length, Tone } from "@/features/ai/types";

export const metadata: Metadata = { title: "Cover letter" };

export default async function LetterPage({
  params,
}: PageProps<"/applications/[id]/letter">) {
  const { id } = await params;
  const user = await getUser();
  const app = await getApplication(id, user.id);
  const hasLetter = app.letter !== "";

  return (
    <div className="flex flex-wrap items-start justify-center gap-8">
      {hasLetter ? (
        <article
          aria-label="Letter draft"
          className="paper flex min-w-0 flex-[0_1_640px] flex-col gap-[18px] px-7 py-10 text-base leading-[1.7] md:px-[60px] md:py-14"
        >
          <p className="font-heading text-xl font-bold">{user.name}</p>
          <div aria-hidden className="h-0.5 w-12 bg-ink" />
          <LetterText text={app.letter} />
        </article>
      ) : (
        <div className="paper flex min-w-0 flex-[0_1_640px] flex-col items-center gap-4 px-7 py-16 text-center">
          <span className="flex size-14 items-center justify-center rounded-2xl bg-tint text-teal-text">
            <Mail className="size-7" aria-hidden />
          </span>
          <h2 className="font-heading text-[22px] font-bold">No letter yet</h2>
          <p className="max-w-sm text-muted-foreground">
            Pick a tone and length, then write it. Accepted CV edits are used as
            evidence.
          </p>
        </div>
      )}

      <aside
        aria-label="Letter controls"
        className="flex min-w-0 flex-[0_1_320px] flex-col gap-4"
      >
        {hasLetter && (
          <div className="flex flex-wrap gap-2">
            <CopyLetter text={plainLetter(app.letter)} />
            <Button asChild variant="outline">
              <Link href={`/print/${app.id}/letter`} target="_blank">
                <Printer aria-hidden />
                Save as PDF
              </Link>
            </Button>
          </div>
        )}
        <LetterControls
          id={app.id}
          tone={app.letterTone as Tone}
          length={app.letterLength as Length}
          hasLetter={hasLetter}
        />
        {app.letterProof.length > 0 && (
          <section className="flex flex-col gap-3.5 rounded-[18px] border bg-card p-5">
            <h2 className="font-semibold">Backed by your CV</h2>
            <ul className="flex flex-col gap-3.5">
              {app.letterProof.map((proof) => (
                <li key={proof.claim} className="flex items-start gap-3">
                  <span
                    className={
                      proof.backed
                        ? "flex size-7 flex-none items-center justify-center rounded-lg bg-success-soft text-success"
                        : "flex size-7 flex-none items-center justify-center rounded-lg bg-warning-soft text-warning"
                    }
                  >
                    {proof.backed ? (
                      <Check className="size-4" aria-hidden />
                    ) : (
                      <TriangleAlert className="size-4" aria-hidden />
                    )}
                  </span>
                  <span className="flex min-w-0 flex-col gap-0.5">
                    <span className="text-sm font-semibold">{proof.claim}</span>
                    <span className="line-clamp-2 text-[13px] text-muted-foreground">
                      {proof.source}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </aside>
    </div>
  );
}
