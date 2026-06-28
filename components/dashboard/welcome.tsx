"use client";

interface WelcomeProps {
  name: string;
}

export function Welcome({ name }: WelcomeProps) {
  return (
    <section className="mb-8">
      <h1 className="text-xl md:text-2xl font-bold tracking-tight text-on-surface mb-1">
        Welcome back, {name}.
      </h1>
      <p className="text-xs md:text-sm text-on-surface-variant opacity-85">
        Let&apos;s continue extracting insights from your latest research.
      </p>
    </section>
  );
}
