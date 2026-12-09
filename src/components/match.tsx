import { Check, TriangleAlert, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Level } from "@/features/ai/types";

/** The match score as a ring. `tone` picks colours for a dark or light card. */
export function ScoreRing({
  score,
  size = 148,
  tone = "dark",
  className,
}: {
  score: number;
  size?: number;
  tone?: "dark" | "light";
  className?: string;
}) {
  const dark = tone === "dark";
  const fill = dark ? "#ffb703" : "#219ebc";
  const track = dark ? "rgba(255,255,255,0.28)" : "#ddf0f8";
  const thickness = Math.max(6, Math.round(size * 0.095));
  return (
    <div
      role="img"
      aria-label={`Match score ${score} out of 100`}
      className={cn(
        "flex flex-none items-center justify-center rounded-full",
        className,
      )}
      style={{
        width: size,
        height: size,
        background: `conic-gradient(${fill} ${score * 3.6}deg, ${track} 0)`,
      }}
    >
      <div
        className={cn(
          "flex items-center justify-center rounded-full font-heading font-extrabold",
          dark ? "bg-ink text-white" : "bg-white text-ink",
        )}
        style={{
          width: size - thickness * 2,
          height: size - thickness * 2,
          fontSize: Math.round(size * 0.35),
        }}
      >
        {score}
      </div>
    </div>
  );
}

export function MatchBar({ score }: { score: number }) {
  return (
    <span className="flex items-center gap-2.5">
      <span
        role="img"
        aria-label={`Match ${score} out of 100`}
        className="block h-1.5 flex-1 rounded-full bg-tint"
      >
        <span
          className="block h-1.5 rounded-full bg-teal"
          style={{ width: `${score}%` }}
        />
      </span>
      <span className="text-[13px] font-bold tabular-nums">{score}</span>
    </span>
  );
}

const LEVELS: Record<
  Level,
  { label: string; icon: typeof Check; box: string; text: string }
> = {
  strong: {
    label: "Strong",
    icon: Check,
    box: "bg-success-soft text-success",
    text: "text-success",
  },
  weak: {
    label: "Weak",
    icon: TriangleAlert,
    box: "bg-warning-soft text-warning",
    text: "text-warning",
  },
  missing: {
    label: "Missing",
    icon: X,
    box: "bg-danger-soft text-destructive",
    text: "text-destructive",
  },
};

export function RequirementRow({
  label,
  level,
  improved = false,
}: {
  label: string;
  level: Level;
  improved?: boolean;
}) {
  const meta = LEVELS[level];
  return (
    <li className="flex items-center gap-3 text-sm font-medium">
      <span
        className={cn(
          "flex size-7 flex-none items-center justify-center rounded-lg",
          meta.box,
        )}
      >
        <meta.icon className="size-4" aria-hidden />
      </span>
      <span className="min-w-0 flex-1">{label}</span>
      <span className={cn("text-[13px] font-semibold", meta.text)}>
        {improved ? "Improved" : meta.label}
      </span>
    </li>
  );
}

export function CompanyAvatar({
  company,
  size = "md",
}: {
  company: string;
  size?: "md" | "lg";
}) {
  const letter = (company.trim()[0] ?? "?").toUpperCase();
  return (
    <span
      aria-hidden
      className={cn(
        "flex flex-none items-center justify-center bg-tint font-heading font-extrabold text-teal-text",
        size === "lg"
          ? "size-14 rounded-[14px] text-[26px]"
          : "size-9 rounded-[10px] text-base",
      )}
    >
      {letter}
    </span>
  );
}

export function Pill({
  tone = "tint",
  className,
  children,
}: {
  tone?: "tint" | "success" | "warning" | "danger" | "plain";
  className?: string;
  children: React.ReactNode;
}) {
  const tones = {
    tint: "bg-tint text-teal-text",
    success: "bg-success-soft text-success",
    warning: "bg-warning-soft text-warning",
    danger: "bg-danger-soft text-destructive",
    plain: "bg-muted text-foreground",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-semibold [&_svg]:size-3.5",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
