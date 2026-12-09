"use client";

import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintBar() {
  return (
    <div className="no-print mx-auto mb-5 flex w-full max-w-[800px] flex-wrap items-center justify-between gap-3 px-4">
      <p className="text-sm text-muted-foreground">
        Choose &quot;Save as PDF&quot; as the printer.
      </p>
      <Button onClick={() => window.print()}>
        <Printer aria-hidden />
        Print or save as PDF
      </Button>
    </div>
  );
}
