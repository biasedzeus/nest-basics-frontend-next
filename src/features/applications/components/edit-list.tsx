"use client";

import { useOptimistic, useState, useTransition } from "react";
import { Check, Pencil, Target, Undo2, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Pill } from "@/components/match";
import { diffWords } from "@/lib/diff";
import { rewriteEdit, setEditStatus } from "../actions";

type Status = "PENDING" | "ACCEPTED" | "SKIPPED";
export type EditItem = {
  id: string;
  tag: string;
  before: string;
  after: string;
  status: Status;
};

function Diff({
  before,
  after,
  side,
}: {
  before: string;
  after: string;
  side: "before" | "after";
}) {
  return (
    <>
      {diffWords(before, after).map((part, i) => {
        if (part.kind === "same") return <span key={i}>{part.text}</span>;
        if (part.kind === "del") {
          return side === "before" ? (
            <del key={i} className="removed">
              {part.text}
            </del>
          ) : null;
        }
        return side === "after" ? (
          <ins key={i} className="added no-underline">
            {part.text}
          </ins>
        ) : null;
      })}
    </>
  );
}

export function EditList({ edits }: { edits: EditItem[] }) {
  const [, startTransition] = useTransition();
  const [shown, patch] = useOptimistic(
    edits,
    (state, change: { id: string; status: Status; after?: string }) =>
      state.map((e) =>
        e.id === change.id
          ? { ...e, status: change.status, after: change.after ?? e.after }
          : e,
      ),
  );
  const [editing, setEditing] = useState<string | null>(null);
  const [draft, setDraft] = useState("");

  function set(id: string, status: Status) {
    startTransition(async () => {
      patch({ id, status });
      const result = await setEditStatus(id, status);
      if (!result.ok) toast.error(result.error);
    });
  }

  function saveDraft(id: string) {
    const after = draft.trim();
    if (after.length < 5) {
      toast.error("Write the new line first.");
      return;
    }
    setEditing(null);
    startTransition(async () => {
      patch({ id, status: "ACCEPTED", after });
      const result = await rewriteEdit(id, after);
      if (!result.ok) toast.error(result.error);
    });
  }

  const accepted = shown.filter((e) => e.status === "ACCEPTED").length;

  return (
    <section
      aria-label="Suggested edits"
      className="flex min-w-0 flex-col gap-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-heading text-[22px] font-bold">Suggested edits</h2>
        <Pill>
          <Check aria-hidden />
          {accepted} / {shown.length} accepted
        </Pill>
      </div>
      {shown.map((edit) => (
        <article
          key={edit.id}
          className="flex flex-col gap-3 rounded-[18px] border bg-card p-[18px]"
        >
          <Pill className="self-start px-2.5 py-1">
            <Target aria-hidden />
            {edit.tag}
          </Pill>

          {edit.status === "PENDING" && editing !== edit.id && (
            <>
              <div className="grid gap-2.5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5 rounded-xl bg-background px-3.5 py-3">
                  <p className="text-xs font-semibold text-muted-foreground">
                    Before
                  </p>
                  <p className="text-sm leading-[1.5]">
                    <Diff
                      before={edit.before}
                      after={edit.after}
                      side="before"
                    />
                  </p>
                </div>
                <div className="flex flex-col gap-1.5 rounded-xl border-[1.5px] border-orange px-3.5 py-3">
                  <p className="text-xs font-semibold text-[#8a3a0c]">After</p>
                  <p className="text-sm leading-[1.5]">
                    <Diff
                      before={edit.before}
                      after={edit.after}
                      side="after"
                    />
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => set(edit.id, "ACCEPTED")}>
                  <Check aria-hidden />
                  Accept
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setDraft(edit.after);
                    setEditing(edit.id);
                  }}
                >
                  <Pencil aria-hidden />
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  className="text-muted-foreground"
                  onClick={() => set(edit.id, "SKIPPED")}
                >
                  <X aria-hidden />
                  Skip
                </Button>
              </div>
            </>
          )}

          {editing === edit.id && (
            <>
              <label
                htmlFor={`draft-${edit.id}`}
                className="text-[13px] font-semibold"
              >
                Your wording
              </label>
              <Textarea
                id={`draft-${edit.id}`}
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                autoFocus
              />
              <div className="flex flex-wrap gap-2">
                <Button onClick={() => saveDraft(edit.id)}>
                  <Check aria-hidden />
                  Save and accept
                </Button>
                <Button variant="ghost" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
              </div>
            </>
          )}

          {edit.status === "ACCEPTED" && editing !== edit.id && (
            <div className="flex flex-wrap items-center gap-3">
              <span className="flex size-7 flex-none items-center justify-center rounded-full bg-success-soft text-success">
                <Check className="size-4" aria-hidden />
              </span>
              <p className="min-w-[220px] flex-1 text-sm leading-[1.5]">
                <Diff before={edit.before} after={edit.after} side="after" />
              </p>
              <Button
                variant="ghost"
                className="text-muted-foreground"
                onClick={() => set(edit.id, "PENDING")}
              >
                <Undo2 aria-hidden />
                Undo
              </Button>
            </div>
          )}

          {edit.status === "SKIPPED" && (
            <div className="flex flex-wrap items-center gap-3">
              <p className="min-w-[220px] flex-1 text-sm leading-[1.5] text-muted-foreground">
                Kept as is: {edit.before}
              </p>
              <Button
                variant="ghost"
                className="text-muted-foreground"
                onClick={() => set(edit.id, "PENDING")}
              >
                <Undo2 aria-hidden />
                Undo
              </Button>
            </div>
          )}
        </article>
      ))}
    </section>
  );
}
