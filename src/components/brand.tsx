import Link from "next/link";
import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      className={cn("size-8", className)}
    >
      <rect width="32" height="32" rx="10" fill="#023047" />
      <path
        d="m9.5 16.5 4.5 4.5 8.5-10"
        stroke="#ffb703"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandLogo({ href = "/" }: { href?: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <BrandMark />
      <span className="font-heading text-[22px] font-extrabold tracking-tight text-ink">
        GetHired
      </span>
    </Link>
  );
}

const LEGAL = [
  ["/terms", "Terms"],
  ["/privacy", "Privacy"],
  ["/cookies", "Cookies"],
  ["/licences", "Licences"],
] as const;

export function PublicFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-[1160px] flex-wrap items-center justify-between gap-x-6 px-5 py-4 text-sm text-muted-foreground md:px-8">
      <p>GetHired · A portfolio project</p>
      <nav aria-label="Legal" className="flex flex-wrap gap-x-5">
        {LEGAL.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            className="inline-flex min-h-11 items-center hover:text-foreground hover:underline"
          >
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
