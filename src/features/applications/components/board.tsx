"use client";

import { useOptimistic, useState, useTransition } from "react";
import Link from "next/link";
import {
  Award,
  Bookmark,
  Check,
  Clock,
  Ellipsis,
  MessageSquare,
  Pencil,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { CompanyAvatar, MatchBar } from "@/components/match";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { setStage } from "../actions";
import { BOARD_STAGES, STAGE_LABEL, type StageName } from "../schemas";

export type BoardCard = {
  id: string;
  role: string;
  company: string;
  stage: StageName;
  score: number;
  note: string;
  noteTone: "plain" | "warn" | "good";
};

const COLUMN = {
  SAVED: { icon: Bookmark, box: "bg-white text-muted-foreground" },
  APPLIED: { icon: Send, box: "bg-ink text-white" },
  INTERVIEW: { icon: MessageSquare, box: "bg-orange text-ink" },
  OFFER: { icon: Award, box: "bg-amber text-ink" },
} as const;

const NOTE = {
  plain: { icon: Pencil, text: "text-muted-foreground" },
  warn: { icon: Clock, text: "text-warning" },
  good: { icon: Check, text: "text-success" },
} as const;

export function Board({ cards }: { cards: BoardCard[] }) {
  const [, startTransition] = useTransition();
  const [shown, move] = useOptimistic(
    cards,
    (state, change: { id: string; stage: StageName }) =>
      state.map((c) =>
        c.id === change.id ? { ...c, stage: change.stage } : c,
      ),
  );
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<StageName | null>(null);

  function moveTo(id: string, stage: StageName) {
    const card = shown.find((c) => c.id === id);
    if (!card || card.stage === stage) return;
    startTransition(async () => {
      move({ id, stage });
      const result = await setStage(id, stage);
      if (!result.ok) toast.error(result.error);
    });
  }

  return (
    <div className="overflow-x-auto pb-2">
      <div className="grid min-w-[1010px] grid-cols-4 items-start gap-4">
        {BOARD_STAGES.map((stage) => {
          const column = COLUMN[stage];
          const inColumn = shown.filter((c) => c.stage === stage);
          return (
            <section
              key={stage}
              aria-label={STAGE_LABEL[stage]}
              onDragOver={(e) => {
                e.preventDefault();
                setOver(stage);
              }}
              onDragLeave={() => setOver((s) => (s === stage ? null : s))}
              onDrop={(e) => {
                e.preventDefault();
                setOver(null);
                const id = e.dataTransfer.getData("text/plain");
                if (id) moveTo(id, stage);
              }}
              className={cn(
                "flex min-h-40 flex-col gap-2.5 rounded-[18px] bg-column p-3 outline-2 outline-offset-2 outline-transparent transition-[outline-color]",
                over === stage && dragging && "outline-teal",
              )}
            >
              <div className="flex items-center gap-2.5 px-1 py-0.5">
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-[10px]",
                    column.box,
                  )}
                >
                  <column.icon className="size-4" aria-hidden />
                </span>
                <h2 className="flex-1 text-[15px] font-semibold">
                  {STAGE_LABEL[stage]}
                </h2>
                <span className="text-[13px] font-semibold text-muted-foreground tabular-nums">
                  {inColumn.length}
                </span>
              </div>
              {inColumn.map((card) => {
                const note = NOTE[card.noteTone];
                return (
                  <article
                    key={card.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", card.id);
                      e.dataTransfer.effectAllowed = "move";
                      setDragging(card.id);
                    }}
                    onDragEnd={() => {
                      setDragging(null);
                      setOver(null);
                    }}
                    className={cn(
                      "relative flex cursor-grab flex-col gap-3 rounded-[14px] border bg-card p-3.5 active:cursor-grabbing",
                      dragging === card.id && "opacity-50",
                    )}
                  >
                    <div className="flex items-center gap-2.5 pr-9">
                      <CompanyAvatar company={card.company} />
                      <div className="flex min-w-0 flex-col">
                        <Link
                          href={`/applications/${card.id}`}
                          className="text-sm leading-[1.3] font-semibold outline-none after:absolute after:inset-0 after:rounded-[14px] hover:underline focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
                        >
                          {card.role}
                        </Link>
                        <span className="truncate text-[13px] text-muted-foreground">
                          {card.company}
                        </span>
                      </div>
                    </div>
                    <MatchBar score={card.score} />
                    {card.note && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 text-[13px] font-semibold",
                          note.text,
                        )}
                      >
                        <note.icon className="size-3.5" aria-hidden />
                        {card.note}
                      </span>
                    )}
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        aria-label={`Move ${card.role} at ${card.company}`}
                        className="absolute top-2 right-2 z-10 flex size-9 items-center justify-center rounded-lg text-muted-foreground outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
                      >
                        <Ellipsis className="size-4" aria-hidden />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Move to</DropdownMenuLabel>
                        {([...BOARD_STAGES, "CLOSED"] as StageName[])
                          .filter((s) => s !== card.stage)
                          .map((s) => (
                            <DropdownMenuItem
                              key={s}
                              onSelect={() => moveTo(card.id, s)}
                            >
                              {STAGE_LABEL[s]}
                            </DropdownMenuItem>
                          ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </article>
                );
              })}
              {inColumn.length === 0 && (
                <p className="px-1 py-4 text-center text-[13px] text-muted-foreground">
                  Drop a card here
                </p>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
