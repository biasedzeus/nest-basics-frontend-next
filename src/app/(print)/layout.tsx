import { PrintBar } from "@/components/print-bar";

/** Bare pages meant for the browser's "Save as PDF". */
export default function PrintLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-svh bg-background py-6 print:bg-white print:py-0">
      <PrintBar />
      <main className="paper mx-auto w-full max-w-[800px] px-8 py-10 md:px-16 md:py-14 print:max-w-none print:rounded-none print:p-0 print:shadow-none">
        {children}
      </main>
    </div>
  );
}
