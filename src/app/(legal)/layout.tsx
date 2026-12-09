import { BrandLogo, PublicFooter } from "@/components/brand";

/** Shared shell for the legal pages: logo bar and a readable column. */
export default function LegalLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-svh flex-col">
      <header className="border-b bg-card px-4 py-3 md:px-8">
        <BrandLogo />
      </header>
      <main className="mx-auto w-full max-w-[720px] flex-1 px-4 py-10 md:py-14 [&_a]:text-primary [&_a]:underline [&_h1]:text-[34px] [&_h1]:leading-[1.1] [&_h1]:font-bold [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-semibold [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </main>
      <PublicFooter />
    </div>
  );
}
