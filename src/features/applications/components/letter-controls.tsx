"use client";

import { useState, useTransition } from "react";
import { Copy, PenLine, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { LENGTHS, TONES, type Length, type Tone } from "@/features/ai/types";
import { generateLetter } from "../actions";

const label = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function LetterControls({
  id,
  tone: savedTone,
  length: savedLength,
  hasLetter,
}: {
  id: string;
  tone: Tone;
  length: Length;
  hasLetter: boolean;
}) {
  const [tone, setTone] = useState<Tone>(savedTone);
  const [length, setLength] = useState<Length>(savedLength);
  const [pending, startTransition] = useTransition();

  function write() {
    startTransition(async () => {
      const result = await generateLetter(id, tone, length);
      if (!result.ok) toast.error(result.error);
    });
  }

  return (
    <section className="flex flex-col gap-3 rounded-[18px] border bg-card p-5">
      <h2 id="tone-label" className="font-semibold">
        Tone
      </h2>
      <div
        role="radiogroup"
        aria-labelledby="tone-label"
        className="flex flex-wrap gap-2"
      >
        {TONES.map((t) => (
          <button
            key={t}
            type="button"
            role="radio"
            aria-checked={tone === t}
            className="chip"
            onClick={() => setTone(t)}
          >
            {label(t)}
          </button>
        ))}
      </div>
      <h2 id="length-label" className="mt-1 font-semibold">
        Length
      </h2>
      <div
        role="radiogroup"
        aria-labelledby="length-label"
        className="flex flex-wrap gap-2"
      >
        {LENGTHS.map((l) => (
          <button
            key={l}
            type="button"
            role="radio"
            aria-checked={length === l}
            className="chip"
            onClick={() => setLength(l)}
          >
            {label(l)}
          </button>
        ))}
      </div>
      <Button className="mt-1" disabled={pending} onClick={write}>
        {pending ? (
          <Spinner />
        ) : hasLetter ? (
          <RefreshCw aria-hidden />
        ) : (
          <PenLine aria-hidden />
        )}
        {pending ? "Writing…" : hasLetter ? "Rewrite" : "Write the letter"}
      </Button>
    </section>
  );
}

export function CopyLetter({ text }: { text: string }) {
  return (
    <Button
      variant="outline"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          toast.success("Letter copied");
        } catch {
          toast.error("Couldn't copy. Select the text and copy it yourself.");
        }
      }}
    >
      <Copy aria-hidden />
      Copy
    </Button>
  );
}
